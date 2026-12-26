import type { PageContext } from './types'

export function renderScreen14(ctx: PageContext) {
  const { state, shell, save } = ctx
  const { inhaleIllustration, expandedChestIllustration, airEntryIllustration } = ctx.assets
  const activityDone = state.completed.screen12Activity6 === true

  shell(`<section class="assessment"><section class="assessment-extra">
    <h2>النشاط السابع: أرتّب مراحل دخول الهواء</h2><p>رتّب مراحل دخول الهواء النقي إلى الجسم من 1 إلى 3.</p>
    <div class="air-route">
      <div class="air-route-step"><img class="air-route-image" src="${inhaleIllustration}" alt="الهواء يدخل من الأنف"><strong>يدخل الهواء النقي من الأنف</strong><select data-air-step="nose" aria-label="ترتيب دخول الهواء من الأنف"><option value="">؟</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></div>
      <div class="air-route-step"><img class="air-route-image" src="${airEntryIllustration}" alt="الهواء يمر عبر القصبة الهوائية"><strong>يمرّ الهواء عبر القصبة الهوائية</strong><select data-air-step="trachea" aria-label="ترتيب مرور الهواء عبر القصبة الهوائية"><option value="">؟</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></div>
      <div class="air-route-step"><img class="air-route-image" src="${expandedChestIllustration}" alt="الهواء يصل إلى الرئتين ويتسع الصدر"><strong>يصل الهواء إلى الرئتين فيتّسع الصدر</strong><select data-air-step="lungs" aria-label="ترتيب وصول الهواء إلى الرئتين"><option value="">؟</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></div>
    </div>
    <button class="primary wide" type="button" data-check-activity7 ${activityDone?'disabled':''}>تحقّق من الإجابة</button>
    <p class="review-feedback ${activityDone?'success':''}" data-activity7-feedback role="status" aria-live="polite" ${activityDone?'':'hidden'}>${activityDone?'أحسنت! أتممت النشاط السابع.':''}</p>
  </section></section>`)

  document.querySelectorAll<HTMLSelectElement>('[data-air-step]').forEach(input=>{
    const key=`air-${input.dataset.airStep}`
    input.value=state.activity12Answers[key]||''
    input.disabled=activityDone
    input.addEventListener('change',()=>{state.activity12Answers[key]=input.value;save()})
  })
  document.querySelector('[data-check-activity7]')?.addEventListener('click',()=>{
    const correct=document.querySelector<HTMLSelectElement>('[data-air-step="nose"]')?.value==='1'
      &&document.querySelector<HTMLSelectElement>('[data-air-step="trachea"]')?.value==='2'
      &&document.querySelector<HTMLSelectElement>('[data-air-step="lungs"]')?.value==='3'
    const feedback=document.querySelector<HTMLElement>('[data-activity7-feedback]')!
    feedback.hidden=false
    if(!correct){feedback.textContent='رتّب المراحل من الأنف إلى القصبة الهوائية ثم الرئتين.';feedback.classList.remove('success');return}
    state.completed.screen12Activity6=true
    state.completed.screen14=true
    save()
    document.querySelectorAll<HTMLSelectElement>('[data-air-step]').forEach(input=>{input.disabled=true})
    document.querySelector<HTMLButtonElement>('[data-check-activity7]')!.disabled=true
    feedback.textContent='أحسنت! أتممت النشاط السابع.'
    feedback.classList.add('success')
    const next=document.querySelector<HTMLButtonElement>('.nav-btn.next')
    if(next)next.disabled=false
  })
}
