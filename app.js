const $=s=>document.querySelector(s), menu=$('.menu'),dlg=$('dialog'),form=$('form'),fields=form.elements;
function toggle(open){$('.links').classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');
$('.links').onclick=()=>toggle(false);
function sync(){fields.area.disabled=$('#area').hidden=fields.mode.value==='Online tuition'}
fields.mode.onchange=sync;
function bind(){planner();document.querySelectorAll('.find').forEach(btn=>btn.onclick=()=>{
toggle(false);fields.mode.value=btn.dataset.mode;
if(document.body.dataset.course)fields.course.value=document.body.dataset.course;
sync();dlg.showModal();fields.course.focus()});}bind();
$('.close').onclick=()=>dlg.close();
form.onsubmit=e=>{
e.preventDefault();
const f=Object.fromEntries(new FormData(form));
const msg=['Assalam o Alaikum Kamal Tutors! Please share fees and availability for the following request.',f.course+' — '+f.mode,f.area&&'Area: '+f.area,'Subject or goal: '+f.goal,'Frequency: '+f.days,'Lesson length: '+f.length,f.time&&'Preferred time: '+f.time].filter(Boolean).join('\n');
window.open('https://wa.me/923496707648?text='+encodeURIComponent(msg),'_blank','noopener')};
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}}));
document.querySelectorAll('section,.card').forEach(el=>observer.observe(el));
function planner(){
 if(!$('#aim'))return;
 const tasks=[
 ['Pick a topic and try two questions without help.','Work through one example and correct your first attempt.','Make flashcards for difficult terms.','Practise a harder question.','Explain the topic aloud and redo one question.'],
 ['Attempt a timed section and record mistakes.','Revise the weakest chapter and repeat missed questions.','Write answers from memory and check key terms.','Attempt a second timed section.','Compare your scores and choose a revision priority.'],
 ['Record a short introduction and listen back.','Practise a conversation and repeat difficult phrases.','Describe a picture using new vocabulary.','Retell a story in the past tense.','Record again and compare clarity.'],
 ['Choose a small project and list the tools you need.','Build a first version and save a copy.','Try a new feature and check the result.','Rebuild one part without instructions.','Show your work and improve one detail.']];
 function refresh(){
 const d=+$('#days').value,m=+$('#minutes').value,t=tasks[$('#aim').selectedIndex];
 $('#routine').innerHTML='<h3>'+d*m+' minutes per week</h3>'+t.slice(0,d).map((s,i)=>'<p><b>Day '+(i+1)+'</b> · '+m+' min<br>'+s+'</p>').join('');
 }
 document.querySelectorAll('#planner select').forEach(el=>el.onchange=refresh);
 $('#print').onclick=()=>window.print();refresh()
}
function activePage(id){
 document.querySelectorAll('.links a').forEach(l=>{
 const target=l.getAttribute('href').replace('index.html','').replace('.html','').replace('#','')||'index';
 l.classList.toggle('active',target===id)
 })
}
activePage(location.hash.slice(1)||location.pathname.split('/').pop().replace('.html','')||'index');
window.addEventListener('hashchange',()=>activePage(location.hash.slice(1)||'index'));
