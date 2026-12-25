// Room-specific finishes. UVs are in metres, shared across the open floor.
function parquet(g,W){
  const u=W/8;
  for(let i=-3;i<8;i++)for(let j=-3;j<8;j++){
    const phase=(i+j+16)%8;
    if(phase!==0&&phase!==4)continue;
    const rand=rng(128+((i+8)%8)*8+(j+8)%8);
    g.save();g.translate(i*u,j*u);
    if(phase){g.translate(u,0);g.rotate(Math.PI/2)}
    g.fillStyle=rgbK('#87634f',.89+rand()*.22);g.fillRect(1,1,u*4-2,u-2);
    for(let k=0;k<95;k++){
      const y=rand()*u;
      g.strokeStyle=k%3?'rgba(53,24,12,.095)':'rgba(243,196,139,.14)';
      g.beginPath();g.moveTo(0,y);g.bezierCurveTo(1.4*u,y+rand()*14-7,2.3*u,y-5,4*u,y+rand()*6-3);g.stroke();
    }
    g.restore();
  }
}
function stoneVeins(g,W,diamond){
  const rand=rng(162);
  for(let k=0;k<115;k++){
    const y=rand()*W*1.6-.35*W;
    g.beginPath();
    for(let x=0;x<=W;x+=2)g.lineTo(x,y-x*.31+7*Math.sin(x*.016+y)+2*Math.sin(x*.093+y)+rand()*1.8);
    g.lineWidth=k%4?1+rand()*2:4+rand()*13;
    g.strokeStyle=k%4?'rgba(107,78,58,.085)':'rgba(128,99,83,.032)';g.stroke();
  }
  if(diamond){
    g.save();g.translate(W/2,W/2);g.rotate(Math.PI/4);
    g.fillStyle='#302925';g.fillRect(-W*.055,-W*.055,W*.11,W*.11);g.restore();
  }
}
let contactMat;
function contactShade(group,w,d){
  if(!contactMat){
    const cv=document.createElement('canvas');cv.width=cv.height=256;
    const ctx=cv.getContext('2d');
    ctx.filter='blur(13px)';ctx.fillStyle='#2c160b';ctx.fillRect(32,32,192,192);
    contactMat=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,opacity:.44,depthWrite:false});
  }
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(w*1.34,d*1.34),contactMat);
  plane.rotation.x=-Math.PI/2;plane.position.y=.017;plane.raycast=()=>{};
  group.add(plane);
}
