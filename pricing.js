(function(g){var points=[[48000,1.44],[80000,1.20],[100000,1.09],[150000,.94],[200000,.90],[216000,.89],[250000,.87],[300000,.84],[350000,.81],[400000,.79],[450000,.77],[500000,.75]];function base(tpv){
    // Interpolazione logaritmica: ogni variazione percentuale del TPV produce
    // un adeguamento continuo del tasso, senza scaglioni o salti.
    if(tpv<=points[0][0])return points[0][1];
    for(var i=1;i<points.length;i++){
      if(tpv<=points[i][0]){
        var lo=points[i-1],hi=points[i];
        return lo[1]+(hi[1]-lo[1])*Math.log(tpv/lo[0])/Math.log(hi[0]/lo[0]);
      }
    }
    return points[points.length-1][1];
  }
  function rate(tpv,corp,intl,level,cassa){var r=base(Math.min(tpv,500000))+.5*(corp+intl)/100;return Math.floor(Math.max(cassa?.79:0,r)*(1+level/100)*100+1e-12)/100}g.FlatPricing={rate,price:function(type,level){var prices=type==='premium'?{0:1990,5:2240,10:2490,15:2740,20:2745,25:2995}:{0:1500,5:1625,10:1745,15:1870,20:1870,25:1995};return prices[level];}}})(window);