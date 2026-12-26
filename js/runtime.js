/** One RAF, deterministic 60 Hz simulation. Legacy callbacks are scheduled in simulation time. */
class GameRuntime {
    static stepMs = 1000 / 60;
    static maxSteps = 5;
    static jobs = new Map();
    static renderers = new Set();
    static nextId = 1;
    static tick = 0;
    static time = 10000;
    static phase = "running";
    static accumulator = 0;
    static lastFrame = null;
    static raf = null;
    static hitstopRemaining = 0;
    static random = Math.random;
    static now() { return this.time; }
    static schedule(callback, delay, repeat, owner) {
        if (this.phase === "disposed") return 0;
        const id = this.nextId++;
        this.jobs.set(id,{callback,delay:Math.max(this.stepMs,delay),due:this.time+Math.max(this.stepMs,delay),repeat,owner});
        this.start(); return id;
    }
    static setInterval(callback, delay, owner) { return this.schedule(callback,delay,true,owner); }
    static setTimeout(callback, delay, owner) { return this.schedule(callback,delay,false,owner); }
    static requestAnimationFrame(callback) { this.renderers.add(callback); this.start(); return callback; }
    static start() {
        if (this.raf !== null || this.phase === "disposed" || typeof window === "undefined") return;
        this.raf = window.requestAnimationFrame(t => {
            this.raf = null; this.advanceFrame(t);
            if (this.jobs.size || this.renderers.size) this.start();
        });
    }
    static advanceFrame(timestamp) {
        const elapsed = this.lastFrame === null ? 0 : Math.max(0, Math.min(250,timestamp-this.lastFrame));
        this.lastFrame=timestamp;
        if (this.phase === "running") {
            this.accumulator += elapsed;
            let steps=0;
            while(this.accumulator + 1e-7 >= this.stepMs && steps++ < this.maxSteps) {
                this.accumulator -= this.stepMs; this.step();
                if(this.phase !== "running") {this.accumulator=0;break;}
            }
            if (steps > this.maxSteps) this.accumulator %= this.stepMs;
        } else this.accumulator=0;
        if (this.phase !== "disposed") {
            const callbacks=[...this.renderers]; this.renderers.clear(); callbacks.forEach(fn=>fn(timestamp));
        }
    }
    static step() {
        if(this.phase !== "running") return;
        if(this.hitstopRemaining > 0) {this.hitstopRemaining=Math.max(0,this.hitstopRemaining-this.stepMs);return;}
        this.tick++; this.time=10000+this.tick*this.stepMs;
        for(const [id,job] of [...this.jobs]) {
            if(this.phase !== "running") break;
            if(!this.jobs.has(id) || job.due > this.time+1e-7) continue;
            if(job.owner?.isDisposed) {this.jobs.delete(id);continue;}
            if(job.repeat) job.due+=job.delay; else this.jobs.delete(id);
            job.callback();
        }
    }
    static hitstop(seconds) { this.hitstopRemaining=Math.max(this.hitstopRemaining,seconds*1000); }
    static pause() {if(this.phase === "running") this.phase="paused";}
    static resume() {if(this.phase === "paused") {this.phase="running";this.lastFrame=null;}}
    static finish() {if(this.phase !== "disposed") {this.phase="finished";this.jobs.clear();}}
    static cancelOwner(owner) {for(const [id,j] of this.jobs) if(j.owner===owner)this.jobs.delete(id);}
    static clearAll() {
        if(this.raf !== null && typeof window !== "undefined") window.cancelAnimationFrame(this.raf);
        this.raf=null;this.jobs.clear();this.renderers.clear();this.accumulator=0;this.lastFrame=null;
        this.tick=0;this.time=10000;this.hitstopRemaining=0;this.phase="running";
    }
    static dispose() {this.clearAll();this.phase="disposed";}
    static get resources() {return {jobs:this.jobs.size,renderers:this.renderers.size,raf:this.raf===null?0:1};}
}
function gameSetInterval(callback,delay,owner) {return GameRuntime.setInterval(callback,delay,owner);}
function gameSetTimeout(callback,delay,owner) {return GameRuntime.setTimeout(callback,delay,owner);}
function gameRequestAnimationFrame(callback) {return GameRuntime.requestAnimationFrame(callback);}
