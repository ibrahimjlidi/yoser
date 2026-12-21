import type { PageContext } from './types'

export function renderScreen5(ctx: PageContext) {
  const { shell, speaker, icon, videoPlayer, playRecording } = ctx
  const { breathingLessonIllustration, runnerScene } = ctx.assets
  shell(`<div class="question-banner"><span>مرحلة لاحِظ – العدّاد</span>${speaker('اجلس بهدوء، واضغط على زر ابدأ العدّ، واحسب كم مرة يرتفع صدرك خلال دقيقة واحدة','a14')}</div>
  <section class="counter-layout"><div class="timer-card"><img class="counter-child" src="${breathingLessonIllustration}" alt="طفل يتابع حركة تنفسه"><div id="timer">60</div><p>ثانية متبقية</p><button class="primary inline-flex items-center justify-center gap-2" id="startTimer" type="button">${icon('play',18,'text-white')}ابدأ العدّ</button><button class="secondary inline-flex items-center justify-center gap-2" id="stopTimer" type="button">${icon('rotate',18)}إيقاف / إعادة</button></div>
  <div class="comparison-card"><img class="runner-mini" src="${runnerScene}" alt="طفل يركض"><h3>جدول المقارنة</h3><table><tbody><tr><th>الراحة</th><td>15–22 حركة / دقيقة</td></tr><tr><th>الجهد</th><td>أكثر من 30 حركة / دقيقة</td></tr></tbody></table>${speaker('نلاحظ أن عدد حركات التنفس أثناء الراحة يتراوح بين خمس عشرة واثنتين وعشرين حركة في الدقيقة، ويزداد بسرعة عند الركض والقيام بمجهود عضلي.','a16','قارن بين الراحة والجهد')}</div></section>
  ${videoPlayer('طفل يركض ومقارنة التنفس','runner','الركض يزيد عدد حركات التنفس')}`)
  let timer:number|undefined,seconds=60
  const el=document.querySelector<HTMLElement>('#timer')!
  document.querySelector('#startTimer')?.addEventListener('click',()=>{if(timer)clearInterval(timer);seconds=60;el.textContent='60';timer=window.setInterval(()=>{seconds--;el.textContent=String(seconds);if(seconds<=0&&timer){clearInterval(timer);timer=undefined;playRecording('a17')}},1000)})
  document.querySelector('#stopTimer')?.addEventListener('click',()=>{if(timer)clearInterval(timer);timer=undefined;seconds=60;el.textContent='60'})
}
