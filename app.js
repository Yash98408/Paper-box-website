const $=id=>document.getElementById(id),money=n=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})
const data=[
['190 × 112 × 140',2000,7.35,8.75],['190 × 112 × 140',4000,6.75,8],['297 × 185 × 238',2000,27.75,31.75],
['20 × 11 × 7¼','1 kg W/B',35],['16 × 14¾ × 6½','500 mm',39.75],['27½ × 13¾ × 7','3 L',51.5],['27½ × 11¾ × 6½','2 L',44.5],['28 × 9¼ × 7¼','1 L',38],['22½ × 10⅝ × 6½','1.5 L',35],['18½ × 7¼ × 10','10 kg set',28],['14 × 9½ × 6','6 kg',23],['14¾ × 7¼ × 10¼','5 × 2 L · two sides',26],['22 × 7¾ × 10¼','5 × 3 L · two sides',33.5],['13¼ × 9 × 5¾','1 L tin · two sides',20.5]]
const title=i=>data[i][0]+(i<3?' mm · White auto-lock':' in · '+data[i][1]),ply=i=>i<2?'3-ply':'5-ply'
let filter=0
function render(){
let rows='',q=$('search').value.toLowerCase().replace(/[×x\s]/g,'')
data.forEach(([dims,n,p,l],i)=>{
if(filter&&filter!==(l?1:2))return
if(!(title(i)+ply(i)+' '+n).toLowerCase().replace(/[×x\s]/g,'').includes(q))return
rows+='<div class="row"><b>'+dims+(l?' mm':' in')+'<small>'+(l?'White auto-lock · '+n+' pcs':'Carton · '+n)+'</small></b><span>'+ply(i)+'</span><span>'+money(p)+'</span><span>'+(l?money(l):'—')+'</span><button onclick="estimate('+i+')">Estimate</button></div>'
})
$('list').innerHTML=rows?'<div class="row head"><span>Outside dimensions</span><span>Board</span><span>Base rate</span><span>Laminated</span><span></span></div>'+rows:'<p>No matches. Try a different size or category.</p>'
}
$('filters').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{filter=i;$('filters').querySelector('.on').classList.remove('on');b.classList.add('on');render()})
$('search').oninput=render;render()
const size=$('size'),qty=$('qty'),setup=$('setup'),finish=$('finish'),quote=$('quote')
data.forEach((d,i)=>{if(i!==1)size.add(new Option(title(i),i))})
function estimate(i){size.value=i===1?0:i;resetBox();if(i===1)qty.value=4000;calculate();quote.showModal()}
function resetBox(){let i=+size.value;qty.value=i<3?2000:1000;setup.checked=false;finish.selectedIndex=0;$('finishLabel').hidden=i>=3;$('fee').textContent=i<3?'Add punch & plate (₹5,500)':'Add screen charge (₹1,100)';calculate()}
let message
function calculate(){
let i=+size.value,n=+qty.value;if(!i&&n===4000)i=1
let d=data[i],rate=d[2+finish.selectedIndex],fee=setup.checked?(i<3?5500:1100):0
let valid=qty.checkValidity(),listed=i>=3||n===d[1],sum=money(n*rate+fee)
$('total').innerHTML=!valid?'Enter a whole number from 1 to 9,999,999.':listed?n+' × '+money(rate)+(fee?' + '+money(fee):'')+'<strong>'+sum+'</strong>Estimated total':'Request a custom rate for this quantity. Listed quantities: '+(i===0?'2,000 or 4,000':'2,000')+'.'
message=['Hello Leela Paper Box, please confirm a quote for',title(i),ply(i),i<3?finish.value:'Carton','Quantity: '+n,fee?'Setup: '+money(fee):'Setup excluded',listed?'Estimated total: '+sum:'Custom rate requested'].join('\n')
$('wa').hidden=!valid;$('wa').style.display=valid?'inline-flex':'none';$('download').disabled=!valid;$('wa').href='https://wa.me/919833195444?text='+encodeURIComponent(message)
}
size.onchange=resetBox;qty.oninput=setup.onchange=finish.onchange=calculate
$('download').onclick=()=>{let a=document.createElement('a');a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(message);a.download='Leela-enquiry.txt';a.click()}
let nav=document.querySelector('nav');$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{nav.classList.remove('open');$('menu').setAttribute('aria-expanded',false)}
let sections=[...document.querySelectorAll('section')],obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');obs.unobserve(e.target)}}))
sections.forEach(s=>obs.observe(s))
onscroll=()=>{let id=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.45).pop()?.id||'home';if(innerHeight+scrollY>=document.body.scrollHeight-2)id='faq';nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id))}

