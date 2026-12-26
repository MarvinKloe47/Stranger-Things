const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {context}=require('./harness.cjs');
test('local CC0 PNG fixture and Captain reference metadata validate and roundtrip',()=>{
 const h=context(),b=fs.readFileSync('tests/fixtures/sprites/hit-spark-ember.png');assert.equal(b.readUInt32BE(16),1024);assert.equal(b.readUInt32BE(20),128);
 h.run('var fixture=AnimationAdapter.grid({image:"tests/fixtures/sprites/hit-spark-ember.png",width:1024,height:128,columns:8,duration:1/14});fixture.clips[0].loop=false;var a=new AnimationAdapter(fixture);a.update(7/14+.001)');assert.equal(h.run('a.frame.id'),'f7');assert.equal(h.run('AnimationAdapter.serialize(AnimationAdapter.parse(AnimationAdapter.serialize(fixture)))===AnimationAdapter.serialize(fixture)'),true);
 h.c.reference=JSON.parse(fs.readFileSync('docs/asset-analysis/captain-america.reference.json','utf8'));assert.equal(h.run('AnimationAdapter.validate(reference,{width:1919,height:6083}).frameRects.length'),12);assert.equal(h.run('reference.review.runtimeIntegrationAllowed'),false);
});
