const fs=require('fs'), read=p=>fs.readFileSync(p,'utf8'), a=require('child_process').execFileSync('git',['-C','fork','show','730ec09:index.html'],{encoding:'utf8'}).split(/\r?\n/);
function set(i,j,s){a.fill('',i-1,j);a[i-1]=s}
set(386,459,read('plan.js'));
set(506,537,read('furn.js'));
a[265]='<button class="btn chip on" data-layer="ranges" data-en="Cabinet swing">柜门范围</button>'+a[265];
a[312]+='<g id="gRanges" pointer-events="none"></g>';
a[567]=a[567].replace('dims:true','ranges:true,dims:true');
a[735]=read('ranges.js')+'\n'+a[735];
a[736]='  renderRanges();'+a[736];
a[1023]+=`
    \${ui.layers.ranges&&rangeNotes.has(f.id)?'<div class="muted" style="margin:8px 0">'+esc(rangeNotes.get(f.id))+'</div>':''}`;
a[2061]=a[2061].replace('nb = w >= 1.1','nb = f.name !== "干区台盆" && w >= 1.1');
a[791]+=`
  g.innerHTML += '<g fill="#8a4824" pointer-events="none"><rect x="10850" y="7660" width="1650" height="920" fill="#f8e5c8" fill-opacity=".76" stroke="#9a5229" stroke-width="32" stroke-dasharray="82 48"/>'+
    '<path d="M11950 7690V8520H12470V7690Z" fill="#c39e7c" stroke="#8a4824" stroke-dasharray="52 36" stroke-width="19"/>'+
    '<path d="M12200 7740V8460 M12010 7850h390m-390 120h390m-390 120h390m-390 120h390m-390 120h390" stroke="#79573b" stroke-width="18"/>'+
    '<text x="11400" y="8070" font-size="192" text-anchor="middle" font-weight="700">步入式</text><text x="11400" y="8310" font-size="205" font-weight="700" text-anchor="middle">换衣间</text>'+
    '<rect x="10850" y="8520" width="450" height="550" fill="#4e3829" stroke="#251f1b" stroke-width="22"/><path d="M10895 8580h360m-360 215h360m-360 215h360" stroke="#a8a096" stroke-width="14"/><text x="11075" y="8860" font-size="118" font-weight="600" text-anchor="middle" fill="#f3e6d6">端景柜</text>'+
    '<rect x="11300" y="8520" width="1200" height="550" fill="#bdb5ab" stroke="#473c35" stroke-width="22" stroke-dasharray="72 36"/><path d="M11335 8570h620m-60 50h620" stroke="#3b312b" stroke-width="22"/><text x="11900" y="8905" font-size="190" font-weight="600" text-anchor="middle" fill="#322822">衣柜</text></g>';`;
a[2349]=read('closet.js')+'\n'+a[2349];
a[2341]=`    if(x0===3950||x0===9900){
      const z=wz((y0+y1)/2),cx=wx(x0),trim=mat('#473932'),L=M(x1-x0);
      if(top>=2.1)for(let k=-1;k<=1;k++)archUp.add(box(L,.035,.022,trim,cx+L/2,2.064,z+k*.038));
      for(let i=0;i<3;i++)archUp.add(box(.032,Math.min(2.07,top),.026,trim,cx+.018+i*.015,0,z+(i-1)*.035));
      return;
    }`+a[2341];
a[775]=a[775].replace('if (v){', 'if(x0===3950||x0===9900){s+=rc(x0,y0,65,y1-y0,"#645344");return;} if (v){');
a[1515]+="\nimport {Reflector} from 'three/addons/objects/Reflector.js';";
a[2290]="  archUp.children.forEach(o=>{if(o.isReflector)o.dispose()});"+a[2290];
a[2349]+=read('tracks.js');
a[2003]=`      if(f.name==='转角地柜'){
        const wide=f.rot===90, width=wide?d:w,depth=wide?w:d,unit=new THREE.Group();
        unit.rotation.y=wide?Math.PI/2:0;
        unit.add(box(width,.08,depth-.06,'#39302b',0,0,-.03),box(width,.74,depth-.02,c,0,.08,-.01),
          box(width-.006,.735,.02,c,0,.08,depth/2-.01),box(width,.04,depth,'#423e39',0,.82),
          box(width,1.14,.33,'#302b28',0,1.52,-depth/2+.165),
          box(width-.009,1.13,.016,mat('#827d76',{metalness:.78,roughness:.1}),0,1.52,-depth/2+.336),
          box(width,.01,.02,glowMat(),0,1.51,-depth/2+.30));
        if(wide) {
          unit.add(box(.025,.66,depth,'#392f2b',width/2-.013,.86,0));
          unit.add(cyl(.14,.14,.017,woodM('#a89980'),0,.86,.02));
          for(const x of [-.07,.07])unit.add(cyl(.047,.032,.064,ceramic(),x,.88,.02));
        }else unit.add(box(width,.66,.025,'#392f2b',0,.86,-depth/2+.013),tube([[.045,.86,-.11],[.045,1.15,-.11],[.045,1.15,.02],[.045,1.12,.02]],.015,blackMetal()));
        g.add(unit);break;
      }`+a[2003];
a[2365]=`  const tag=document.createElement('div');tag.className='rlabel';tag.style.color='#8a4824';tag.style.border='1px dashed #ac734c';tag.textContent='步入式换衣间';
  const note=new CSS2DObject(tag);note.position.set(wx(11675),opt.cut+.16,wz(8080));note.visible=labelG.visible;labelG.add(note);
`+a[2365];
a[496]=a[496].replace("['desk','长书桌'", "['dualdesk','双人升降桌',2600,700,'#b89069'],['desk','长书桌'");
a[658]=`    case 'dualdesk': return rc(x,y,w,d,c,'rx="20"')+[-w/4,w/4].map(cx=>rc(cx-340,y+100,680,40,'#252628')+rc(cx-220,y+d*.58,440,140,'#454545')).join('');
`+a[658];
a[1886]=read('utility.js')+'\n'+read('study.js')+'\n'+read('tall.js')+'\n'+a[1886];
a[658]=`    case 'washbasin': return rc(x,y,w,d,c)+rc(-300,-150,600,300,'#faf9f0','rx="35"');
    case 'pegunit': case 'shoerack': return rc(x,y,w,d,c)+ln(0,y,0,y+d)+ln(x,y+d-40,x+w,y+d-40);`+a[658];
a[740]=a[740].replace('Math.min(f.w,f.d) >= 380', "(['pegunit','shoerack'].includes(f.type)||Math.min(f.w,f.d) >= 500) && f.type!=='rug'");
a[741]=a[741].replace('rotate(${-f.rot})','rotate(${[\'pegunit\',\'shoerack\'].includes(f.type)?0:-f.rot})').replace('font-size="${fs}"','font-size="${[\'pegunit\',\'shoerack\'].includes(f.type)?135:fs}"');
a[705]=`    case 'backcab': return [3,2,1,2,4].map((n,i)=>rc(x+i*w/5,y,w/5,d,shade(c,1.4-n*.14))+'<text x="'+(x+(i+.5)*w/5)+'" y="40" font-size="123" text-anchor="middle" fill="'+(n>=3?'#fff':'#342515')+'">'+(i===2?'高低书柜':n+'层')+'</text>').join('');
    case 'pantry': case 'coldcol': case 'walloven':
      return rc(x,y,w,d,c)+rc(x+15,y+d-65,w-30,45,t==='walloven'?'#24242a':'#65554a');
`+a[705];
a[1860]=`        if(f.name==='书房矮柜')for(let i=-1;i<=1;i++){
          const px=i*.49, py=1.4+(i===0?.12:0);
          g.add(box(.425,.56,.028,'#26221f',px,py,bz+.02),box(.39,.525,.01,'#f8eddc',px,py+.018,bz+.04),
            box(.32,.43,.008,['#70888a','#d09264','#525d53'][i+1],px,py+.065,bz+.051),
            blob(.09,.09,.005,'#f2cea4',px+.035,py+.33,bz+.06));
        }
`+a[1860];
a[2317]=`  for(let i=0;i<27&&.54+i*.07<=top;i++)archUp.add(box(2.04,.068,.025,mat('#e1e5e4',{roughness:.84,transparent:true,opacity:.67}),wx(7625),.47+i*.07,wz(225)));
`+a[2317];
set(780,781,'  s += `<path d="M2100 4330v910m-145 -200l145 200 145 -200" fill="none" stroke="#b5653a" stroke-width="38"/><text x="1640" y="4650" font-size="200" fill="#b5653a">${tr("入户","Entry")}</text>`;');
set(809,812,`    chain(true,-600,3100,[3000,3100,3500]) +
    chain(true,13200,0,[3200,5700,3800]) + chain(true,13650,0,[12700]) +
    chain(false,13300,0,[3700,1900,2000,5000]) + chain(false,13750,0,[12600]);`);
set(871,871,"  $('#subtitle').textContent=tr('建面约 165 m² · 四室两厅两卫 · mm','Approx. 165 m² gross · 4 rooms · mm');");
set(2007,2007,`      g.add(rbox(w + .01,.04,d,stone,0,.82,0,.004));
      if(f.name==='窗下地柜'||f.name==='转角地柜')break;
      g.add(box(w,.62,.012,stone,0,.86,bz+.006));
      if(f.name==='备餐区'){
        for(const s of [-1,1]){const span=w/2-.42;
          if(span>0)g.add(box(span,1.18,.34,cm,s*(.42+span/2),1.48,bz+.17),box(span,.012,.03,glowMat('#fff7e6','#ffe9c4',.8),s*(.42+span/2),1.47,bz+.29));
        }break;
      }`);
a[1843]=`    case 'backcab': {
      const oak=woodM(c), back=woodM(darker(c,.65)), span=w/5;
      const palette=['#463830','#d5bea1','#465b5b','#ad5938','#eddfc7','#32353e','#98845d'];
      g.add(box(w,.87,d-.025,oak,0,0,-.0125));
      [3,2,1,2,4].forEach((rows,i)=>{
        const x=(i-2)*span,H=.9+rows*.36;
        g.add(box(span,H-.87,.016,back,x,.87,bz+.008));
        for(const side of [-1,1])g.add(box(.015,H-.87,d,oak,x+side*(span/2-.0075),.87));
        for(let j=0;j<=rows;j++){
          const y=.9+j*.36;
          g.add(box(span-.03,.03,d-.016,oak,x,y-.03,.008));
          if(j===rows)break;
          const L=x-span/2+.024;
          if((i+j)%4===2){
            for(let k=0;k<3;k++)g.add(box(.226-k*.012,.032,.184,palette[3+k],L+.145,y+.032*k,.03));
            vase(g,L+.41,y,0,.064,.21,'#e0d5bf',R,false);
          }else{
            let offset=0;
            const end=(i+j)%2?1:-1;
            for(let k=0;k<12;k++){
              const bw=.024+R()*.026,bh=.19+R()*.11;
              if(offset+bw>span-.055)break;
              const bx=x+end*(span/2-.024-offset-bw/2);
              g.add(box(bw,bh,.195,palette[(k+i*3+j)%7],bx,y,d/2-.133));
              if(k%3===0)g.add(box(bw*.76,.006,.002,'#dabe88',bx,y+bh*.76,d/2-.035));
              offset+=bw+.002;
            }
          }
        }
      });
      break;
    }
`+a[1843];
a[1845]=`      if(f.name==='石材背景墙'){
        g.add(box(w,.085,d-.08,'#524339',0,0,-.04),box(w,.34,d-.02,cm,0,.085,-.01));
        for(let k=-1;k<=1;k++)g.add(box(w/3-.006,.333,.02,cm,k*w/3,.09,d/2-.01));
        g.add(box(w,.028,d,floorMat('marble'),0,.425));
        break;
      }`+a[1845];
a[2173]=a[2173].replace('th = w*.5625',"th = f.name==='100寸电视'?(w-.016)*.5625+.022:w*.5625");
a[742]=a[742].replace('${label}',`\${label}\${f.name==='100寸电视'?'<text y="235" text-anchor="middle" font-weight="600" font-size="170" fill="#33271e">100寸电视</text>':''}`);
a[2267]=`  if(f.name==='石材背景墙'){
   const slab=floorMat('marble');
   for(let i=-1;i<=1;i++)g.add(box(w/3-.008,2.16,.055,slab,i*w/3,.46,bz+.04));
  }
  if(f.type==='table' && f.name==='岩板餐桌'){
    for(const s of [-1,1])g.add(rod([s*w*.29,1.99,0],[s*w*.29,2.8,0],.006,blackMetal()));
    g.add(box(w*.72,.035,.3,glowMat('#fff4de','#ffdfaa',1.2),0,1.96,0));
    for(let i=0;i<20;i++)for(const s of [-1,1])g.add(cyl(.037,.037,.16,mat('#ffeac6',{roughness:.12,metalness:.38,transparent:true,opacity:.72}),w*.72*((i+.5)/20-.5),1.89,s*.16,8));
  }
  if(f.name==='镜柜台盆'){
    const stone=mat('#503626',{roughness:.24});
    g.add(box(w,1.62,.018,stone,0,.81,bz+.009),box(w,.04,d,stone,0,.775,0));
    for(const s of [-1,1])g.add(box(.025,.93,.04,glowMat('#fff2dc','#ffdfaa',1),s*(w/2-.035),1.12,bz+.03));
  }
`+a[2267];
// 家庭储物中心：2D 符号、3D 模型、面板说明与旧方案迁移
a[624]=a[624].replace('function furnSVG(t,w,d,c){','function furnSVG(t,w,d,c,name){');
a[742]=a[742].replace('furnSVG(f.type,f.w,f.d,f.color)','furnSVG(f.type,f.w,f.d,f.color,f.name)');
a[656]=a[656].replace("case 'cabinet': case 'shoecab': return rc(x,y,w,d,c) + ln(x,y+d,x+w,y);",
`case 'cabinet': if(name==='家庭储物中心'){
      return rc(x,y,w,d,c)+rc(x+12,y+12,576,d-24,'#d5e3e5','rx="10"')+rc(x+612,y+12,566,d-24,'#d5e3e5','rx="10"')
        +ln(-290,y,-290,y+d)+ln(300,y,300,y+d)+ln(x,y+d,x+w,y+d);
    }
    if(name==='高低柜'){
      return rc(x,y,w,d,c)+rc(x+12,y+12,976,d-24,'#d5e3e5','rx="10"')+rc(x+2012,y+12,976,d-24,'#d5e3e5','rx="10"')
        +ln(-500,y,-500,y+d)+ln(500,y,500,y+d)+ln(x,y+d,x+w,y+d);
    }
    case 'shoecab': return rc(x,y,w,d,c) + ln(x,y+d,x+w,y);`);
a[741]=a[741].replace("font-size=\"${['pegunit','shoerack'].includes(f.type)?135:fs}\"","font-size=\"${['pegunit','shoerack'].includes(f.type)?135:f.name==='家庭储物中心'?66:fs}\"");
a[1844]=a[1844].replace("const cm = mat(c, {roughness:.55}), fz = d/2 - .02;", "const cm = mat(c, {roughness:.55}), fz = d/2 - .02;\n"+read('storage.js')+read('highlow.js'));
a[1023]+=`\${f.name==='高低柜'?'<div class="muted" style="margin:8px 0;line-height:1.65">'+tr('两侧高柜：下实木门 + 上玻璃门<br>中间矮柜：实木门 + 石材台面','Two tall towers: wood doors below, glass doors above<br>Low centre: wood doors + stone top')+'</div>':''}`;
a[1023]+=`\${f.name==='家庭储物中心'?'<div class="muted" style="margin:8px 0;line-height:1.65">'+tr('上层：酒水 · 备用餐具 · 囤货<br>中层：咖啡机 · 饮水机 · 茶具<br>下层：抽屉 · 零食 · 厨房小家电','Upper: wine · spare tableware · stock<br>Middle: coffee · water dispenser · tea set<br>Lower: drawers · snacks · small appliances')+'</div>':''}`;
// Finishes for the photo-matched 3D view
a[1645]=read('finishes.js')+'\n'+a[1645];
a[1646]="  bathStone:{sx:.47,sy:.47,base:'#e3dcd4',grout:'#b8aca2',rough:.34},"+a[1646].replace("1.8, sy:.36, base:'#9a6f4b', rough:.5","1.02, sy:1.02, base:'#503a2c', rough:.43");
a[1648]=a[1648].replace('#f2efe9','#e0d6cd').replace('#d9d2c4','#beb3a9').replace('#d3d8d4','#d7cdc3');
a[1656]+="if(kind==='walnut')cv.height=1024;";
a[1659]="  if(kind==='walnut')parquet(g,W);else "+a[1659];
set(1673,1675,"  } else if (kind==='marble'||kind==='bathStone'||kind==='tile800'){stoneVeins(g,W,kind==='bathStone');");
a[1683]+="if(kind==='walnut')t.rotation=Math.PI/4;";
a[2293]=a[2293].replace('floorMat(state.rooms[r.id].mat)',"floorMat(r.id==='bath' && state.rooms[r.id].mat==='antislip'?'bathStone':state.rooms[r.id].mat)");
a[1567]=a[1567].replace('#34312d','#483224').replace('#f4f1eb','#e6dace').replace('#5d6166','#564738');
a[1559]=a[1559].replace('far:60','far:195');
a[1560]=a[1560].replace('-0.0004','-0.00012');
a[278]=read('solar.html');
a[2291]+='\n  buildShade(top);';
set(2395,2400,read('solar.js'));
a[2647]=a[2647].replace('+e.target.value','Math.round(e.target.value*12)/12')+`
  solarDate.defaultValue=solarDate.value;
  for(const el of document.querySelectorAll('#solarPanel input'))el.oninput=()=>{if(sun)applyLight()};
`;
a[2401]=a[2401].replace('0xf2eee7','0xfff8f2');
a[1944]=a[1944].replace('roughness:.35','roughness:.26,metalness:.64');
a[1983]=a[1983].replace('mat(c, {roughness:.4})',"f.name==='岩板餐桌'&&c==='#dbd0bc'?floorMat('marble'):mat(c,{roughness:.4})");
a[1801]=a[1801].replace("i ? '#efe7da' : darker(c, .7)","'#a35f39'");
a[2267]="  if(['bed','sofa','armchair','table','coffeetable','chair','officechair','wardrobe','cabinet','nightstand','desk','dualdesk','bookshelf','vanity','bathtub','counter'].includes(f.type))contactShade(g,w,d);\n"+a[2267];
// Start linked 3D previews overhead. Keep normal editor startup unchanged.
a[1526]="const showroom = new URLSearchParams(location.search).get('view')==='3d';\n"+a[1526].replace('labels:true','labels:!showroom');
a[2453]=a[2453].replace('B = isoFrom(A)','B = showroom ? topWhole() : isoFrom(A)');
a[2424]=a[2424].replace('0, 19, 1e-4','0, Math.max(19,18.7*SH()/SW()), 1e-4');
a[2670]+="\nif(showroom){document.querySelector('[data-t=labels]').classList.remove('on');requestAnimationFrame(()=>setView('3d'));}";
let html=a.join('\n').replace(/<script type="importmap">[\s\S]*?<\/script>/,'')
.replace('huxing-design-v1','ljf-e165-left-south-v2').replaceAll('户型装修设计','中海丽金府 · E 户型').replace('三室两厅两卫 · 装修设计','中海丽金府 · E 户型').replace('3BR 2LR 2BA · Interior Design','Splendor Mansion · E')
.replace('原始户型 1:60','E 165 m²').replace(/（与原始?户?型?图同比例）| \(same scale as the original plan\)/g,'')
.replace('套内使用面积','模型地面合计').replace('Net floor area','Model floor area')
.replace('* 飘窗不计入使用面积；面积按墙体内净尺寸计算','南阳台与北侧窗边区域已并入相邻房间。墙厚、门窗和层高均为估算，承重未核实，仅供布局参考。')
.replace('* Bay windows are excluded; areas use net inner wall dimensions','South balconies merged into adjacent rooms. Dimensions estimated. Structural walls unverified.')
.replace(/<button [^>]*data-layer="bearing".*<\/button>/,'')
.replaceAll('拆改非承重墙（黑色为承重墙）','模拟隐藏内墙（承重未核实）').replaceAll('拆改非承重墙','模拟隐藏内墙').replace('点击灰色非承重墙标记拆除，再次点击恢复 · 黑色承重墙不可拆','仅模拟隐藏内墙，承重未核实，禁止据此施工')
.replace(/Demolish non-bearing walls( \(black = bearing\))?/g,'Hide partitions (structure unknown)')
.replace('x:-1850, y:-1750, w:15600, h:14100','x:-1500, y:-1250, w:15700, h:15500')
.replace('6000, OY = 5300','6350, OY = 6300').replace(', [[10270,800,10510,2600], 2.4], [[10270,4260,10510,5740], 2.4]','')
.replace('i === 0 ? 1.4 : i >= 6 ? .45 : .9','r[4]/1000')
.replace('wx(4200), 1.6, wz(8755)','wx(2100), 1.6, wz(6110)').replace('wx(7000), 1.5, wz(8755)','wx(7600), 1.42, wz(7080)').replace('入户门外','玄关')
.replace('pivot, a0:','pivot, L, a0:').replaceAll('(a)*.9, ez','(a)*d.L, ez').replace('Math.sin(a)*.9;','Math.sin(a)*d.L;')
.replace('5.5, 15.5, 10','5.3, 20.5, 11.5').replace('0, 19, 1e-4','0, 20, 1e-4')
.replace('clamp(P.p.y, 5, 30)','clamp(P.p.y*1.29, 5, 50)').replace('new THREE.Vector3(.3, .82, .49)','new THREE.Vector3(.23, .89, .5)')
.replace("const opt = {cut:2.8","const opt = {cut:1.2").replace('chip on" data-cut="2.8','chip" data-cut="2.8').replace('chip" data-cut="1.2','chip on" data-cut="1.2')
.replace('const label = Math.min(f.w,f.d) >= 380','const label = Math.min(f.w,f.d) >= 500 && f.type!=="rug"')
.replace("stone = mat('#dcd7cf', {roughness:.22})","stone = mat('#4c4745', {roughness:.22})")
.replace("stone = mat('#fafafa', {roughness:.18})","stone = mat(f.name==='镜柜台盆'?'#503626':'#fafafa', {roughness:.18})");
html=html.replace('ljf-e165-left-south-v2','ljf-e165-living-v11')
 .replace('const [x,y] = r.at, halo', "const [x,y] = r.id==='master'?[10000,9780]:r.at, halo")
 .replace('wx(r.at[0]), opt.cut + .15, wz(r.at[1])',"wx(r.id==='master'?10000:r.at[0]), opt.cut + .15, wz(r.id==='master'?9780:r.at[1])")
 .replace('墙厚、门窗和层高均为估算','换衣间已计入主卧面积，柜体尺寸为估算值。墙厚、门窗和层高均为估算');
{
  const oldLoad = "const s = JSON.parse(localStorage.getItem(STORE));";
  html=html.replace(oldLoad,`let s = JSON.parse(localStorage.getItem(STORE));
    if (!s) {
      s = JSON.parse(localStorage.getItem('ljf-e165-study-v10'));
      if(!s){
      s = JSON.parse(localStorage.getItem('ljf-e165-backcab-v9'));
      if(!s){
      s = JSON.parse(localStorage.getItem('ljf-e165-closet-v8'));
      if(!s){
      s = JSON.parse(localStorage.getItem('ljf-e165-tv-v7'));
      if(!s){
      s = JSON.parse(localStorage.getItem('ljf-e165-photo-v6'));
      if(!s){
      s = JSON.parse(localStorage.getItem('ljf-e165-north-v5'));
      if(!s){
      s = JSON.parse(localStorage.getItem('ljf-e165-kitchen-v4'));
      if (Array.isArray(s?.furniture)) {
        const northRoom = f => (f.cx>=6300 && f.cx<9200 && f.cy<3640 && (f.cy<3050 || f.cx>=6600)) ||
          (f.cx>=9400 && f.cx<12500 && f.cy<3600);
        s.furniture = s.furniture.filter(f=>!northRoom(f)).concat(defaultFurniture().filter(northRoom));
      }
      }
      if(Array.isArray(s?.furniture)){
        const sink=s.furniture.find(f=>f.name==='洗衣池'&&f.type==='vanity');
        if(sink){sink.type='washbasin';sink.color='#bfa689'}
        s.furniture.splice(sink?s.furniture.indexOf(sink)+1:s.furniture.length,0,...defaultFurniture().filter(f=>['pegunit','shoerack'].includes(f.type)));
      }
      }
      if(Array.isArray(s?.furniture)&&!s.furniture.some(f=>f.name==='100寸电视')){
        const i=s.furniture.findIndex(f=>f.name==='石材背景墙');
        s.furniture.splice(i<0?s.furniture.length:i+1,0,defaultFurniture().find(f=>f.name==='100寸电视'));
      }
      }
      for(const f of s?.furniture||[]){
        if(['bed:11420:10000','rug:11050:10000','nightstand:12260:8820','nightstand:12260:11180'].includes([f.type,f.cx,f.cy].join(':')))f.cy+=550;
        if(f.type==='plant'&&f.cx===12100&&f.cy===11950)f.cx=11450;
      }
      }
      if(Array.isArray(s?.furniture)&&!s.furniture.some(f=>f.type==='backcab')){
        const i=s.furniture.findIndex(f=>f.type==='sofa'&&f.cx===4060&&f.cy===9950);
        if(i>=0)s.furniture[i].cx=4200;
        s.furniture.splice(i<0?s.furniture.length:i+1,0,defaultFurniture().find(f=>f.type==='backcab'));
      }
      }
      if(Array.isArray(s?.furniture)){
        const defs=defaultFurniture();
        const replaceNames=['岩板餐桌','餐椅','双人工作台','双人升降桌','书房矮柜','整墙书柜','绿植','阅读灯'];
        const inTarget=f=>(f.name==='岩板餐桌'||(f.name==='餐椅'&&f.cy>=5500&&f.cy<=7600)||((f.name==='双人工作台'||f.name==='双人升降桌')&&f.cx>7000)||f.name==='书房矮柜'||f.name==='整墙书柜'||(f.name==='绿植'&&f.cy<1500)||(f.name==='阅读灯'&&f.cy<1500));
        s.furniture=s.furniture.filter(f=>!inTarget(f)).concat(defs.filter(inTarget));
      }
      }
      if(Array.isArray(s?.furniture)){
        const defs=defaultFurniture();
        const inLiving=f=>f.name==='米色沙发'||f.name==='高低书柜'||f.name==='标准储物柜'||f.name==='高低柜'||f.name==='黄铜茶几';
        s.furniture=s.furniture.filter(f=>!inLiving(f)).concat(defs.filter(inLiving));
      }
    }
    for(const f of s?.furniture||[])if(f.type==='backcab'&&f.name==='沙发背柜')f.name='高低书柜';`);
}
html=html.replace("'餐边柜':'Sideboard'","'餐边柜':'Sideboard', '家庭储物中心':'Family Storage Center', '高低柜':'High-Low Cabinet', '双人升降桌':'Dual Standing Desk'")
 .replace("for(const f of s?.furniture||[])if(f.type==='backcab'&&f.name==='沙发背柜')f.name='高低书柜';","for(const f of s?.furniture||[])if(f.type==='backcab'&&f.name==='沙发背柜')f.name='高低书柜';for(const f of s?.furniture||[])if(f.type==='dualdesk'&&f.name==='双人工作台')f.name='双人升降桌';for(const f of s?.furniture||[])if(f.type==='cabinet'&&f.name==='餐边柜'&&f.cx===8580&&f.cy===6580)f.name='家庭储物中心';for(const f of s?.furniture||[])if(f.type==='cabinet'&&f.name==='标准储物柜'&&f.cx===3500&&f.cy===9950)f.name='高低柜';");
// Only migrate untouched coordinates from the previous default layout.
html=html.replace(" if (s && Array.isArray(s.furniture)) return fixState(s);",`
    if(s && Array.isArray(s.furniture)){
      const at=(type,x,y,w,d,rot)=>s.furniture.find(f=>f.type===type&&f.cx===x&&f.cy===y&&f.w===w&&f.d===d&&f.rot===rot);
      const shower=at('shower',11080,6220,1050,1080,0);
      if(shower&&at('bathtub',12070,6610,1680,780,90))Object.assign(shower,{cx:11117.5,w:1125});
      if(at('dualdesk',8850,1680,2960,700,90)){
        for(const [oldY,newY] of [[1060,940],[2460,2420]]){
          const chair=at('officechair',8090,oldY,620,620,270);
          if(chair)chair.cy=newY;
        }
      }
      return fixState(s);
    }`);
const mod=html.split('<script type="module">')[1].split('</script>')[0];
const bundle=require('esbuild').buildSync({stdin:{contents:mod,resolveDir:process.cwd()},nodePaths:[process.env.NODE_PATH],minify:true,bundle:true,write:false,format:'iife'}).outputFiles[0].text;
html=html.replace(mod,()=>bundle).replace('<html',()=> '<!--\n'+read('fork/LICENSE')+'\nThree.js\n'+read(process.env.NODE_PATH+'/three/LICENSE')+'\n-->\n<html');
html=html.replace('    <div class="grp only2d" id="tools">','    <a class="btn" style="background:#795438;color:white;text-decoration:none" target="_blank" rel="noopener" data-en="Render" href="warm.html">效果图</a>\n    <div class="grp only2d" id="tools">');
fs.writeFileSync('../outputs/index.html',html.replace('href="warm.html"','href="../warm.html"'));
fs.writeFileSync('../index.html',html);






