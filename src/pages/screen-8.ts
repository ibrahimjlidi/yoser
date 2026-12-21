import type { IconName, PageContext } from './types'

export function renderScreen8(ctx: PageContext) {
  const { state, shell, speaker, icon, save, goScreen, render } = ctx
  const cards: Array<{id:string;glyph:IconName;label:string}>=[
    {id:'smoke',glyph:'cigarette',label:'دخان السجائر والمصانع'},
    {id:'kannon',glyph:'flame',label:'الكانون في غرفة مغلقة'},
    {id:'forest',glyph:'tree',label:'هواء الغابة'},
    {id:'windows',glyph:'window',label:'فتح النوافذ'},
  ]
  shell(`<div class="question-banner"><span>مرحلة تنبّأ</span>${speaker('توقّع قبل التجربة: ما الذي يضر بجهازنا التنفسي؟ انقر على البطاقات التي تظن أنها مضرة؛ يمكنك اختيار أكثر من بطاقة.','a24')}</div>
  <section class="harm-grid">${cards.map(({id,glyph,label})=>`<button class="harm-card ${state.lesson2Predictions.includes(id)?'selected':''}" data-harm="${id}" type="button"><span class="harm-icon">${icon(glyph,42)}</span><strong>${label}</strong></button>`).join('')}</section>
  <button class="primary wide" id="confirmPrediction2" type="button" ${state.lesson2Predictions.length?'':'disabled'}>تأكيد التوقّع</button>`)
  document.querySelectorAll<HTMLButtonElement>('[data-harm]').forEach(btn=>btn.addEventListener('click',()=>{const id=btn.dataset.harm!;state.lesson2Predictions=state.lesson2Predictions.includes(id)?state.lesson2Predictions.filter(x=>x!==id):[...state.lesson2Predictions,id];save();render()}))
  document.querySelector('#confirmPrediction2')?.addEventListener('click',()=>{state.completed.screen8=true;save();goScreen(9)})
}
