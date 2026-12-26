import type { PageContext } from './types'

export function renderScreen13(ctx: PageContext) {
  const { state, shell, save, retryFeedbackMarkup, setupDropActivity } = ctx
  const { exhaleIllustration, inhaleIllustration, openWindowIllustration, cigaretteFactoryIllustration, runnerScene, forestIllustration, kanounBedroomIllustration } = ctx.assets
  const activity5Done = state.completed.screen12Activity5Safe === true
  const activity6Done = state.completed.screen12Activity5 === true
  const words = ['الأنف', 'الشهيق', 'الزفير']
  const behaviorCards = [
    { id: 'ventilate', image: openWindowIllustration, alt: 'غرفة جيدة التهوية', text: 'تهوية الغرفة كل صباح', answer: 'safe' },
    { id: 'traffic', image: ctx.assets.cityCountryScene, alt: 'هواء المدينة الملوّث بدخان السيارات', text: 'اللعب قرب دخان السيارات', answer: 'harmful' },
    { id: 'exercise', image: runnerScene, alt: 'طفل يمارس الرياضة في الهواء الطلق', text: 'ممارسة الرياضة في الهواء الطلق', answer: 'safe' },
    { id: 'smoking', image: cigaretteFactoryIllustration, alt: 'أشخاص يدخنون', text: 'الجلوس قرب المدخنين', answer: 'harmful' },
    { id: 'trees', image: forestIllustration, alt: 'أطفال يغرسون الأشجار', text: 'غرس الأشجار والمحافظة عليها', answer: 'safe' },
    { id: 'kanoun', image: kanounBedroomIllustration, alt: 'طفل نائم قرب كانون مشتعل', text: 'النوم قرب كانون مشتعل', answer: 'harmful' },
  ]

  shell(`<section class="assessment">
    <section class="assessment-extra">
    <h2>النشاط الخامس: أختار السلوك السليم</h2><p>لاحظ الصورة، ثم اختر ✓ للسلوك السليم و✗ للسلوك الضار بالتنفّس.</p>
    <div class="healthy-choice-grid">${behaviorCards.map(({id,image,alt,text})=>`<article class="healthy-choice-card" data-behavior-card="${id}"><img src="${image}" alt="${alt}"><strong>${text}</strong><div class="behavior-markers"><button class="behavior-mark safe-mark" type="button" data-behavior-choice="safe" aria-label="سلوك سليم" aria-pressed="false">✓</button><button class="behavior-mark harmful-mark" type="button" data-behavior-choice="harmful" aria-label="سلوك ضار" aria-pressed="false">✗</button></div></article>`).join('')}</div>
    <button class="primary wide" type="button" data-check-behaviors ${activity5Done?'disabled':''}>تحقّق من إجابتي</button>
    <p class="review-feedback ${activity5Done?'success':''}" data-behavior-feedback role="status" aria-live="polite" ${activity5Done?'':'hidden'}>${activity5Done?'أحسنت! أتممت النشاط الخامس.':''}</p>
    </section><hr><section class="assessment-extra">
    <h2>النشاط السادس: ألاحظ حركة التنفّس وأكمل</h2>
    <div class="breathing-observe-grid">
      <article class="breathing-observe-card exhale"><strong>الزفير</strong><img src="${exhaleIllustration}" alt="طفل يخرج الهواء أثناء الزفير"><p>يخرج الهواء فينخفض الصدر.</p></article>
      <article class="breathing-observe-card inhale"><strong>الشهيق</strong><img src="${inhaleIllustration}" alt="طفل يستنشق الهواء أثناء الشهيق"><p>يدخل الهواء من الأنف فيتّسع الصدر.</p></article>
    </div>
    <h3>أكمل بالكلمة المناسبة: الأنف، الشهيق، الزفير.</h3>
    <div class="review-fill-questions" data-drop-target="screen12Activity5">
      <p>التنفّس من <span class="dropzone ${activity6Done?'filled':''}" data-answer="الأنف">${activity6Done?'الأنف':''}</span> أفضل لأنه ينقّي الهواء.</p>
      <p>عند <span class="dropzone ${activity6Done?'filled':''}" data-answer="الشهيق">${activity6Done?'الشهيق':''}</span> يدخل الهواء إلى الرئتين.</p>
      <div class="word-bank">${activity6Done?'':words.map(word=>`<button class="drag-word" draggable="true" data-word="${word}" type="button">${word}</button>`).join('')}</div>
    </div>
    ${retryFeedbackMarkup('screen12Activity5')}
    <p class="review-feedback ${activity6Done?'success':''}" data-activity5-feedback role="status" aria-live="polite" ${activity6Done?'':'hidden'}>${activity6Done?'أحسنت! أتممت النشاط السادس.':''}</p>
    </section>
  </section>`)

  behaviorCards.forEach(({id})=>{
    const card=document.querySelector<HTMLElement>(`[data-behavior-card="${id}"]`)!
    const savedChoice=state.activity12Answers[`behavior-${id}`]
    if(savedChoice){
      const selected=card.querySelector<HTMLButtonElement>(`[data-behavior-choice="${savedChoice}"]`)
      selected?.classList.add('selected')
      selected?.setAttribute('aria-pressed','true')
    }
    card.querySelectorAll<HTMLButtonElement>('[data-behavior-choice]').forEach(button=>{
      button.disabled=activity5Done
      button.addEventListener('click',()=>{
        card.querySelectorAll<HTMLButtonElement>('[data-behavior-choice]').forEach(option=>{
          option.classList.remove('selected')
          option.setAttribute('aria-pressed','false')
        })
        button.classList.add('selected')
        button.setAttribute('aria-pressed','true')
        state.activity12Answers[`behavior-${id}`]=button.dataset.behaviorChoice!
        save()
      })
    })
  })
  document.querySelector('[data-check-behaviors]')?.addEventListener('click',()=>{
    const correct=behaviorCards.every(({id,answer})=>state.activity12Answers[`behavior-${id}`]===answer)
    const feedback=document.querySelector<HTMLElement>('[data-behavior-feedback]')!
    feedback.hidden=false
    if(!correct){feedback.textContent='راجع اختياراتك لكل صورة ثم حاول مرة أخرى.';feedback.classList.remove('success');return}
    state.completed.screen12Activity5Safe=true
    save()
    document.querySelectorAll<HTMLButtonElement>('[data-behavior-choice]').forEach(button=>{button.disabled=true})
    document.querySelector<HTMLButtonElement>('[data-check-behaviors]')!.disabled=true
    feedback.textContent='أحسنت! أتممت النشاط الخامس.'
    feedback.classList.add('success')
    check()
  })
  setupDropActivity('screen12Activity5',['الأنف','الشهيق'],()=>{
    state.completed.screen12Activity5=true
    save()
    const feedback=document.querySelector<HTMLElement>('[data-activity5-feedback]')!
    feedback.hidden=false
    feedback.textContent='أحسنت! أتممت النشاط السادس.'
    feedback.classList.add('success')
    check()
  })

  function check(){
    const complete=state.completed.screen12Activity5Safe===true&&state.completed.screen12Activity5===true
    if(complete){state.completed.screen13=true;save()}
    const next=document.querySelector<HTMLButtonElement>('.nav-btn.next')
    if(next)next.disabled=!complete
  }
}
