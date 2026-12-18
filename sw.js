// Guarda la app en el dispositivo para que funcione sin conexión.
// Varias apps Mochi comparten dirección (draparla987.github.io): cada una solo toca sus cachés (mochigeo-…).
const CACHE='mochigeo-9a9bf590e3', FONTS='mochigeo-fonts';
const CORE=["./", "index.html", "manifest.webmanifest", "fonts/LICENCIAS.txt", "fonts/andika-latin-704929.woff2", "fonts/andika-latin-c30478.woff2", "fonts/andika-latin-ext-752b9e.woff2", "fonts/andika-latin-ext-edfd9d.woff2", "fonts/baloo2-latin-983902.woff2", "fonts/baloo2-latin-ext-b5a7e4.woff2", "img/av-abeja.png", "img/av-arcoiris.png", "img/av-ballena.png", "img/av-brujula.png", "img/av-buho.png", "img/av-caballo.png", "img/av-cactus.png", "img/av-cebra.png", "img/av-cocodrilo.png", "img/av-conejo.png", "img/av-delfin.png", "img/av-dinosaurio.png", "img/av-elefante.png", "img/av-erizo.png", "img/av-faro.png", "img/av-gato.png", "img/av-globo.png", "img/av-gorila.png", "img/av-gota.png", "img/av-iceberg.png", "img/av-isla.png", "img/av-jirafa.png", "img/av-koala.png", "img/av-leon.png", "img/av-lince.png", "img/av-loro.png", "img/av-mariposa.png", "img/av-mariquita.png", "img/av-mono.png", "img/av-montana.png", "img/av-nube.png", "img/av-oso.png", "img/av-panda.png", "img/av-perro.png", "img/av-pinguino.png", "img/av-pulpo.png", "img/av-rana.png", "img/av-sol.png", "img/av-tiburon.png", "img/av-tigre.png", "img/av-tortuga.png", "img/av-unicornio.png", "img/av-volcan.png", "img/av-zorro.png", "img/b-ad.svg", "img/b-al.svg", "img/b-ar.svg", "img/b-at.svg", "img/b-au.svg", "img/b-ba.svg", "img/b-be.svg", "img/b-bg.svg", "img/b-bo.svg", "img/b-br.svg", "img/b-by.svg", "img/b-ca.svg", "img/b-ch.svg", "img/b-cl.svg", "img/b-cn.svg", "img/b-co.svg", "img/b-cu.svg", "img/b-cy.svg", "img/b-cz.svg", "img/b-de.svg", "img/b-dk.svg", "img/b-ec.svg", "img/b-ee.svg", "img/b-eg.svg", "img/b-es.svg", "img/b-et.svg", "img/b-fi.svg", "img/b-fr.svg", "img/b-gb.svg", "img/b-gh.svg", "img/b-gq.svg", "img/b-gr.svg", "img/b-hr.svg", "img/b-hu.svg", "img/b-id.svg", "img/b-ie.svg", "img/b-in.svg", "img/b-is.svg", "img/b-it.svg", "img/b-jm.svg", "img/b-jp.svg", "img/b-ke.svg", "img/b-kr.svg", "img/b-lb.svg", "img/b-li.svg", "img/b-lt.svg", "img/b-lu.svg", "img/b-lv.svg", "img/b-ma.svg", "img/b-mc.svg", "img/b-md.svg", "img/b-me.svg", "img/b-mk.svg", "img/b-mt.svg", "img/b-mx.svg", "img/b-ng.svg", "img/b-nl.svg", "img/b-no.svg", "img/b-np.svg", "img/b-nz.svg", "img/b-pe.svg", "img/b-ph.svg", "img/b-pl.svg", "img/b-pt.svg", "img/b-py.svg", "img/b-ro.svg", "img/b-rs.svg", "img/b-ru.svg", "img/b-sa.svg", "img/b-se.svg", "img/b-si.svg", "img/b-sk.svg", "img/b-sm.svg", "img/b-sn.svg", "img/b-td.svg", "img/b-th.svg", "img/b-tr.svg", "img/b-ua.svg", "img/b-us.svg", "img/b-uy.svg", "img/b-va.svg", "img/b-ve.svg", "img/b-vn.svg", "img/b-za.svg", "img/m-puzles.png", "img/mochi-happy.png", "img/mochi-read.png", "img/mochi-think.png", "img/mochi-wave.png", "img/o-castillayleon.webp", "img/o-doscapitales.webp", "img/o-finisterre.webp", "img/o-globo.webp", "img/o-islas.webp", "img/o-lenguas.webp", "img/o-mn-acueducto.webp", "img/o-mn-alhambra.webp", "img/o-mn-altamira.webp", "img/o-mn-artes.webp", "img/o-mn-covadonga.webp", "img/o-mn-giralda.webp", "img/o-mn-guggenheim.webp", "img/o-mn-marmenor.webp", "img/o-mn-merida.webp", "img/o-mn-mezquita.webp", "img/o-mn-molinos.webp", "img/o-mn-murallas.webp", "img/o-mn-olite.webp", "img/o-mn-palacio.webp", "img/o-mn-pilar.webp", "img/o-mn-sagrada.webp", "img/o-mn-santiago.webp", "img/o-mn-seu.webp", "img/o-mn-teide.webp", "img/o-mn-vieja.webp", "img/o-mn-yuso.webp", "img/o-pasaporte.webp", "img/o-pi-bardenas.webp", "img/o-pi-castells.webp", "img/o-pi-cocido.webp", "img/o-pi-ensaimada.webp", "img/o-pi-fabada.webp", "img/o-pi-fallas.webp", "img/o-pi-feria.webp", "img/o-pi-gazpacho.webp", "img/o-pi-jota.webp", "img/o-pi-lechazo.webp", "img/o-pi-manchego.webp", "img/o-pi-paparajotes.webp", "img/o-pi-papas.webp", "img/o-pi-pulpo.webp", "img/o-pi-sanfermines.webp", "img/o-pi-sobaos.webp", "img/o-pi-tamborrada.webp", "img/o-pi-torta.webp", "img/o-rioja.webp", "img/o-tresmares.webp", "img/pz-brujula.webp", "img/pz-estacion.webp", "img/pz-europa.webp", "img/pz-globo.webp", "img/pz-monumentos.webp", "img/pz-mundo.webp", "img/pz-relieve.webp", "img/pz-rio.webp", "img/relieve.webp", "snd/n-do.mp4", "snd/n-la.mp4", "snd/n-mi.mp4", "snd/n-re.mp4", "snd/n-sol.mp4", "snd/sfx-ko.mp4", "snd/sfx-ok.mp4", "snd/sfx-pop.mp4", "snd/sfx-star.mp4", "snd/sfx-tap.mp4", "snd/sfx-win.mp4", "voz/comun.mp4", "voz/geo-banderas-detective.mp4", "voz/geo-banderas-gemelas.mp4", "voz/geo-banderas-paises.mp4", "voz/geo-banderas-pasaporte.mp4", "voz/geo-banderas-pinta.mp4", "voz/geo-banderas-puerto.mp4", "voz/geo-banderas-ui.mp4", "voz/geo-espana-capitales.mp4", "voz/geo-espana-costas.mp4", "voz/geo-espana-monta.mp4", "voz/geo-espana-pasaporte.mp4", "voz/geo-espana-ui.mp4", "voz/geo-espana-viaje.mp4", "voz/geo-jugador.mp4", "voz/geo-mundo-capitales.mp4", "voz/geo-mundo-europa.mp4", "voz/geo-mundo-pasaporte.mp4", "voz/geo-mundo-tamano.mp4", "voz/geo-mundo-ui.mp4", "voz/geo-mundo-vuelta.mp4", "voz/geo-orden.mp4", "voz/geo-orientarse-globo.mp4", "voz/geo-orientarse-mundo.mp4", "voz/geo-orientarse-paisajes.mp4", "voz/geo-orientarse-pasaporte.mp4", "voz/geo-orientarse-plano.mp4", "voz/geo-orientarse-rumbo.mp4", "voz/geo-orientarse-ui.mp4", "voz/geo-portada.mp4", "voz/geo-puzles-sudoku.mp4", "voz/geo-puzles.mp4", "voz/geo-relieve-alto.mp4", "voz/geo-relieve-largo.mp4", "voz/geo-relieve-montes.mp4", "voz/geo-relieve-paisaje.mp4", "voz/geo-relieve-pasaporte.mp4", "voz/geo-relieve-rio.mp4", "voz/geo-relieve-ui.mp4", "img/icon-180.png", "img/icon-192.png", "img/icon-512.png", "img/icon-maskable-512.png", "vid/premio-banderas.jpg", "vid/premio-cohete.jpg", "vid/premio-espana.jpg", "vid/premio-fuego.jpg", "vid/premio-mundo.jpg", "vid/premio-orientarse.jpg", "vid/premio-puzles.jpg", "vid/premio-relieve.jpg"];
// al instalar se pide cada archivo al servidor (no a la caché del navegador, que podría dar uno de la versión anterior)
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mochigeo-')&&k!==CACHE&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Safari pide los audios por trozos (Range): se sirven desde la caché con respuesta 206.
// Los últimos archivos leídos se guardan en memoria para que cada trozo salga al momento.
const MEM=new Map();
const bytes=(req,r)=>{
  const k=new URL(req.url).pathname;
  if(!MEM.has(k)){MEM.set(k,r.arrayBuffer().catch(e=>{MEM.delete(k);throw e;}));if(MEM.size>16) MEM.delete(MEM.keys().next().value);}
  return MEM.get(k);
};
const ranged=(req,r)=>{
  const m=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||'');
  if(!m||r.status!==200) return r;
  return bytes(req,r).then(b=>{
    const n=b.byteLength, s=m[1]===''?Math.max(0,n-(+m[2]||0)):+m[1], e=(m[1]===''||m[2]==='')?n-1:Math.min(+m[2],n-1);
    if(s>=n) return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
    return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/mp4','Content-Range':'bytes '+s+'-'+e+'/'+n,'Content-Length':String(e-s+1),'Accept-Ranges':'bytes'}});
  });
};
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin===location.origin){
    if(url.pathname.endsWith('.mp4')&&url.pathname.includes('/vid/')) return;
    if(req.mode==='navigate'){
      // primero la red (para tener la última versión), pero si la wifi va mal se abre la guardada a los 3,5 s
      // solo la página de la app se sirve desde «index.html» guardado (no un archivo suelto que alguien abra en el navegador)
      const esApp=/\/(index\.html)?$/.test(url.pathname);
      // la página que llega de la red NO se guarda en la caché de esta versión: si fuera de una versión más nueva quedaría
      // mezclada con los dibujos y las voces de la anterior; cada versión trae su página al instalarse (CORE)
      const net=fetch(req);
      if(!esApp){e.respondWith(net.catch(()=>caches.match(req,{ignoreSearch:true,ignoreVary:true}).then(r=>r||Response.error())));return;}
      const cached=()=>caches.match('index.html',{ignoreSearch:true,ignoreVary:true});
      e.respondWith(Promise.race([net.catch(()=>null),new Promise(r=>setTimeout(r,3500,null))]).then(r=>r&&r.ok?r:cached().then(c=>c||r||net)));
      return;
    }
    e.respondWith(caches.match(req,{ignoreSearch:true,ignoreVary:true}).then(r=>r?ranged(req,r):fetch(req).then(res=>{if(res.status===200){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));}return res;})));
  } else if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open(FONTS).then(c=>c.match(req).then(r=>{const f=fetch(req).then(res=>{c.put(req,res.clone());return res;}).catch(()=>r);return r||f;})));
  }
});
