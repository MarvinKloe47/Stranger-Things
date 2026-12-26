/* Data-driven combat and deterministic helpers. Public time values are seconds. */
const Combat = (() => {
    const config={buffer:0.120,dodgeDuration:0.300,dodgeImmunity:0.120,dodgeCooldown:0.65,hitstop:0.045,maxAttackers:2};
    const attack=(id,startup,end,recovery,damage,range,knockback,hitstun)=>({id,startup,activeWindows:[[startup,end]],recovery,damage,range,knockback,hitstun,comboWindows:[[end,end+recovery]],cancelWindows:[[end,end+recovery]],cooldown:0.08});
    const attacks={light1:attack("light1",.09,.18,.18,18,65,20,.18),light2:attack("light2",.08,.17,.18,20,70,25,.2),light3:attack("light3",.12,.23,.25,28,85,80,.35),heavy:attack("heavy",.25,.36,.34,40,95,115,.45)};
    function seeded(seed) {let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
    function box(o) {const z=o.offset||{};return {x:o.x+(z.left||0),y:o.y+(z.top||0),w:o.width-(z.left||0)-(z.right||0),h:o.height-(z.top||0)-(z.bottom||0)};}
    function overlaps(a,b) {a=box(a);b=box(b);return a.w>0&&a.h>0&&b.w>0&&b.h>0&&a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
    function active(def,elapsed) {return def.activeWindows.some(([a,b])=>elapsed+1e-8>=a&&elapsed<=b+1e-8);}
    function duration(def) {return Math.max(...def.activeWindows.map(w=>w[1]))+def.recovery;}
    function resolve({hp,dead=false,immune=false,blocked=false},damage) {
        if(dead||hp<=0||immune)return {status:"immune",hp};
        if(blocked)return {status:"blocked",hp};
        if(!Number.isFinite(damage)||damage<=0)return {status:"blocked",hp};
        return {status:"applied",hp:Math.max(0,hp-damage)};
    }
    function hit(instance,target,def,immune=false) {
        if(instance.targetIds.has(target.id))return {status:"immune",hp:target.energy};
        const result=resolve({hp:target.energy,dead:target.isDead,immune,blocked:target.blocked},def.damage);
        if(result.status==="applied")instance.targetIds.add(target.id);
        return result;
    }
    class Slots {
        constructor(max=2){this.max=max;this.owners=new Set();}
        acquire(id){if(this.owners.has(id))return true;if(this.owners.size>=this.max)return false;this.owners.add(id);return true;}
        release(id){this.owners.delete(id);}
    }
    return {config,attacks,seeded,overlaps,active,duration,resolve,hit,Slots};
})();

/** Incremental adapters retain existing entities and renderer; simulation owns all timing. */
function installCombatCore() {
    const now=()=>GameRuntime.now()/1000;
    Character.prototype.draw=function(ctx){
        if(!this.img?.complete||!this.img.naturalWidth)return;
        const width=this.img.naturalWidth,height=this.img.naturalHeight;
        if(!this.sheetAdapter||this.sheetImage!==this.img||this.sheetCount!==this.frameCount){
            this.sheetImage=this.img;this.sheetCount=this.frameCount;
            const record=[...ImageCache.records.entries()].find(([,r])=>r.image===this.img);
            const count=width%this.frameCount===0?this.frameCount:1;
            this.sheetAdapter=new AnimationAdapter(AnimationAdapter.grid({image:record?.[0]||this.img.src,width,height,columns:count}));
        }
        this.sheetAdapter.elapsed=this.currentFrame*.1;
        const frame=this.sheetAdapter.frame;
        this.sheetAdapter.draw(ctx,{x:this.otherDirection?this.x+this.width:this.x,y:this.y,scaleX:this.width/frame.w,scaleY:this.height/frame.h,flip:this.otherDirection});
    };
    Character.prototype.animate=function(){
        this.id="hero";this.comboIndex=0;this.comboHits=0;this.queue=[];this.dodgeUntil=0;this.immuneUntil=0;this.nextAttackAt=0;this.dodgeReadyAt=0;
        gameSetInterval(()=>this.updateCore(),1000/60,this);
        gameSetInterval(()=>{
            const jumping=this.isAboveGround()||this.speedY>0;
            if(this.isDead)this.activateDeadAnimation();
            else if(this.isAttacking)this.activateAttackAnimation();
            else if(this.isHurt)this.activateHurtAnimation();
            else if(jumping)this.activateJumpAnimation();
            else this.activateWalkAnimation();
            if(this.isDead){this.currentFrame=Math.min(this.currentFrame+1,this.frameCount-1);this.deadAnimationFinished=this.currentFrame===this.frameCount-1;}
            else this.currentFrame=(this.currentFrame+1)%this.frameCount;
        },100,this);
    };
    Character.prototype.updateCore=function(){
        if(!this.world||this.isDead)return;
        const t=now();
        if(this.stunUntil>t)return;
        if(this.isAttacking && t-this.attackStartSeconds>=Combat.duration(this.attackDefinition)-1e-8){
            this.isAttacking=false;this.nextAttackAt=t+this.attackDefinition.cooldown;this.comboIndex=0;
        }
        this.queue=this.queue.filter(c=>c.expires>=t-1e-8);
        if(this.queue.length && this.consumeCommand(this.queue[0].type))this.queue.shift();
        const k=this.world.keyboard;
        const movement=this.world.movementIntent;
        let x=movement ? movement.x : Number(k.RIGHT)-Number(k.LEFT);
        if(this.dodgeUntil>t)x=this.dodgeDirection*2.2;
        this.x=Math.max(0,Math.min(this.world.level.level_end_x,this.x+x*300/60));
        if(x)this.otherDirection=x<0;
        if((movement?.jump ?? k.SPACE)&&!this.isAboveGround())this.jump();
        this.world.camera_x=-this.x;
        this.animationState=this.isDead?"death":this.isHurt?"hurt":this.dodgeUntil>t?"dodge":this.isAttacking?this.attackDefinition.id:this.isAboveGround()?(this.speedY>0?"jump":"fall"):x?"walk":"idle";
        if(this.specialUntil>t)this.animationState="special";
        if(this.shouldPlayAttackSound())this.world.audioManager?.playAttackSound();
    };
    Character.prototype.consumeCommand=function(type){
        const t=now();if(this.isDead||this.dodgeUntil>t||this.stunUntil>t)return false;
        const elapsed=t-this.attackStartSeconds;
        const inside=windows=>windows.some(([a,b])=>elapsed+1e-8>=a&&elapsed<=b+1e-8);
        if(type==="dodge"){
            if(t<this.dodgeReadyAt || (this.isAttacking&&!inside(this.attackDefinition.cancelWindows)))return false;
            this.isAttacking=false;this.comboIndex=0;this.dodgeDirection=this.otherDirection?-1:1;
            this.dodgeUntil=t+Combat.config.dodgeDuration;this.immuneUntil=t+Combat.config.dodgeImmunity;this.dodgeReadyAt=t+Combat.config.dodgeCooldown;
            this.world.emit("abilityUsed",{sourceId:this.id,abilityId:"dodge",worldPosition:{x:this.x,y:this.y}});return true;
        }
        if(type==="special"){
            if(this.isAttacking&&!inside(this.attackDefinition.cancelWindows))return false;
            if(!this.world.castShield())return false;this.isAttacking=false;this.comboIndex=0;return true;
        }
        if(!["light","heavy"].includes(type))return false;
        let index=1;
        if(this.isAttacking){
            if(type!=="light"||!this.attackDefinition.id.startsWith("light")||this.comboIndex>=3||!inside(this.attackDefinition.comboWindows))return false;
            index=this.comboIndex+1;
        }else if(t<this.nextAttackAt)return false;
        const def=Combat.attacks[type==="heavy"?"heavy":`light${index}`];
        this.attackDefinition=def;this.attackStartSeconds=t;this.attackStartTime=GameRuntime.now();this.lastAttackTime=GameRuntime.now();this.attackSoundPlayed=false;
        this.attackInstance={ownerId:this.id,attackId:def.id,startTick:GameRuntime.tick,targetIds:new Set()};
        this.comboIndex=type==="heavy"?0:index;this.isAttacking=true;this.currentFrame=0;
        this.world.emit("attackStarted",{sourceId:this.id,attackId:def.id,worldPosition:{x:this.x,y:this.y}});return true;
    };
    Character.prototype.startAttack=function(){return this.world?.command({type:"light",actorId:this.id,inputTick:GameRuntime.tick})||false;};
    Character.prototype.isInAttackHitWindow=function(){return !!this.isAttacking&&Combat.active(this.attackDefinition,now()-this.attackStartSeconds);};
    Character.prototype.getAttackBox=function(){const w=this.attackDefinition?.range||65;return {x:this.otherDirection?this.x-w+26:this.x+this.width-26,y:this.y+40,width:w,height:this.height-90,offset:{top:0,right:0,bottom:0,left:0}};};
    Character.prototype.getAttackCooldownProgress=function(){return this.isAttacking?Math.min(1,(now()-this.attackStartSeconds)/Combat.duration(this.attackDefinition)):Math.max(0,Math.min(1,1-(this.nextAttackAt-now())/.08));};

    World.prototype.pause=function(){if(this.phase!=="running"||this.isDisposed)return;this.phase="paused";this.character.queue=[];GameRuntime.pause();};
    World.prototype.resume=function(){if(this.phase!=="paused"||this.isDisposed)return;this.phase="running";GameRuntime.resume();};
    World.prototype.finish=function(result){if(this.gameFinished||this.isDisposed)return;this.gameFinished=true;this.phase=result;this.emit("missionFinished",{result});GameRuntime.finish();this.onGameEnd?.(result);};
    World.prototype.command=function(command){
        if(this.phase!=="running"||this.isDisposed||command.actorId!==this.character.id||!Number.isInteger(command.inputTick)||command.inputTick>GameRuntime.tick||GameRuntime.tick-command.inputTick>8||!["light","heavy","dodge","special"].includes(command.type))return false;
        const q=this.character.queue;if(q.length>=8)q.shift();q.push({type:command.type,expires:now()+Combat.config.buffer});return true;
    };
    World.prototype.setMovementIntent=function(intent){if(this.isDisposed)return;this.movementIntent={x:Math.max(-1,Math.min(1,Number(intent.x)||0)),jump:!!intent.jump};};
    World.prototype.isColliding=Combat.overlaps;
    World.prototype.canTakeDamage=function(){return !this.character.isDead&&now()>=this.character.immuneUntil&&GameRuntime.now()-this.character.lastHit>=500;};
    World.prototype.applyCharacterDamage=function(damage){
        const c=this.character;const r=Combat.resolve({hp:c.energy,dead:c.isDead,immune:!this.canTakeDamage()},damage);
        if(r.status!=="applied")return r.status;c.energy=r.hp;c.lastHit=GameRuntime.now();c.isHurt=true;c.stunUntil=now()+.15;c.comboHits=0;c.isAttacking=false;
        this.statusBar.setPercentage(c.energy);this.audioManager?.playHurtSound();this.emit("damageApplied",{sourceId:"enemy",targetId:c.id,damage,worldPosition:{x:c.x,y:c.y}});
        if(c.energy<=0){c.isDead=true;this.emit("entityDefeated",{targetId:c.id});}return r.status;
    };
    World.prototype.checkAttackCollisions=function(){
        const c=this.character;if(!c.isInAttackHitWindow())return;
        for(const e of this.enemies){
            if(e.isDead||!Combat.overlaps(c.getAttackBox(),e))continue;
            const r=Combat.hit(c.attackInstance,e,c.attackDefinition,now()<(e.immuneUntil||0));
            if(r.status!=="applied")continue;
            this.damageEnemy(e,r.hp,c.attackDefinition,c.id);c.comboHits++;
        }
    };
    World.prototype.damageEnemy=function(e,hp,def,sourceId){
        const damage=e.energy-hp;e.energy=hp;e.remainingHealth=hp;e.stunUntil=now()+def.hitstun;
        e.x=Math.max(0,Math.min(this.level.level_end_x,e.x+(this.character.otherDirection?-1:1)*def.knockback));
        if(e instanceof Endboss){e.energy=hp;if(hp<=0){e.setState("dead");e.deadAnimationFinished=false;}else{e.setState("hurt");gameSetTimeout(()=>{if(!e.isDead)e.setState("idle");},def.hitstun*1000,e);}this.bossStatusBar.setPercentage(hp);}
        else if(hp<=0){e.isDead=true;e.isAttacking=false;e.deadAt=now();this.slots?.release(e.id);}
        this.emit("hitConfirmed",{sourceId,targetId:e.id,worldPosition:{x:e.x+e.width/2,y:e.y+e.height/2}});
        this.emit("damageApplied",{sourceId,targetId:e.id,damage,worldPosition:{x:e.x,y:e.y}});
        if(hp<=0)this.emit("entityDefeated",{sourceId,targetId:e.id});
        GameRuntime.hitstop(Combat.config.hitstop);
    };
    World.prototype.triggerSpecialAttack=function(){return this.command({type:"special",actorId:this.character.id,inputTick:GameRuntime.tick});};
    World.prototype.castShield=function(){
        const c=this.character;if(!c.activateSpecial())return false;
        c.specialUntil=now()+.35;
        this.projectiles.push({id:`shield-${GameRuntime.tick}`,type:"shield",x:c.x+c.width/2,y:c.y+90,width:32,height:32,vx:(c.otherDirection?-1:1)*600,life:.9,age:0,targetIds:new Set()});
        this.emit("abilityUsed",{sourceId:c.id,abilityId:"special",worldPosition:{x:c.x,y:c.y}});return true;
    };
    const configure=World.prototype.configureScene;
    World.prototype.configureScene=function(){
        configure.call(this);this.slots=new Combat.Slots(Combat.config.maxAttackers);this.projectiles=[];
        this.enemies.forEach((e,i)=>{e.id=`enemy-${i}`;e.energy=e instanceof Endboss?100:e instanceof Troll?90:50;e.maxEnergy=e.energy;e.maxRemainingHealth=e.energy;e.remainingHealth=e.energy;});
        // M1 special is available independently of legacy shop progression.
        this.character.specialUnlocked=true;
    };
    const bossAttack=Endboss.prototype.attack;
    Endboss.prototype.attack=function(){if(this.world.slots.acquire(this.id))bossAttack.call(this);};
    const bossUpdate=Endboss.prototype.updateBehavior;
    Endboss.prototype.updateBehavior=function(c){if(!this.isAttacking)this.world.slots.release(this.id);bossUpdate.call(this,c);};
    const oldBar=World.prototype.drawEnemyHealthBar;
    World.prototype.drawEnemyHealthBar=function(e){
        oldBar.call(this,e);
        if(e.isAttacking&&!e.isDead){this.ctx.save();this.ctx.fillStyle=e.role==="brute"?"#ff6b45":"#ffc851";this.ctx.font="bold 20px sans-serif";this.ctx.fillText("!",e.x+e.width/2,e.y-16);this.ctx.restore();}
    };
    const oldRun=World.prototype.run;
    World.prototype.run=function(){oldRun.call(this);gameSetInterval(()=>this.updateProjectiles(),1000/60,this);};
    World.prototype.updateProjectiles=function(){
        const c=this.character;
        for(const p of this.projectiles){
            p.age+=1/60;p.x+=p.vx/60;
            if(p.type==="shield"){
                if(p.age>.45)p.vx=(c.x+c.width/2-p.x>=0?1:-1)*600;
                for(const e of this.enemies){if(e.isDead||p.targetIds.has(e.id)||!Combat.overlaps(p,e))continue;
                    const r=Combat.resolve({hp:e.energy,dead:e.isDead,immune:now()<(e.immuneUntil||0)},32);
                    if(r.status==="applied"){p.targetIds.add(e.id);this.damageEnemy(e,r.hp,{knockback:45,hitstun:.25},c.id);}
                }
            }else if(this.canTakeDamage()&&Combat.overlaps(p,c)){this.applyCharacterDamage(15);p.life=0;}
        }
        this.projectiles=this.projectiles.filter(p=>p.age<p.life);
    };
    const drawEffects=World.prototype.drawSpecialEffects;
    World.prototype.drawSpecialEffects=function(){
        drawEffects.call(this);
        for(const p of this.projectiles){this.ctx.save();this.ctx.fillStyle=p.type==="shield"?"#69d5ff":"#ffb347";this.ctx.beginPath();this.ctx.arc(p.x+p.width/2,p.y+p.height/2,p.width/2,0,Math.PI*2);this.ctx.fill();this.ctx.restore();}
    };
    World.prototype.keepEnemyAfterCleanup=function(e){return e instanceof Endboss||!e.isDead||now()-(e.deadAt||now())<.35;};
    World.prototype.checkCollisions=function(){if(!this.canTakeDamage())return;for(const e of this.enemies){if(e.isDead)continue;if(this.enemyHitsCharacter(e)){this.applyCharacterDamage(e.role==="brute"?30:20);break;}}};
    World.prototype.enemyAllowsContactDamage=function(){return false;};
    // Replace regular-enemy movement with fair intent, telegraph and shared attack slots.
    function animateEnemy(){gameSetInterval(()=>this.updateRole(),1000/60,this);gameSetInterval(()=>{if(this.isDead)return;const frames=this.IMAGES_WALKING;this.img=this.imageCache[frames[this.currentImageIndex++%frames.length]];},120,this);}
    function updateRole(){
        if(!this.world||this.isDead)return;
        const t=now(),w=this.world,c=w.character;
        this.role ||= this instanceof Troll?"brute":"soldier";
        if(this.stunUntil>t){w.slots.release(this.id);this.isAttacking=false;return;}
        const distance=(c.x+c.width/2)-(this.x+this.width/2);if(!this.isAttacking)this.otherDirection=distance<0;
        if(this.isAttacking){
            if(t-this.intentStart>=this.intentDuration){
                if(this.role==="gunner")w.projectiles.push({id:`shot-${this.id}-${GameRuntime.tick}`,type:"bullet",x:this.x+this.width/2,y:this.y+this.height*.55,width:14,height:14,vx:(this.otherDirection?-1:1)*240,age:0,life:3});
                this.isAttacking=false;w.slots.release(this.id);this.nextIntent=t+(this.role==="brute"?1.8:1.2);
            }return;
        }
        const range=this.role==="gunner"?450:this.role==="brute"?130:100;
        if(Math.abs(distance)<=range&&t>=(this.nextIntent||0)&&w.slots.acquire(this.id)){
            this.isAttacking=true;this.hasAppliedAttackDamage=false;this.intentStart=t;this.attackStartTime=GameRuntime.now();this.intentDuration=this.role==="brute"?.85:this.role==="gunner"?.7:.55;this.state="attack";
        }else if(Math.abs(distance)>range*.75)this.x+=Math.sign(distance)*(this.role==="brute"?38:this.role==="gunner"?55:85)/60;
        this.state=this.isAttacking?"attack":"walk";
        this.animationState=this.isAttacking?"telegraph":"walk";
    }
    for(const Type of [Orc,Troll]){
        Type.prototype.animate=animateEnemy;Type.prototype.updateRole=updateRole;
        Type.prototype.isInAttackHitWindow=function(){const e=now()-this.intentStart;return this.isAttacking&&this.role!=="gunner"&&e>=this.intentDuration-.15&&e<=this.intentDuration;};
        Type.prototype.tryConsumeAttackDamage=function(){if(this.hasAppliedAttackDamage||!this.isInAttackHitWindow())return false;this.hasAppliedAttackDamage=true;return true;};
        Type.prototype.getAttackBox=function(){const width=this.role==="brute"?95:65;return {x:this.otherDirection?this.x-width+30:this.x+this.width-30,y:this.y+35,width,height:this.height-55};};
    }
}
