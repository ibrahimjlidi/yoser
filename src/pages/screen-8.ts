import type { PageContext } from './types'

export function renderScreen8(ctx: PageContext) {
  const { state, shell, speaker, save, goScreen, render } = ctx
  const { cigaretteFactoryIllustration, kanounIllustration, forestIllustration, openWindowIllustration } = ctx.assets
  const cards: Array<{id:string;image:string;label:string}>=[
    {id:'smoke',image:cigaretteFactoryIllustration,label:'دخان السجائر والمصانع'},
    {id:'kannon',image:kanounIllustration,label:'الكانون في غرفة مغلقة'},
    {id:'forest',image:forestIllustration,label:'هواء الغابة'},
    {id:'windows',image:openWindowIllustration,label:'فتح النوافذ'},
  ]
  shell(`<div class="question-banner"><span>مرحلة تنبّأ</span>${speaker('توقّع قبل التجربة: ما الذي يضر بجهازنا التنفسي؟ انقر على البطاقات التي تظن أنها مضرة؛ يمكنك اختيار أكثر من بطاقة.','a24')}</div>
  <section class="harm-grid">${cards.map(({id,image,label})=>`<button class="harm-card ${state.lesson2Predictions.includes(id)?'selected':''}" data-harm="${id}" type="button"><img class="harm-image" src="${image}" alt=""><strong>${label}</strong></button>`).join('')}</section>
  <button class="primary wide" id="confirmPrediction2" type="button" ${state.lesson2Predictions.length?'':'disabled'}>تأكيد التوقّع</button>`)
  document.querySelectorAll<HTMLButtonElement>('[data-harm]').forEach(btn=>btn.addEventListener('click',()=>{const id=btn.dataset.harm!;state.lesson2Predictions=state.lesson2Predictions.includes(id)?state.lesson2Predictions.filter(x=>x!==id):[...state.lesson2Predictions,id];save();render()}))
  document.querySelector('#confirmPrediction2')?.addEventListener('click',()=>{state.completed.screen8=true;save();goScreen(9)})
}
