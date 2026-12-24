  // 主卧与换衣间之间：西端 450mm 深端景茶水/展示柜（面朝西）+ 东侧 1200mm 衣柜（移门朝北）。
  const height=Math.min(top,2.8), oak=woodM('#4d382a'), sidePanel=woodM('#bdb5ab');
  const panel=(x,z,w,d,h,y=0,m=oak)=>archUp.add(box(w,h,d,m,wx(x),y,wz(z)));
  const frame=mat('#251f1b',{metalness:.45,roughness:.32});
  const drawerFront=woodM('#4e3829'), stoneTop=mat('#a8a096',{roughness:.24,metalness:.05});
  const backlit=glowMat('#dfb17b','#c68a4d',.55);
  // 东侧衣柜（x: 11300..12500，宽 1200mm，深 550mm）
  panel(11900,8795,1.2,.55,.075,0,frame);
  panel(11900,9058,1.2,.024,height-.075,.075,sidePanel);
  for(const x of [11312,11900,12488])panel(x,8810,.024,.47,height-.075,.075);
  for(const y of [.075,.43,2.12,2.75])if(y+.024<=height)panel(11900,8810,1.2,.47,.024,y);
  for(const [x,z] of [[11605,8534],[12195,8558]]){
    panel(x,z,.6,.022,height-.075,.075,frame);
    panel(x,z-11,.574,.006,height-.111,.093,mat('#4a423c',{metalness:.68,roughness:.16}));
    panel(x-255,z-19,.016,.31,.01,.83,oak);
    if(height>1.96)archUp.add(rod([wx(x-270),1.96,wz(8810)],[wx(x+270),1.96,wz(8810)],.014,blackMetal()));
    for(let j=0;j<4;j++)panel(x-190+125*j,8810,.064,.39,Math.min(height,1.77)-.58,.58,fabric(['#705849','#e3d7c9','#978771'][j%3]));
  }
  // 西端端景茶水/展示柜（x: 10850..11300，深 450mm，面朝西宽 550mm）
  panel(11075,9058,.45,.024,height,0,sidePanel);
  panel(10864,9068,.028,.028,height,0,frame);
  panel(11075,8532,.45,.024,height,0,sidePanel);
  panel(11288,8795,.024,.55,height,0,frame);
  panel(11075,8795,.42,.50,.06,0,frame);
  // 下层 3 个深棕皮质/木纹抽屉（0.06..0.90m）
  panel(11075,8795,.42,.50,.84,.06,oak);
  for(const [y0,hh] of [[.075,.39],[.48,.20],[.695,.19]]){
    if(y0<height)panel(10862,8795,.022,.49,Math.min(hh,height-y0),y0,drawerFront);
  }
  // 灰白奢石台面（0.90..0.94m）
  if(height>.9)panel(11068,8795,.44,.52,.04,.9,stoneTop);
  // 中上层暖光奢石背板 + 细黑金属框架与两层开放搁板（0.94..2.75m）
  if(height>.94){
    const hUp=Math.min(height,2.75)-.94;
    panel(11268,8795,.018,.49,hUp,.94,backlit);
    for(const z of [8550,9040])panel(11062,z,.024,.024,hUp,.94,frame);
    for(const y of [1.74,2.22,2.73])if(y+.022<=height){
      panel(11070,8795,.42,.50,.022,y,frame);
    }
    // 台面茶盘与茶具示意
    if(height>1.05){
      panel(11030,8795,.22,.34,.016,.94,frame);
      archUp.add(cyl(.045,.048,.075,mat('#6d6864',{metalness:.5,roughness:.3}),wx(11020),1.0,wz(8860),16));
      archUp.add(cyl(.032,.028,.055,mat('#ebe6de',{roughness:.2}),wx(11020),1.0,wz(8730),16));
    }
    // 一层搁板相框与烛台示意
    if(height>1.98){
      panel(11070,8730,.025,.19,.21,1.762,mat('#69635d',{roughness:.5}));
      archUp.add(cyl(.012,.038,.14,frame,wx(11070),1.762,wz(8910),12));
    }
    // 二层搁板 4 个茶叶罐
    if(height>2.4){
      for(let i=0;i<4;i++)archUp.add(cyl(.04,.04,.13,mat(i%2?'#36302c':'#24201e',{roughness:.38,metalness:.3}),wx(11060),2.242,wz(8625+i*112),16));
    }
    // 右侧（北侧）小触控开关蓝光点
    if(height>1.25)archUp.add(box(.012,.012,.012,glowMat('#a9d8ff','#5caeff',1.6),wx(10848),1.22,wz(8532)));
  }
  panel(11390,7674,1.1,.024,height,0,frame);
  panel(11470,7691,.91,.012,height-.04,.02,mirror());
  panel(11962,8090,.02,.86,height,0,frame);
  if(top>1.5){
    const glass=new Reflector(new THREE.PlaneGeometry(.837,height-.042),{color:0x77716e,textureWidth:512,textureHeight:1024,clipBias:.004});
    glass.rotation.y=-Math.PI/2;glass.position.set(wx(11949),height/2,wz(8090));archUp.add(glass);
  }
  for(const z of [7676,8090,8504])panel(11937,z,.022,.024,height,0,frame);
  panel(12480,8090,.04,.86,height);
  for(const z of [7680,8500])panel(12225,z,.55,.034,height);
  for(const y of [.08,.35,1.99,2.29])if(y+.03<height)panel(12225,8090,.55,.80,.03,y);
  if(height>1.9)archUp.add(rod([wx(12200),1.86,wz(7680)],[wx(12200),1.86,wz(8500)],.014,blackMetal()));
  ['#d2c0ac','#746355','#e4ddce','#434549','#b49677','#65706a'].forEach((color,i)=>{
    const z=7800+i*110;
    panel(12200,z,.41,.063,Math.min(height,1.69)-.55,.55,fabric(color));
    if(height>1.9)for(const side of [-1,1])archUp.add(rod([wx(12200),1.86,wz(z)],[wx(12200+side*190),1.68,wz(z)],.009,oak));
  });
  colliders.push([wx(10850),wz(8520),wx(12500),wz(9070)],[wx(11950),wz(7660),wx(12500),wz(8520)]);
