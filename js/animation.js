/** Shared cache with explicit loading/error status and original neutral fallback. */
const ImageCache = {
    records:new Map(),
    fallback:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect x="12" y="8" width="40" height="52" rx="8" fill="#547fa3"/><circle cx="32" cy="18" r="8" fill="#c7dce5"/></svg>'),
    load(path){
        if(this.records.has(path))return this.records.get(path);
        const image=new Image(),record={image,status:"loading",error:null};this.records.set(path,record);
        image.onload=()=>{record.status=record.error?"fallback":"ready";};
        image.onerror=()=>{record.error=`Unable to load ${path}`;record.status="error";image.onerror=()=>{record.status="error";};image.src=this.fallback;};
        image.src=path;return record;
    }
};
class AnimationAdapter {
    static grid({image,width,height,columns,rows=1,duration=.1,clip="idle"}) {
        if(!Number.isInteger(columns)||!Number.isInteger(rows)||columns<1||rows<1||width%columns||height%rows)throw Error("Invalid grid");
        const frameRects=Array.from({length:columns*rows},(_,i)=>({id:`f${i}`,x:i%columns*width/columns,y:Math.floor(i/columns)*height/rows,w:width/columns,h:height/rows}));
        return {schemaVersion:1,image,frameRects,clips:[{id:clip,loop:true,frames:frameRects.map(f=>({frameId:f.id,duration}))}],pivots:{},hurtboxes:{},hitboxes:{}};
    }
    static validate(data,bounds) {
        if(data?.schemaVersion!==1||typeof data.image!=="string"||!data.image||!Array.isArray(data.frameRects)||!data.frameRects.length||!Array.isArray(data.clips)||!data.clips.length)throw Error("Invalid metadata v1");
        const ids=new Set(),clips=new Set();
        for(const f of data.frameRects){
            if(f.image!==undefined&&(typeof f.image!=="string"||!f.image))throw Error("Invalid frame image");
            if(typeof f.id!=="string"||!f.id||ids.has(f.id)||![f.x,f.y,f.w,f.h].every(Number.isInteger)||f.x<0||f.y<0||f.w<=0||f.h<=0)throw Error("Invalid frame rectangle");
            if(bounds&&(f.x+f.w>bounds.width||f.y+f.h>bounds.height))throw Error("Frame outside image");ids.add(f.id);
        }
        for(const c of data.clips){if(typeof c.id!=="string"||clips.has(c.id)||typeof c.loop!=="boolean"||!Array.isArray(c.frames)||!c.frames.length)throw Error("Invalid clip");clips.add(c.id);
            for(const f of c.frames)if(!ids.has(f.frameId)||!Number.isFinite(f.duration)||f.duration<=0)throw Error("Invalid frame reference/duration");}
        for(const field of ["pivots","hurtboxes","hitboxes"]){if(!data[field]||typeof data[field]!=="object"||Array.isArray(data[field]))throw Error(`Missing ${field}`);
            for(const [id,value] of Object.entries(data[field])){
                if(!ids.has(id))throw Error("Unknown frame reference");const f=data.frameRects.find(f=>f.id===id);
                if(field==="pivots"){if(!Number.isFinite(value.x)||!Number.isFinite(value.y)||value.x<0||value.y<0||value.x>f.w||value.y>f.h)throw Error("Invalid pivot");}
                else {if(!Array.isArray(value))throw Error("Invalid boxes");for(const b of value)if(![b.x,b.y,b.w,b.h].every(Number.isFinite)||b.w<=0||b.h<=0||b.x<0||b.y<0||b.x+b.w>f.w||b.y+b.h>f.h)throw Error("Invalid box");}
            }
        }
        return data;
    }
    static fromImages(paths,width,height,duration=.1){
        if(!paths.length)throw Error("Empty image list");
        const data=this.grid({image:paths[0],width:width*paths.length,height,columns:paths.length,duration});
        data.frameRects.forEach((f,i)=>{f.x=0;f.image=paths[i];});return this.validate(data,{width,height});
    }
    static serialize(data){return JSON.stringify(this.validate(data),null,2);}
    static parse(json,bounds){return this.validate(JSON.parse(json),bounds);}
    constructor(data,bounds){this.data=AnimationAdapter.validate(data,bounds);this.clip=data.clips[0].id;this.elapsed=0;}
    play(id){if(!this.data.clips.some(c=>c.id===id))throw Error("Unknown clip");if(this.clip!==id){this.clip=id;this.elapsed=0;}}
    update(dt){if(!Number.isFinite(dt)||dt<0)throw Error("Invalid delta");this.elapsed+=dt;}
    get frame(){const clip=this.data.clips.find(c=>c.id===this.clip),total=clip.frames.reduce((n,f)=>n+f.duration,0);let t=clip.loop?this.elapsed%total:Math.min(this.elapsed,total);for(const ref of clip.frames){if(t<ref.duration)return this.data.frameRects.find(f=>f.id===ref.frameId);t-=ref.duration;}return this.data.frameRects.find(f=>f.id===clip.frames.at(-1).frameId);}
    transform(frameId,{x,y,scaleX=1,scaleY=1,flip=false}){
        const f=this.data.frameRects.find(f=>f.id===frameId);if(!f)throw Error("Unknown frame");
        const p=this.data.pivots[frameId]||{x:0,y:0};
        const point=(px,py)=>({x:x+(flip?-(px-p.x):px-p.x)*scaleX,y:y+(py-p.y)*scaleY});
        const boxes=field=>(this.data[field][frameId]||[]).map(b=>({...point(flip?b.x+b.w:b.x,b.y),width:b.w*scaleX,height:b.h*scaleY}));
        return {pivot:{x,y},origin:point(flip?f.w:0,0),hurtboxes:boxes("hurtboxes"),hitboxes:boxes("hitboxes")};
    }
    draw(ctx,{x,y,scaleX=1,scaleY=1,flip=false}){
        const f=this.frame,record=ImageCache.load(f.image||this.data.image),img=record.image;if(!img.complete||!img.naturalWidth)return;
        const p=this.data.pivots[f.id]||{x:0,y:0};ctx.save();ctx.translate(x,y);ctx.scale(flip?-scaleX:scaleX,scaleY);
        if(record.status==="fallback")ctx.drawImage(img,-p.x,-p.y,f.w,f.h);
        else ctx.drawImage(img,f.x,f.y,f.w,f.h,-p.x,-p.y,f.w,f.h);ctx.restore();
    }
}
