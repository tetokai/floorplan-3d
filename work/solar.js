// NOAA fractional year and equation of time. Beijing UTC+8. Public coordinates rounded to 0.01°.
const solarDate = $('#solarDate');
solarDate.value = new Date(Date.now()+8*3600000).toISOString().slice(0,10);
function solarPosition(day,hour){
  const {sin,cos,PI}=Math, rad=PI/180, lat=39.86*rad, lon=116.33;
  const year=Number(day.slice(0,4)), start=Date.UTC(year,0,1);
  const g=2*PI*(Date.parse(day)-start+(hour-12)*3600000)/(Date.UTC(year+1,0,1)-start);
  const eq=229.18*(.000075+.001868*cos(g)-.032077*sin(g)-.014615*cos(2*g)-.040849*sin(2*g));
  const dec=.006918-.399912*cos(g)+.070257*sin(g)-.006758*cos(2*g)+.000907*sin(2*g)-.002697*cos(3*g)+.00148*sin(3*g);
  const ha=((hour-12)*15+lon-120+eq/4)*rad;
  const east=-cos(dec)*sin(ha), up=sin(lat)*sin(dec)+cos(lat)*cos(dec)*cos(ha);
  const south=sin(lat)*cos(dec)*cos(ha)-cos(lat)*sin(dec);
  return {east,up,south,alt:Math.asin(up)/rad,az:(Math.atan2(east,-south)/rad+360)%360};
}
// Keep shadow casters at full height even when viewing the cutaway.
const shadeOnly=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:THREE.DoubleSide});
let southShade;
function shadeBox([x,y,X,Y],base,height){
  if(height<=0)return;
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(M(X-x),height,M(Y-y)),shadeOnly);
  mesh.position.set(wx((x+X)/2),base+height/2,wz((y+Y)/2));
  mesh.castShadow=true;
  archUp.add(mesh);
  return mesh;
}
function buildShade(top){
  shadeBox([3100,0,12700,5500],H,.03);
  shadeBox([0,5500,12700,12600],H,.03);
  if(top<H){
    WALLS.forEach((w,i)=>{if(w[4]!=='low'&&!state.demolished.includes('w'+i))shadeBox(w,top,H-top)});
    WINS.forEach(r=>{shadeBox(r,top,r[4]/1000-top);shadeBox(r,2.4,H-2.4)});
    [...DOORS,...SLIDES].forEach(d=>{const h=d.v?2.4:2.1;shadeBox(d.rect,h,H-h)});
  }
  southShade=shadeBox([0,12600,12700,12615],0,1);
}
function applyLight(){
  const {east,up,south,alt,az}=solarPosition(solarDate.value||solarDate.defaultValue,opt.hour);
  const daylight=Math.max(0,up), warm=1-daylight;
  sun.position.set(east,up,south).multiplyScalar(24);
  sun.target.position.set(0,0,0);
  const floor=Number($('#floorHeight').value||6), distance=+$('#southDistance').value;
  // Project a continuous east-west obstruction onto the south facade.
  const blocked=south>0 && up>0 && distance>0 ? +$('#southHeight').value-floor-distance*up/south : 0;
  southShade.visible=blocked>0;
  southShade.scale.y=Math.max(.001,Math.min(H,blocked));
  southShade.position.y=southShade.scale.y/2;
  $('#solarAngles').textContent='高度 '+alt.toFixed(1)+'° · 方位 '+az.toFixed(1)+'°';
  $('#solarStatus').textContent=opt.night?'夜景模式已开启':up<=0?'太阳在地平线下':south<=0?'太阳在北侧':blocked>=2.4?'南窗全部受遮挡':blocked>.12?'南窗遮挡至室内地面以上 '+blocked.toFixed(2)+' m':distance>0 && +document.getElementById("southHeight").value>0?'前楼未遮挡南窗':'未计前楼遮挡';
  sun.color.setHSL(.09,.25+warm*.4,.92-warm*.12);
  sun.intensity=opt.night||up<=0?0:2.6*(1-Math.exp(-6*daylight));
  hemi.intensity=opt.night?.12:.32+1.16*Math.min(1,daylight*7);
