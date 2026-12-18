
const q=s=>document.querySelector(s),f=q('form'),e=f.elements
const day=new Date();e.ida.min=e.vuelta.min=new Date(day-day.getTimezoneOffset()*60000).toISOString().slice(0,10)
e.ida.oninput=()=>{e.vuelta.min=e.ida.value||e.ida.min;if(e.vuelta.value&&e.vuelta.value<e.vuelta.min)e.vuelta.value=''}
const names=['Fiestas','Media y larga distancia','Ezeiza y Aeroparque','City Tours']
function sync(){
const n=e.tipo.selectedIndex
q('#airport').hidden=n!==2
q('#dest').hidden=n===2
e.destino.required=n<2
q('#where').textContent=n===3?'Barrios de interés (opcional)':'Destino'
e.destino.placeholder=['Localidad o dirección','Ej. Rosario, Santa Fe','','Ej. La Boca y San Telmo'][n]
q('#when').textContent=n===2?'Hora de recogida':'Hora de salida'
q('#from').textContent=n===2?'Dirección en la ciudad':'Origen'
q('#return').hidden=n===3
e.vuelta.disabled=n===3
q('#note').placeholder=['Horario de regreso, paradas…','Equipaje, paradas…','Número de vuelo y equipaje…','Duración y lugares a visitar…'][n]
q('#direct').href='https://wa.me/5491170818231?text='+encodeURIComponent('Hola La Isla, quiero consultar por '+names[n]+'.')
}
e.tipo.onchange=()=>{e.destino.value='';sync()};sync()
const date=x=>x.split('-').reverse().join('/')
f.onsubmit=ev=>{ev.preventDefault();const n=e.tipo.selectedIndex,orig=e.origen.value.trim(),dest=e.destino.value.trim(),nota=e.nota.value.trim()
const details=['Hola La Isla, quiero consultar precio y disponibilidad para '+names[n]+'.',n===2?e.sentido.value+' '+e.aero.value+' · Dirección: '+orig:'Origen: '+orig,n!==2&&dest?(n===3?'Recorrido: ':'Destino: ')+dest:'','Fecha: '+date(e.ida.value),e.hora.value?'Hora: '+e.hora.value:'','Pasajeros: '+e.pax.value,n!==3&&e.vuelta.value?'Regreso: '+date(e.vuelta.value):'',nota?'Comentarios: '+nota:''].filter(Boolean)
window.open('https://wa.me/5491170818231?text='+encodeURIComponent(details.join('\n')),'_blank','noopener')}


const film=q('.film'),stage=q('.panorama'),offers=[...document.querySelectorAll('.offer')]
film.append(film.firstElementChild.cloneNode())
let idx=-1,position=0,last=0,held=false
const duration=4000
function paint(){
  position=(position+4)%4
  const n=Math.floor(position),phase=position-n
  // Keep each scene readable during a slow pan, then glide into the next.
  const t=Math.max(0,Math.min(1,(phase-.78)/.22))
  const offset=n+.055*phase+.945*t*t*(3-2*t)
  film.style.transform='translate3d('+(-offset*100)+'%,0,0)'
  const active=Math.round(offset)%4
  if(idx!==active){
    idx=active
    offers.forEach((o,i)=>{o.hidden=i!==idx})

  }

}
function move(n){position=n;last=0;paint()}
function frame(now){
 if(!held&&!document.hidden&&last){position+=Math.min(100,now-last)/duration;paint()}
 last=now;requestAnimationFrame(frame)
}
move(0);requestAnimationFrame(frame)



let startX,startY
stage.ontouchstart=ev=>{held=true;startX=ev.touches[0].clientX;startY=ev.touches[0].clientY}
stage.ontouchend=ev=>{held=false;const dx=ev.changedTouches[0].clientX-startX;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(ev.changedTouches[0].clientY-startY))move(idx+(dx<0?1:-1))}
stage.ontouchcancel=()=>held=false
stage.onfocusin=ev=>{if(ev.target.matches('[data-pick]:focus-visible'))held=true}
stage.onfocusout=()=>held=false
q('header .btn').onclick=()=>{if(!entry&&!e.origen.value&&!e.destino.value&&!e.nota.value)choose(idx)}
const headings=['Coordiná tu viaje para las Fiestas','Cotizá tu viaje de larga distancia','Cotizá tu transfer al aeropuerto','Armá tu City Tour']
function refresh(){
const i=e.tipo.selectedIndex
q('.book h2').textContent=i===2?'Transfer '+e.sentido.value.toLowerCase()+' '+e.aero.value:headings[i]
q('#direct').href='https://wa.me/5491170818231?text='+encodeURIComponent('Hola La Isla, quiero consultar por '+(i===2?('un transfer '+e.sentido.value.toLowerCase()+' '+e.aero.value):names[i]+(e.destino.value.trim()?' · '+e.destino.value.trim():''))+(i===0&&e.nota.value.trim()?' · '+e.nota.value.trim():'')+'.')
}
function choose(i,x=''){
if(e.tipo.selectedIndex!==i){e.tipo.selectedIndex=i;e.tipo.onchange()}
if(x){
if(i===2){const [dir,airport]=x.split(' ');e.sentido.value=dir;e.aero.value=airport}
else if(i===0){e.nota.value=x}
else e.destino.value=x==='Otro destino'?'':x
}
refresh()
}
const syncType=e.tipo.onchange
e.tipo.onchange=()=>{e.nota.value='';syncType();refresh()}
f.oninput=refresh;f.onchange=refresh
document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{choose(+b.dataset.pick);q('#cotizar').scrollIntoView()})
const campaigns=new Map([['fiestas',[0]],['costa',[1]],['provincias',[1]],['mar-del-plata',[1,'Mar del Plata']],['rosario',[1,'Rosario']],['cordoba',[1,'Córdoba Capital']],['ezeiza',[2,'Hacia Ezeiza']],['aeroparque',[2,'Hacia Aeroparque']],['desde-ezeiza',[2,'Desde Ezeiza']],['desde-aeroparque',[2,'Desde Aeroparque']],['tours',[3]]])
const entry=campaigns.get(new URLSearchParams(location.search).get('servicio'))
if(entry){move(entry[0]);choose(...entry);offers[entry[0]].querySelector('h2').textContent=entry[0]===2?q('.book h2').textContent:entry[1]?'Traslados privados a '+entry[1]:['Viajes para Navidad y Año Nuevo','Viajes a la Costa y otras provincias','','City Tours en Buenos Aires'][entry[0]]}
refresh()
