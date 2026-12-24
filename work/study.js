    case 'dualdesk': {
      const oak=woodM(c), metal=blackMetal(), warm=glowMat('#fff8df','#ffdfaa',1.4);
      g.add(rbox(w,.035,d,oak,0,.715,0,.006),box(w-.12,.055,.04,metal,0,.65,bz+.06));
      for(const x of [0,w/2-.05,-w/2+.05]){
        for(const z of [bz+.06,d/2-.06])g.add(box(.04,.715,.04,metal,x,0,z));
        g.add(box(.04,.035,d-.08,metal,x,0,0));
      }
      for(const x of [-w/4,w/4]){
        g.add(box(.84,.004,.36,'#363938',x,.75,.14),box(.42,.017,.135,'#171c20',x,.754,.14),
          blob(.035,.021,.055,'#181818',x+.31,.77,.14),
          box(.24,.012,.18,metal,x,.75,bz+.16),box(.045,.26,.04,metal,x,.76,bz+.14),
          rbox(.686,.398,.032,metal,x,.91,bz+.16,.009),box(.666,.376,.003,screenMat(x<0?'#284854':'#263448'),x,.921,bz+.178));
        for(let i=0;i<5;i++)for(let j=0;j<15;j++)g.add(box(.023,.004,.02,'#656464',x+(j-7)*.027,.771,.14+(i-2)*.025));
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
