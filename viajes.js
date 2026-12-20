
// Reutilizar el flujo GA4 anterior solo en el dominio público.
const measurementId='__GA4_MEASUREMENT_ID__'
const production=measurementId.startsWith('G-')&&location.protocol==='https:'&&['laislataxi.com','www.laislataxi.com'].includes(location.hostname)
function initAnalytics(){
  if(!production)return
  try{
    window.dataLayer=window.dataLayer||[]
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments)}
    window.gtag('js',new Date())
    window.gtag('config',measurementId,{send_page_view:true})
    const tag=document.createElement('script')
    tag.async=true
    tag.src='https://www.googletagmanager.com/gtag/js?id='+measurementId
    document.head.append(tag)
  }catch{/* El cotizador debe funcionar incluso si se bloquea Analytics. */}
}
initAnalytics()

const q=s=>document.querySelector(s),f=q('form'),e=f.elements
const day=new Date(),today=new Date(day-day.getTimezoneOffset()*60000).toISOString().slice(0,10);e.ida.min=e.vuelta.min=today
e.ida.oninput=()=>{e.vuelta.min=e.ida.value&&e.ida.value>today?e.ida.value:today;if(e.vuelta.value&&e.vuelta.value<e.vuelta.min)e.vuelta.value=''}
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
}
let prevType=e.tipo.selectedIndex,savedDest='',savedTour=''
function switchService(){
const n=e.tipo.selectedIndex
if(prevType!==n){
if(prevType<2)savedDest=e.destino.value
else if(prevType===3)savedTour=e.destino.value
e.destino.value=n<2?savedDest:n===3?savedTour:''
prevType=n
}
sync()
}
e.tipo.onchange=switchService;sync()
function trackWhatsApp(origen,servicio){
try{
window.dataLayer=Array.isArray(window.dataLayer)?window.dataLayer:[]
window.dataLayer.push({event:'whatsapp_click',servicio:servicio||'general',origen})
if(!production||typeof window.gtag!=='function')return
const formulario=origen==='formulario'
if(formulario)window.dataLayer.push({event:'form_submission',event_category:'Cotización',servicio,origen})
// Un solo evento explícito de GA4 por acción, como en la versión anterior.
window.gtag('event',formulario?'generate_lead':'conversion',{
  send_to:measurementId,servicio,origen,
  event_category:formulario?'Cotización':'WhatsApp',
  event_label:formulario?servicio:origen
})
}catch{}
}
const date=x=>x.split('-').reverse().join('/')
f.onsubmit=ev=>{ev.preventDefault();if(!f.checkValidity())return;const n=e.tipo.selectedIndex,orig=e.origen.value.trim(),dest=e.destino.value.trim(),nota=e.nota.value.trim()
trackWhatsApp('formulario',names[n])
const servicio=[
  'un traslado para las Fiestas',
  'un viaje de media o larga distancia',
  'un traslado '+e.sentido.value.toLowerCase()+' '+e.aero.value,
  'un tour privado por Buenos Aires'
][n]
const punto=texto=>texto.replace(/[,;:]+$/, '').replace(/([^.!?…])$/, '$1.')
const details=[
  '¡Hola, La Isla Taxi!\n',
  'Quisiera consultar el precio y la disponibilidad para '+servicio+'.\n',
  '*Origen:* '+punto(n===2&&e.sentido.value==='Desde'?e.aero.value:orig),
  n===2?'*Destino:* '+punto(e.sentido.value==='Desde'?orig:e.aero.value):
    dest?(n===3?'*Recorrido:* ':'*Destino:* ')+punto(dest):'',
  '*Fecha:* '+date(e.ida.value)+(e.hora.value?', a las '+e.hora.value:'')+'.',
  '*Pasajeros:* '+e.pax.value+'.',
  n!==3&&e.vuelta.value?'*Regreso:* '+date(e.vuelta.value)+'.':'',
  nota?'\n*Comentarios:* '+punto(nota):'',
  '\n¡Muchas gracias!'
].filter(Boolean)
window.open('https://wa.me/5491170818231?text='+encodeURIComponent(details.join('\n')),'_blank','noopener')}
const directLink=q('#direct')
if(directLink)directLink.addEventListener('click',ev=>{
  if(ev.defaultPrevented)return
  trackWhatsApp('consulta_directa',names[e.tipo.selectedIndex])
  // La medición automática de enlaces salientes puede leer el href.
  // Armamos el mensaje personalizado solo al abrir WhatsApp.
  const url=directMessageUrl(true)
  if(url!==directLink.href){
    ev.preventDefault()
    window.open(url,'_blank','noopener,noreferrer')
  }
})
const footerWa=q('footer a[href^="https://wa.me/"]')
if(footerWa)footerWa.addEventListener('click',()=>trackWhatsApp('footer','general'))


const film=q('.film'),stage=q('.panorama'),offers=[...document.querySelectorAll('.offer')]
film.append(film.firstElementChild.cloneNode())
let idx=-1,position=0,last=0,held=false,locked=false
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
 if(!held&&!locked&&!document.hidden&&last){position+=Math.min(100,now-last)/duration;paint()}
 last=now;requestAnimationFrame(frame)
}
move(0);requestAnimationFrame(frame)



let startX,startY
stage.ontouchstart=ev=>{held=true;startX=ev.touches[0].clientX;startY=ev.touches[0].clientY}
stage.ontouchend=ev=>{held=false;const dx=ev.changedTouches[0].clientX-startX;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(ev.changedTouches[0].clientY-startY))move(idx+(dx<0?1:-1))}
stage.ontouchcancel=()=>held=false
stage.addEventListener('focusin',ev=>{if(ev.target.matches('[data-pick]:focus-visible'))held=true})
stage.addEventListener('focusout',()=>held=false)
q('header .btn').onclick=()=>{if(!entry&&!e.origen.value&&!e.destino.value&&!savedDest&&!savedTour&&!e.nota.value)choose(idx)}
const headings=['Coordiná tu viaje con nosotros','Cotizá tu viaje de larga distancia','Cotizá tu transfer al aeropuerto','Armá tu City Tour']
function directMessageUrl(includeDetails=false){
const i=e.tipo.selectedIndex
const service=i===2?'un transfer '+e.sentido.value.toLowerCase()+' '+e.aero.value:names[i]
const destination=includeDetails&&i!==2?e.destino.value.trim():''
const note=includeDetails&&i===0?e.nota.value.trim():''
return 'https://wa.me/5491170818231?text='+encodeURIComponent('Hola La Isla, quiero consultar por '+[service,destination,note].filter(Boolean).join(' · ')+'.')
}
function refresh(){
const i=e.tipo.selectedIndex
q('.book h2').textContent=i===2?'Transfer '+e.sentido.value.toLowerCase()+' '+e.aero.value:headings[i]
q('#direct').href=directMessageUrl()
}
function choose(i,x=''){
if(e.tipo.selectedIndex!==i){e.tipo.selectedIndex=i;e.tipo.onchange()}
if(x){
if(i===2){const [dir,airport]=x.split(' ');e.sentido.value=dir;e.aero.value=airport}
else if(i===0){e.nota.value=x}
else{const val=x==='Otro destino'?'':x;e.destino.value=val;if(i<2)savedDest=val;else if(i===3)savedTour=val}
}
refresh()
}
const offerTitles=offers.map(o=>o.querySelector('h2').innerHTML)
function resetTitles(){offers.forEach((o,i)=>{o.querySelector('h2').innerHTML=offerTitles[i]})}
const syncType=e.tipo.onchange
e.tipo.onchange=()=>{syncType();refresh();resetTitles();move(e.tipo.selectedIndex)}
const onFormEdit=ev=>{if(ev.target===e.sentido||ev.target===e.aero||ev.target===e.destino)resetTitles();refresh()}
f.oninput=onFormEdit;f.onchange=onFormEdit
document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{choose(+b.dataset.pick);q('#cotizar').scrollIntoView()})
const campaigns=new Map([['fiestas',[0]],['costa',[1]],['provincias',[1]],['mar-del-plata',[1,'Mar del Plata']],['rosario',[1,'Rosario']],['cordoba',[1,'Córdoba Capital']],['ezeiza',[2,'Hacia Ezeiza']],['aeroparque',[2,'Hacia Aeroparque']],['desde-ezeiza',[2,'Desde Ezeiza']],['desde-aeroparque',[2,'Desde Aeroparque']],['tours',[3]]])
const entry=campaigns.get(new URLSearchParams(location.search).get('servicio'))
if(entry){locked=true;move(entry[0]);choose(...entry);offers[entry[0]].querySelector('h2').textContent=entry[0]===2?q('.book h2').textContent:entry[1]?'Traslados privados a '+entry[1]:['Viajes para Navidad y Año Nuevo','Viajes a la Costa y otras provincias','','City Tours en Buenos Aires'][entry[0]]}
refresh()
f.querySelector('button[type=submit]').disabled = false
f.hidden = false
