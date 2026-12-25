    case 'dualdesk': {
      const oak=woodM(c), metal=blackMetal(), steel=mat('#d8dadc',{metalness:.78,roughness:.26}), warm=glowMat('#fff8df','#ffdfaa',1.4);
      const topY=.92;                                   // 桌面顶面（半站立高度，示意升降行程）
      // 桌面与横梁
      g.add(rbox(w,.04,d,oak,0,topY-.04,0,.008),box(w-.14,.06,.06,metal,0,topY-.10,0));
      // 三组双节电动升降立柱 + 地脚
      for(const x of [0,w/2-.09,-w/2+.09]){
        g.add(rbox(.11,.03,.64,metal,x,0,0,.01),box(.088,.61,.088,metal,x,.03,0),
          box(.062,.28,.062,steel,x,.60,0),box(.104,.024,.104,metal,x,.61,0),
          box(.16,.016,.16,metal,x,topY-.056,0));
      }
      // 手控器（桌沿右下，带高度显示）
      const px=w/2-.52;
      g.add(rbox(.16,.03,.05,mat('#2b2c2e',{roughness:.35}),px,topY-.082,d/2-.028,.008),
        box(.052,.016,.002,glowMat('#9fd8ff','#5fb8ff',1.3),px-.035,topY-.072,d/2-.001),
        box(.012,.012,.002,'#8a8d90',px+.02,topY-.07,d/2-.001),
        box(.012,.012,.002,'#8a8d90',px+.04,topY-.07,d/2-.001),
        box(.012,.012,.002,'#c9a36a',px+.06,topY-.07,d/2-.001));
      // 桌下走线槽
      g.add(box(w*.5,.06,.12,mat('#2a2b2d',{roughness:.6}),0,topY-.17,bz+.20));
      for(const x of [-w/4,w/4]){
        // 桌垫 / 键盘 / 鼠标 / 水杯
        g.add(box(.86,.004,.36,'#363938',x,topY,.15),box(.43,.017,.135,'#171c20',x,topY+.004,.15),
          blob(.035,.021,.055,'#181818',x+.31,topY+.021,.15));
        for(let i=0;i<5;i++)for(let j=0;j<15;j++)g.add(box(.023,.004,.02,'#656464',x+(j-7)*.027,topY+.021,.15+(i-2)*.025));
        g.add(cyl(.038,.034,.095,ceramic(),x-.38,topY,.27,20),cyl(.034,.034,.004,mat('#6b4a2f',{roughness:.3}),x-.38,topY+.075,.27,20));
        // 显示器（气动升降臂悬挂）
        const my=topY+.36,mz=-.12;
        g.add(rbox(.686,.398,.028,metal,x,my-.199,mz,.009),box(.666,.376,.003,screenMat(x<0?'#284854':'#263448'),x,my-.188,mz+.0155));
        // 桌沿夹具 + 立柱
        g.add(box(.08,.10,.055,metal,x,topY-.095,bz+.028),rbox(.05,.035,.085,metal,x,topY-.13,bz+.028,.006),
          cyl(.024,.028,.17,metal,x,topY,bz+.06,20));
        // 下臂（含气弹簧，向桌中缝摆出）+ 肘关节 + 上臂 + VESA 背板
        const s=-Math.sign(x),A=[x,topY+.15,bz+.06],B=[x+s*.40,topY+.34,bz+.10],C=[x+s*.04,my+.10,bz+.19];
        g.add(rod(A,B,.020,metal),
          rod([A[0]+s*.03,A[1]-.012,A[2]-.022],[A[0]+s*.278,A[1]+.098,A[2]-.022],.008,steel),
          rod([A[0]+s*.03,A[1]-.012,A[2]-.022],[A[0]+s*.17,A[1]+.046,A[2]-.022],.014,metal),
          rod([B[0]-.032,B[1],B[2]],[B[0]+.032,B[1],B[2]],.027,metal),
          rod(B,C,.019,metal),
          rod([C[0]-.028,C[1],C[2]],[C[0]+.028,C[1],C[2]],.023,metal),
          box(.13,.13,.016,metal,x,my-.065,mz-.036),box(.06,.06,.05,metal,x,my+.03,mz-.04));
      }
      const board=mat('#27282b',{roughness:.7});
      g.add(box(w*.4,.78,.032,board,-w*.265,1.41,bz+.024),box(w*.4,.012,.025,glowMat('#a19bff','#5947ff',1.5),-w*.265,2.19,bz+.024));
      for(let k=0;k<3;k++)g.add(box(.24,.028,.12,metal,-w*.39+k*.31,1.56+.18*(k%2),bz+.095),
        box(.15,.17,.052,['#977655','#48595a','#b6a485'][k],-w*.39+k*.31,1.588+.18*(k%2),bz+.08));
      for(const y of [1.59,2.04]){
        g.add(box(w*.53,.035,.23,oak,w*.21,y,bz+.12),box(w*.51,.012,.018,warm,w*.21,y-.012,bz+.212));
        for(let i=0;i<9;i++)g.add(box(.042,.16+.09*R(),.14,['#845339','#26262b','#e8d8bc','#59625b'][i%4],w*(y<2?.02:.23)+i*.046,y+.035,bz+.09));
        vase(g,w*(y<2?.37:.065),y+.035,bz+.12,.059,.125,'#c69362',R,false);
      }
      break;
    }
    case 'bookshelf': {
      const wood=woodM(c), back=woodM(darker(c,.62)), plinth=mat('#382e27',{roughness:.7});
      const H=f.name==='整墙书柜'?2.7:2.1, bays=Math.max(2,Math.round(w/.57)), span=w/bays;
      const palette=['#463830','#d5bea1','#465b5b','#ad5938','#eddfc7','#32353e','#98845d'];
      g.add(box(w,.08,d-.05,plinth,0,0,-.025),box(w,H-.08,.018,back,0,.08,bz+.009));
      g.add(box(w,.026,d,wood,0,H-.026,0),box(w,.024,d,wood,0,.08,0));
      for(let i=0;i<=bays;i++){
        const x=-w/2+i*span+(i===0?.011:i===bays?-.011:0);
        g.add(box(.022,H-.08,d,wood,x,.08,0));
      }
      const rows=f.name==='整墙书柜'?6:5, step=(H-.13)/rows;
      for(let j=1;j<rows;j++)g.add(box(w-.022,.024,d-.018,wood,0,.104+j*step,.009));
      for(let i=0;i<bays;i++)for(let j=0;j<rows;j++){
        const x=-w/2+(i+.5)*span, y=.104+j*step+(j===0?0:.024);
        if((i+j)%5===2){
          vase(g,x,y,0,.058,.18,'#dfd4be',R,false);
        }else{
          let offset=0;
          const end=(i+j)%2?1:-1;
          for(let k=0;k<10;k++){
            const bw=.024+R()*.024,bh=.18+R()*.1;
            if(offset+bw>span-.065)break;
            const bx=x+end*(span/2-.03-offset-bw/2);
            g.add(box(bw,bh,.19,palette[(k+i*3+j)%7],bx,y,d/2-.13));
            offset+=bw+.003;
          }
        }
      }
      break;
    }
