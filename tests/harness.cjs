const fs=require('node:fs'),vm=require('node:vm');
function context({storageDenied=false}={}){
 const store=new Map(), listeners={},raf=new Map();let handle=0;
 class Image {constructor(){this.width=64;this.height=this.naturalHeight=64;this.naturalWidth=64;this.complete=true;}set src(v){this._src=v;if(v.startsWith('assets/')&&!fs.existsSync(v)){this.naturalWidth=0;this.onerror?.();return;}if(v.endsWith('.png')){const b=fs.readFileSync(v);this.width=this.naturalWidth=b.readUInt32BE(16);this.height=this.naturalHeight=b.readUInt32BE(20);}this.onload?.();}get src(){return this._src;}}
 const noop=()=>{},canvas={width:720,height:480},ctx=new Proxy({canvas},{get(o,k){return k in o?o[k]:noop;}});canvas.getContext=()=>ctx;
 const c=vm.createContext({console,Image,Audio:class{play(){return Promise.resolve()}pause(){}},performance:{now:()=>0},localStorage:{getItem(k){if(storageDenied)throw Error('denied');return store.get(k)??null},setItem(k,v){if(storageDenied)throw Error('denied');store.set(k,v)}},window:{requestAnimationFrame(fn){raf.set(++handle,fn);return handle},cancelAnimationFrame(id){raf.delete(id)},addEventListener(k,fn){listeners[k]=fn},matchMedia:()=>({matches:false}),innerWidth:1280,innerHeight:720},document:{getElementById:()=>null,querySelector:()=>canvas,querySelectorAll:()=>[]}});
 for(const match of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g))vm.runInContext(fs.readFileSync(match[1],'utf8'),c,{filename:match[1]});
 c.canvasMock=canvas;c.rafMock=raf;c.storageMock=store;c.listenersMock=listeners;
 return {c,run:s=>vm.runInContext(s,c)};
}
module.exports={context};
