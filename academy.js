const fa=document.documentElement.lang==='fa',t=(a,b)=>fa?b:a;
const list=[
 ['01',t('Technology roadmaps','نقشهٔ راه فناوری'),t('Strategy','استراتژی'),4,t('Compare technology options and turn a business objective into a roadmap.','گزینه‌های فناوری را مقایسه کنید و از هدف کسب‌وکار به نقشهٔ راه برسید.'),[t('Define your objective','تعریف هدف'),t('Compare alternatives','مقایسهٔ گزینه‌ها'),t('Map milestones','تعیین نقاط عطف')]],
 ['02',t('Designing a learning experience','طراحی تجربهٔ یادگیری'),t('Design','طراحی'),3,t('Plan an online lesson around the needs of a specific audience.','یک درس آنلاین بر اساس نیازهای مخاطب طراحی کنید.'),[t('Identify learners','شناخت فراگیر'),t('Storyboarding','طراحی سناریو'),t('Collect feedback','جمع‌آوری بازخورد')]],
 ['03',t('Innovation portfolios','سبد نوآوری'),t('Strategy','استراتژی'),6,t('Build a balanced project portfolio and review competing proposals.','سبدی متوازن از پروژه‌ها بسازید و پیشنهادها را ارزیابی کنید.'),[t('Project selection','انتخاب پروژه'),t('Evaluate risks','ارزیابی ریسک'),t('Portfolio review','بررسی سبد')]]
];
const root=document.querySelector('#sample'),basket=new Set();let filter='',mode='list';
const btn=(a,b)=>'<button data-do="'+a+'">'+b+'</button>';
function draw(){
 const header='<div class="dh"><strong dir="ltr">◒ INLEARN Academy</strong>'+btn('bag',t('Basket','سبد خرید')+' ('+basket.size+')')+'</div>';
 let html=header;
 if(mode==='list'){
 html+='<h3>'+t('Explore courses','انتخاب دوره')+'</h3><div class="filters">'+['',list[0][2],list[1][2]].map((s,i)=>'<button aria-pressed="'+(s===filter)+'" data-do="filter'+i+'">'+(s||t('All','همه'))+'</button>').join('')+'</div>';
 list.forEach(([id,title,category,h],i)=>{if(!filter||category===filter)html+='<div class="dh item"><div><small>'+category+' · '+h+t(' hours',' ساعت')+'</small><br><b>'+title+'</b></div>'+btn('open'+i,t('Details','جزئیات'))+'</div>'})
 }else if(mode==='bag'){
 html+='<h3>'+t('Your basket','سبد خرید شما')+'</h3>';
 let hours=0;for(let i of basket){hours+=list[i][3];html+='<div class="dh item">'+list[i][1]+btn('remove'+i,t('Remove','حذف'))+'</div>'}
 html+='<p>'+(basket.size?t('Total study time · ','مجموع زمان آموزش · ')+hours+t(' hours',' ساعت'):t('Your basket is empty.','سبد شما خالی است.'))+'</p>'+btn('list',t('Browse courses','مشاهدهٔ دوره‌ها'))
 }else{
 const [,title,cat,h,desc,steps]=list[mode];
 html+='<h3>'+title+'</h3><p>'+desc+'</p><ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol><div class="dh">'+btn('list',t('All courses','همهٔ دوره‌ها'))+(basket.has(mode)?btn('bag',t('View basket','نمایش سبد')):btn('add'+mode,t('Add to basket','افزودن به سبد')))+'</div>'
 }
 root.innerHTML=html;
}
root.onclick=e=>{let a=e.target.dataset.do;if(!a)return;let i=Number(a.slice(-1));if(a.startsWith('filter'))filter=['',list[0][2],list[1][2]][i];else if(a.startsWith('open'))mode=i;else if(a.startsWith('add')){basket.add(i);mode='bag'}else if(a.startsWith('remove'))basket.delete(i);else mode=a;draw();root.focus({preventScroll:true})};draw();
