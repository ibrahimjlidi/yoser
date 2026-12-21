import type { PageContext } from './types'

export function renderScreen4(ctx: PageContext) {
  const { shell, speaker, icon, videoPlayer, playRecording } = ctx
  const { lungsIllustration } = ctx.assets
  shell(`<div class="question-banner"><span>مرحلة لاحِظ – الج2</span>${speaker('الآن لاحظ جيدًا حركة القفص الصدري والرئتين. اضغط على زر الشهيق، ثم على زر الزفير، وشاهد ماذا يحدث!','a10')}</div>
  ${videoPlayer('القفص الصدري والرئتان','breathing','الشهيق والزفير')}
  <div class="breath-actions"><button class="breath-btn inhale inline-flex items-center justify-center gap-2 transition-all duration-200" id="inhale" type="button">${icon('arrow-up',22,'text-sky-700')}شهيق</button><button class="breath-btn exhale inline-flex items-center justify-center gap-2 transition-all duration-200" id="exhale" type="button">${icon('arrow-down',22,'text-orange-700')}زفير</button></div>
  <div id="breathResult" class="feedback" aria-live="polite">اضغط على زرٍّ لمشاهدة الحركة</div>`)
  const stage=document.querySelector<HTMLElement>('.media-stage')!
  stage.insertAdjacentHTML('beforeend',`<div class="breathing-hint" id="breathingHint" aria-hidden="true"><b id="breathingHintArrow">↓</b><span id="breathingHintText">يدخل الهواء إلى الرئتين</span></div>
  <div class="breathing-motion" aria-hidden="true"><img src="${lungsIllustration}" alt=""><b id="breathingMotionArrow">↑</b></div>
  <svg class="breathing-airflow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <marker id="airInHead" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 9 4.5 0 9Z" fill="#258eae"/></marker>
      <marker id="airOutHead" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 9 4.5 0 9Z" fill="#dd8051"/></marker>
    </defs>
    <path class="airflow-in" d="M50 22 C50 31 50 39 50 48" marker-end="url(#airInHead)"/>
    <path class="airflow-in" d="M50 47 C44 53 39 59 34 66" marker-end="url(#airInHead)"/>
    <path class="airflow-in" d="M50 47 C56 53 61 59 66 66" marker-end="url(#airInHead)"/>
    <path class="airflow-out" d="M34 66 C39 59 44 53 50 47" marker-end="url(#airOutHead)"/>
    <path class="airflow-out" d="M66 66 C61 59 56 53 50 47" marker-end="url(#airOutHead)"/>
    <path class="airflow-out" d="M50 48 C50 39 50 31 50 22" marker-end="url(#airOutHead)"/>
  </svg>`)
  const result=document.querySelector<HTMLElement>('#breathResult')!
  const motionArrow=document.querySelector<HTMLElement>('#breathingMotionArrow')!
  const hintArrow=document.querySelector<HTMLElement>('#breathingHintArrow')!
  const hintText=document.querySelector<HTMLElement>('#breathingHintText')!
  document.querySelector('#inhale')?.addEventListener('click',()=>{
    stage.classList.add('inhale-state')
    stage.classList.remove('exhale-state')
    motionArrow.textContent='↑'
    hintArrow.textContent='↓'
    hintText.textContent='يدخل الهواء إلى الرئتين'
    result.textContent='يَدْخُلُ الهَوَاءُ النَّقِيُّ عَبْرَ الأَنْفِ وَالفَمِ إِلَى الرِّئَتَيْنِ، فَيَتَّسِعُ القَفَصُ الصَّدْرِيُّ وَيَرْتَفِعُ.'
    playRecording('a12')
  })
  document.querySelector('#exhale')?.addEventListener('click',()=>{
    stage.classList.add('exhale-state')
    stage.classList.remove('inhale-state')
    motionArrow.textContent='↓'
    hintArrow.textContent='↑'
    hintText.textContent='يخرج الهواء من الرئتين'
    result.textContent='يَخْرُجُ الهَوَاءُ مِنَ الرِّئَتَيْنِ، فَيَنْخَفِضُ القَفَصُ الصَّدْرِيُّ وَيَعُودُ إِلَى وَضْعِهِ الطَّبِيعِيِّ.'
    playRecording('a13')
  })
}
