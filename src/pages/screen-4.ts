import type { PageContext } from './types'

export function renderScreen4(ctx: PageContext) {
  const { shell, speaker, icon, videoPlayer, playRecording } = ctx
  const { lungsIllustration } = ctx.assets
  shell(`<div class="question-banner"><span>مرحلة لاحِظ – الج2</span>${speaker('الآن لاحظ جيدًا حركة القفص الصدري والرئتين. اضغط على زر الشهيق، ثم على زر الزفير، وشاهد ماذا يحدث!','a10')}</div>
  ${videoPlayer('القفص الصدري والرئتان','breathing','الشهيق والزفير')}
  <div class="breath-actions"><button class="breath-btn inhale inline-flex items-center justify-center gap-2 transition-all duration-200" id="inhale" type="button">${icon('arrow-up',22,'text-sky-700')}شهيق</button><button class="breath-btn exhale inline-flex items-center justify-center gap-2 transition-all duration-200" id="exhale" type="button">${icon('arrow-down',22,'text-orange-700')}زفير</button></div>
  <div id="breathResult" class="feedback" aria-live="polite">اضغط على زرٍّ لمشاهدة الحركة</div>`)
  const stage=document.querySelector<HTMLElement>('.media-stage')!
  stage.classList.add('with-breathing-companion')
  stage.insertAdjacentHTML('beforeend',`<aside class="breathing-companion"><strong>تنفّس عادي</strong><div class="breathing-companion-figure"><video src="/video/boy-breathing-closeup.mp4" autoplay loop muted playsinline preload="metadata" aria-label="فيديو لطفل يتنفس بشكل طبيعي"></video></div><div class="breathing-companion-caption"><small>شاهد حركة الصدر أثناء التنفس</small></div></aside>
  <div class="breathing-hint" id="breathingHint" aria-hidden="true"><b id="breathingHintArrow">↓</b><span id="breathingHintText">يدخل الهواء إلى الرئتين</span></div>
  <div class="breathing-motion" aria-hidden="true"><img src="${lungsIllustration}" alt=""><b id="breathingMotionArrow">↑</b></div>
  <svg class="breathing-airflow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <marker id="airInHead" markerWidth="5" markerHeight="5" refX="4.5" refY="2.5" orient="auto"><path d="M0 0 5 2.5 0 5Z" fill="#258eae"/></marker>
      <marker id="airOutHead" markerWidth="5" markerHeight="5" refX="4.5" refY="2.5" orient="auto"><path d="M0 0 5 2.5 0 5Z" fill="#dd8051"/></marker>
    </defs>
    <path class="airflow-in" d="M48 28 C48 34 49 38 50 42" marker-end="url(#airInHead)"/>
    <path class="airflow-in" d="M52 34 C52 37 51 40 50 42" marker-end="url(#airInHead)"/>
    <path class="airflow-in" d="M50 42 L50 47 L50 53" marker-mid="url(#airInHead)" marker-end="url(#airInHead)"/>
    <path class="airflow-in" d="M50 53 C45 57 40 62 35 68" marker-end="url(#airInHead)"/>
    <path class="airflow-in" d="M50 53 C55 57 60 62 65 68" marker-end="url(#airInHead)"/>
    <path class="airflow-out" d="M35 68 C40 62 45 57 50 53" marker-end="url(#airOutHead)"/>
    <path class="airflow-out" d="M65 68 C60 62 55 57 50 53" marker-end="url(#airOutHead)"/>
    <path class="airflow-out" d="M50 53 L50 47 L50 42" marker-mid="url(#airOutHead)" marker-end="url(#airOutHead)"/>
    <path class="airflow-out" d="M50 42 C49 38 48 34 48 28" marker-end="url(#airOutHead)"/>
    <path class="airflow-out" d="M50 42 C51 40 52 37 52 34" marker-end="url(#airOutHead)"/>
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
    hintText.textContent='يدخل الهواء من الأنف والفم'
    result.textContent='يَدْخُلُ الهَوَاءُ النَّقِيُّ عَبْرَ الأَنْفِ وَالفَمِ إِلَى الرِّئَتَيْنِ، فَيَتَّسِعُ القَفَصُ الصَّدْرِيُّ وَيَرْتَفِعُ.'
    playRecording('a12')
  })
  document.querySelector('#exhale')?.addEventListener('click',()=>{
    stage.classList.add('exhale-state')
    stage.classList.remove('inhale-state')
    motionArrow.textContent='↓'
    hintArrow.textContent='↑'
    hintText.textContent='يخرج الهواء من الرئتين إلى الأنف والفم'
    result.textContent='يَخْرُجُ الهَوَاءُ مِنَ الرِّئَتَيْنِ، فَيَنْخَفِضُ القَفَصُ الصَّدْرِيُّ وَيَعُودُ إِلَى وَضْعِهِ الطَّبِيعِيِّ.'
    playRecording('a13')
  })
}
