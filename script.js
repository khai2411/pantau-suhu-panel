//pantau-default v2
(function(){
  var $=function(i){return document.getElementById(i)},D=null;
  function set(id,t){$(id).textContent=t}
  function ago(ts){var s=Math.max(0,Math.round((Date.now()-ts)/1000));if(s<60)return s+' dtk lalu';if(s<3600)return Math.floor(s/60)+' mnt lalu';if(s<86400)return Math.floor(s/3600)+' jam lalu';return Math.floor(s/86400)+' hari lalu'}
  function clock(){try{set('clk',new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date()).replace(/\./g,':')+' WIB')}catch(e){}}
  function spark(r,lim){
    var el=$('spark'),v=r.map(function(x){return +x.suhu}).filter(function(x){return x===x});
    if(v.length<2){el.innerHTML='';set('rng','Belum cukup data');return}
    var mn=Math.min.apply(0,v.concat(lim))-3,mx=Math.max.apply(0,v.concat(lim))+3,W=300,H=90;
    var X=function(i){return i*W/(v.length-1)},Y=function(t){return H-(t-mn)/(mx-mn)*H};
    var p=v.map(function(t,i){return X(i).toFixed(1)+','+Y(t).toFixed(1)}).join(' ');
    el.innerHTML='<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4589C6" stop-opacity=".28"/><stop offset="1" stop-color="#4589C6" stop-opacity="0"/></linearGradient></defs>'
      +'<line class="lm" x1="0" x2="'+W+'" y1="'+Y(lim).toFixed(1)+'" y2="'+Y(lim).toFixed(1)+'"/>'
      +'<polygon class="ar" points="0,'+H+' '+p+' '+W+','+H+'"/><polyline class="ln" points="'+p+'"/>';
    set('rng',Math.min.apply(0,v)+' - '+Math.max.apply(0,v)+'\u00b0C ('+v.length+' data)');
  }
  function rows(r,lim){
    var b=$('rows');b.textContent='';var L=r.slice(-8).reverse();set('cnt',r.length+' data tersimpan');
    L.forEach(function(x){
      var t=x.suhu,hot=t!=null&&t>lim,tr=document.createElement('tr'),c=[x.jam||'-',x.tanggal||'-',t==null?'--':t+'\u00b0C',t==null?'Tidak terbaca':hot?'Panas':'Aman'];
      c.forEach(function(v,i){var td=document.createElement('td');td.textContent=v;if(i===3)td.className='s'+(hot?' hot':'');tr.appendChild(td)});
      b.appendChild(tr);
    });
  }
  function draw(){
    if(!D)return;var t=D.suhu,lim=D.batas||50,hot=t!=null&&t>lim,warm=t!=null&&!hot&&t>=lim-8;
    set('val',t==null?'--':t);$('val').parentNode.className='temp'+(hot?' hot':'');
    var f=$('fill');f.style.width=Math.max(0,Math.min(100,(t||0)))+'%';f.setAttribute('class','fill'+(hot?' hot':''));
    var s=$('state');s.textContent=t==null?'Tidak terbaca':hot?'Panas':warm?'Hampir panas':'Aman';s.className='pill'+(hot?' hot':warm?' warm':'');
    set('note',hot?'Suhu melewati batas '+lim+'\u00b0C':'Di bawah batas '+lim+'\u00b0C');
    set('lim',lim+'\u00b0C');set('src',D.sumber||'-');set('ago',D.ts?ago(D.ts):'-');
  }
  function load(){
    fetch('suhu.json?'+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){D=j;draw();spark(j.riwayat||[],j.batas||50);rows(j.riwayat||[],j.batas||50)}).catch(function(){set('state','Belum ada data');set('note','suhu.json belum tersedia di repo')});
  }
  clock();load();setInterval(load,15000);setInterval(function(){draw();clock()},1000);
})();
