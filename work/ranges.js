// Cabinet fronts in local coordinates, +y faces the user. Dimensions in mm.
const rangeNotes=new Map();
function renderRanges(){
  const layer=$('#gRanges');
  rangeNotes.clear(); layer.innerHTML='';
  if(!ui.layers.ranges||!ui.layers.furn)return;
  const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
  function world(f){
    const a=f.rot*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    return ([x,y])=>[f.cx+c*x-s*y,f.cy+s*x+c*y];
  }
  // Separating axes for convex sweep outlines and rotated furniture
  function overlaps(p,q){
    for(const poly of [p,q])for(let i=0;i<poly.length;i++){
      const [x,y]=poly[i],[u,v]=poly[(i+1)%poly.length],a=v-y,b=x-u;
      const dot=([X,Y])=>a*X+b*Y, P=p.map(dot), Q=q.map(dot),eps=Math.hypot(a,b)*.01;
      if(Math.max(...P)<=Math.min(...Q)+eps||Math.max(...Q)<=Math.min(...P)+eps)return false;
    }
    return true;
  }
  const obstacles=[];
  function add(f,p){obstacles.push({f,p,b:bbox(p)})}
  for(const f of state.furniture)if(!['rug','tv','stove','ksink','acwall','waterheater'].includes(f.type))
    add(f,rect(-f.w/2,-f.d/2,f.w/2,f.d/2).map(world(f)));
  for(const r of snapRects())add({name:tr('墙或窗','Wall/window')},rect(...r));
  add({name:tr('换衣间衣柜','Closet')},rect(10850,8520,12500,9070));
  add({name:tr('镜面柜','Mirror cabinet')},rect(11950,7660,12500,8520));
  function hit(f,p){
    const [l,t,r,b]=bbox(p);
    return obstacles.find(o=>o.f!==f&&o.b[0]<r&&o.b[1]<b&&o.b[2]>l&&o.b[3]>t&&overlaps(p,o.p))?.f;
  }
  const colors={swing:'#126fa1',draw:'#7443a3',slide:'#087c67',tight:'#b66800',block:'#c82d29'};
  let svg='',blocked=0,tight=0;
  for(const f of state.furniture){
    let {w,d,rot,type}=f;
    const notes=[],config=[],N=step=>Math.max(1,Math.round(w/step));
    const swing=(n,side=0)=>config.push({n,side}),draw=(n,depth=Math.round(d*.8),offset=0,width=w)=>config.push({n,depth,offset,width});
    switch(type){
      case 'wardrobe':swing(N(500));break;
      case 'shoecab':swing(N(450));break;
      case 'cabinet':
        if(f.name==='家庭储物中心'){
          // 下层左 600 三层抽屉（平面按一层计），右侧两组对开门；上层玻璃门投影相同
          draw(1,352,-590,600);
          config.push({n:2,side:0,offset:-295,width:590},{n:2,side:0,offset:295,width:590});
        }else if(f.name==='高低柜'){swing(6);}else if(f.name==='石材背景墙')draw(3);else{swing(N(500));draw(N(500))}break;
      case 'pantry':case 'coldcol':swing(1,f.cy===5335||f.cy===3290?-1:1);break;
      case 'counter':
        if(f.name==='转角地柜'){
          if(w>=d){rot-=90;[w,d]=[d,w];swing(1,1)}
          else{rot-=180;swing(1,-1)}
        }
        else {swing(N(600));draw(N(600))}
        break;
      case 'washbasin':swing(3);break;
      case 'pegunit':swing(2);break;
      case 'walloven':case 'ovencol':case 'dishwasher':draw(1,500);break;
      case 'nightstand':draw(1);break;
      case 'vanity':draw(f.name!=='干区台盆'&&w>=1100?2:1);break;
      case 'tvstand':draw(Math.max(2,N(600)));break;
      case 'desk':draw(1,Math.round(d*.7),w/2-320,400);break;
      case 'fridge':swing(w>=800?2:1);break;
      case 'washer':case 'dryer':swing(1,1);w=Math.min(w,450);break;
      case 'backcab':case 'bookshelf':case 'shoerack':case 'dualdesk':
        rangeNotes.set(f.id,tr('开放格，无门扇外摆。','Open shelves, no swing.'));
        svg+='<g transform="translate('+f.cx+' '+f.cy+') rotate('+rot+')"><path d="M'+(-w/2)+' '+d/2+'h'+w+'" stroke="#625441" stroke-width="40" stroke-dasharray="38 38"/></g>';continue;
      default:continue;
    }
    const map=world({...f,rot}),front=d/2;
    let paths='',bad=false,small=false;
    for(const {n,side,depth,offset=0,width=w} of config){
      const len=width/n,kind=depth?'draw':'swing',reach=depth||len;
      let gap=400,contact='';
      for(let i=0;i<n;i++){
        const left=offset-width/2+i*len,sign=side||(i%2?-1:1),x=left+(sign<0?len:0);
        const poly=depth?rect(left,0,left+len,reach):[[x,0],...Array.from({length:25},(_,j)=>[x+sign*len*Math.cos(j*Math.PI/48),len*Math.sin(j*Math.PI/48)])];
        const project=p=>p.map(([a,b])=>map([a,b+front]));
        const other=hit(f,project(poly));
        let status=kind;
        if(other){bad=true;status='block';contact=nm(other.name)}
        else{
          // Remaining depth in front of the fully opened leaf or drawer.
          const probe=t=>hit(f,project(rect(left+1,0,left+len-1,reach+t)));
          if(probe(400)&&!probe(0)){
            let lo=0,hi=400;
            while(hi-lo>1){const mid=(hi+lo)>>1;if(probe(mid))hi=mid;else lo=mid}
            gap=Math.min(gap,lo);small=true;status='tight';
          }
        }
        const col=colors[status];
        paths+='<g data-status="'+status+'" stroke="'+col+'" fill="'+col+'" fill-opacity=".13" stroke-width="18">';
        if(depth)paths+='<rect x="'+left+'" y="0" width="'+len+'" height="'+reach+'" stroke-dasharray="57 28"/>';
        else paths+='<path d="M'+x+' 0h'+sign*len+'a'+len+' '+len+' 0 0 '+(sign>0?1:0)+' '+(-sign*len)+' '+len+'Z"/><path d="M'+x+' 0v'+len+'" stroke-width="31"/>';
        paths+='</g>';
      }
      const desc=depth?tr('拉出 / 下翻约 ','Pull / drop '):tr(n+' 扇平开，单扇约 ',n+' hinged, each ');
      notes.push(desc+Math.round(reach)+' mm'+(contact?tr(' · 可能碰到 ',' · May hit ')+contact:gap<400?tr(' · 前方余量约 ',' · Space left ')+gap+' mm':''));
    }
    if(bad)blocked++;else if(small)tight++;
    rangeNotes.set(f.id,notes.join('。'));
    svg+='<g data-range="'+String(f.id).replace(/[^a-z0-9_-]/gi,'')+'" transform="translate('+f.cx+' '+f.cy+') rotate('+rot+') translate(0 '+front+')">'+paths+'</g>';
  }
  const legend=[tr('平开 90°','Swing 90°'),tr('抽屉 / 下翻','Pull / drop'),tr('推拉 · 不外摆','Sliding'),tr('余量不足 40 cm','Under 40 cm')+' · '+tight,tr('可能碰撞','Possible clash')+' · '+blocked];
  svg+='<path d="M11380 8590h1020m-920 -70l-100 70 100 70m820 -140l100 70 -100 70M11985 7740v700m-60 -610l60 -90 60 90m-120 520l60 90 60 -90" fill="none" stroke="#087c67" stroke-width="28"/>';
  {
    const cab=state.furniture.find(f=>f.name==='高低柜'||f.name==='标准储物柜');
    const sofa=state.furniture.find(f=>f.type==='sofa');
    if(cab&&sofa){
      const xCab=cab.cx+cab.d/2, xSofa=sofa.cx-sofa.d/2, yAnn=cab.cy, doorW=Math.round(cab.w/Math.max(1,Math.round(cab.w/500)));
      const gap=Math.round(xSofa-xCab), clear=Math.round(xSofa-(xCab+doorW));
      if(gap>0){
        svg+='<g pointer-events="none"><path d="M'+xCab+' '+yAnn+'H'+xSofa+'" stroke="#126fa1" stroke-width="20" stroke-dasharray="48 30"/>'+
          '<path d="M'+(xCab+doorW)+' '+(yAnn-120)+'v240" stroke="#126fa1" stroke-width="20"/>'+
          '<rect x="'+(xCab+gap/2-470)+'" y="'+(yAnn-240)+'" width="940" height="190" rx="28" fill="#fffdf9" fill-opacity=".92" stroke="#126fa1" stroke-width="14"/>'+
          '<text x="'+(xCab+gap/2)+'" y="'+(yAnn-110)+'" font-size="112" font-weight="600" text-anchor="middle" fill="#126fa1">过道 '+gap+' / 开门余量 '+clear+' mm</text></g>';
      }
    }
  }
  svg+='<g transform="translate(50 100)"><rect width="2670" height="2980" rx="130" fill="#fffdf9" stroke="#d6c4aa" stroke-width="18"/><text x="180" y="370" font-weight="700" font-size="245" fill="#43362c">'+tr('柜门范围 · 估算','Cabinet clearances')+'</text>';
  legend.push(tr('开放格 · 无柜门','Open shelves'));
  legend.forEach((v,i)=>{const y=740+i*310;svg+='<path d="M190 '+(y-70)+'h300" stroke="'+(Object.values(colors)[i]||'#625441')+'" stroke-width="50" '+(i===5?'stroke-dasharray="40 35"':'')+'/><text x="610" y="'+y+'" font-size="195" fill="#43362c">'+v+'</text>'});
  layer.innerHTML=svg+'<text x="180" y="2660" font-size="166" fill="#65584c">'+tr('选中柜体查看估算值','Select cabinet for details')+'</text><text x="180" y="2880" font-size="152" fill="#65584c">'+tr('单独开启 · 仅检查平面投影','One at a time · 2D only')+'</text></g>';
}

