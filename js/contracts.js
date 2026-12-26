/* Public presentation adapter. No entity references escape. */
function freezeSnapshot(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
        Object.values(value).forEach(freezeSnapshot); Object.freeze(value);
    }
    return value;
}
World.prototype.getSnapshot = function () {
    const c = this.character;
    return freezeSnapshot({version:1, phase:this.phase || (this.gameFinished ? "win" : "running"),
        tick: typeof GameRuntime.tick === "number" ? GameRuntime.tick : 0,
        hero:{id:c.id || "hero",hp:c.energy,maxHp:100,coins:c.coins,x:c.x,y:c.y,animation:c.animationState || c.currentAnimation},
        abilities:[{id:"special",unlocked:c.specialUnlocked,cooldownRemaining:(1-c.getSpecialCooldownProgress())*c.specialCooldown/1000,cooldownTotal:c.specialCooldown/1000}],
        mission:{id:"street-01",section:"invasion"},
        enemies:this.enemies.map((e,i)=>({id:e.id || `enemy-${i}`,hp:e.energy ?? e.remainingHealth ?? 1,maxHp:e.maxEnergy ?? e.maxRemainingHealth ?? 1,x:e.x,y:e.y,animation:e.state || "walk"})),
        combo:{index:c.comboIndex || 0,hits:c.comboHits || 0},camera:{x:this.camera_x,y:0},
        projectiles:(this.projectiles || []).map(p=>({id:p.id,x:p.x,y:p.y,type:p.type}))});
};
World.prototype.subscribe = function (listener) {
    this.listeners ||= new Set(); this.listeners.add(listener);
    return () => this.listeners.delete(listener);
};
World.prototype.emit = function (type, payload = {}) {
    if (this.isDisposed) return;
    this.eventSequence = (this.eventSequence || 0) + 1;
    const event = freezeSnapshot({...payload,type,eventId:this.eventSequence,tick:GameRuntime.tick || 0});
    for (const listener of this.listeners || []) { try { listener(event); } catch (error) { console.error("Presentation listener failed", error); } }
};
