const ageGate = document.getElementById('ageGate');
const ageOk = document.getElementById('ageOk');
if (localStorage.getItem('teamBomber18') === 'yes') ageGate.classList.add('hide');
ageOk?.addEventListener('click', () => { localStorage.setItem('teamBomber18','yes'); ageGate.classList.add('hide'); });

function tick(){
  const now = new Date();
  const target = new Date(); target.setHours(21,0,0,0);
  if(now > target) target.setDate(target.getDate()+1);
  const diff = target - now;
  const h = String(Math.floor(diff/36e5)).padStart(2,'0');
  const m = String(Math.floor(diff%36e5/6e4)).padStart(2,'0');
  const s = String(Math.floor(diff%6e4/1000)).padStart(2,'0');
  const el = document.getElementById('timer');
  if(el) el.innerHTML = `<b>${h}</b><i>:</i><b>${m}</b><i>:</i><b>${s}</b>`;
}
setInterval(tick,1000); tick();

const slides = document.getElementById('slides');
const dots = [...document.querySelectorAll('#dots span')];
function setDot(){ if(!slides) return; const i=Math.round(slides.scrollLeft / slides.clientWidth); dots.forEach((d,n)=>d.classList.toggle('on',n===i)); }
document.querySelector('.next')?.addEventListener('click',()=>slides.scrollBy({left:slides.clientWidth,behavior:'smooth'}));
document.querySelector('.prev')?.addEventListener('click',()=>slides.scrollBy({left:-slides.clientWidth,behavior:'smooth'}));
slides?.addEventListener('scroll',()=>requestAnimationFrame(setDot));
dots.forEach((d,i)=>d.addEventListener('click',()=>slides.scrollTo({left:i*slides.clientWidth,behavior:'smooth'})));
