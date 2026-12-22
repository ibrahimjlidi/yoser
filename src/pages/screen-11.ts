import type { PageContext } from './types'

export function renderScreen11(ctx: PageContext) {
  const { state, shell, speaker, playRecording, save, retryFeedbackMarkup, showRetryFeedback, hideRetryFeedback } = ctx
  const { respiratoryBoyIllustration, workerIllustration, restingManIllustration } = ctx.assets
  shell(`<section class="assessment"><h2>النشاط الأول: اختر من يحتاج هواءً أكثر</h2>${speaker('السؤال الأول: اختر من يحتاج إلى كمية أكبر من الهواء: العامل الذي يرفع الأثقال، أم الرجل الواقف بهدوء؟ ثم اختر التعليل المناسب.','a35','قراءة السؤال الأول')}
  <div class="person-grid"><button class="person-card" data-person="worker" type="button"><img class="person-art" src="${workerIllustration}" alt=""><strong>عامل يرفع أثقالاً</strong></button><button class="person-card" data-person="man" type="button"><img class="person-art" src="${restingManIllustration}" alt=""><strong>رجل واقف بهدوء</strong></button></div>
  <div class="reason-options"><button type="button" data-reason="wrong">لأنه أقل حركة</button><button type="button" data-reason="right">لأن المجهود العضلي يحتاج هواءً أكثر</button></div>${retryFeedbackMarkup('screen11-q1')}<hr>
  <h2>النشاط الثاني: ضع أسماء أعضاء الجهاز التنفسي</h2>${speaker('السؤال الثاني: اسحب كل اسم من أسماء أعضاء الجهاز التنفسي إلى مكانه الصحيح على الرسم: الأنف، الفم، القصبة الهوائية، الرئتان.','a36','قراءة السؤال الثاني')}
  <section class="organ-drop"><div class="organ-map" role="group" aria-label="اسحب أسماء أعضاء الجهاز التنفسي إلى مواضعها على الرسم"><img class="body-art" src="${respiratoryBoyIllustration}" alt="رسم يوضح مسار التنفس وأعضاء الجهاز التنفسي">${[['الأنف','nose'],['الفم','mouth'],['القصبة الهوائية','trachea'],['الرئتان','lung-target']].map(([name,position])=>`<button class="organ-target ${position}" data-organ-answer="${name}" type="button" aria-label="مكان اسم ${name}"><span class="target-gap">اسحب الاسم هنا</span></button>`).join('')}</div><div class="organ-bank" role="group" aria-label="أسماء أعضاء الجهاز التنفسي">${['الأنف','الفم','القصبة الهوائية','الرئتان'].map(w=>`<button class="drag-word organ-word" draggable="true" data-organ-word="${w}" type="button">${w}</button>`).join('')}</div></section>${retryFeedbackMarkup('screen11-q2')}</section>`)
  let person='',act1=false,act2=false
  document.querySelectorAll<HTMLButtonElement>('[data-person]').forEach(b=>b.addEventListener('click',()=>{
    person=b.dataset.person||''
    document.querySelectorAll('[data-person]').forEach(x=>x.classList.remove('selected'))
    b.classList.add('selected')
    hideRetryFeedback('screen11-q1')
    if(person!=='worker')showRetryFeedback('screen11-q1','العامل الذي يرفع الأثقال يحتاج إلى هواء أكثر. أعد المحاولة.',()=>{
      person=''
      document.querySelectorAll('[data-person]').forEach(x=>x.classList.remove('selected'))
    })
  }))
  document.querySelectorAll<HTMLButtonElement>('[data-reason]').forEach(b=>b.addEventListener('click',()=>{
    if(person==='worker'&&b.dataset.reason==='right'){
      act1=true
      b.classList.add('correct')
      hideRetryFeedback('screen11-q1')
      playRecording('a37')
    }else{
      showRetryFeedback('screen11-q1','اختر العامل الذي يبذل مجهودًا، ثم حدّد التعليل الصحيح.',()=>{
        person=''
        document.querySelectorAll('[data-person]').forEach(x=>x.classList.remove('selected'))
        document.querySelectorAll('[data-reason]').forEach(x=>x.classList.remove('correct'))
      })
    }
    check()
  }))
  let placedOrgans=0
  const organWords=[...document.querySelectorAll<HTMLElement>('[data-organ-word]')]
  const organBank=document.querySelector<HTMLElement>('.organ-bank')!
  const resetOrgans=()=>{
    placedOrgans=0
    act2=false
    document.querySelectorAll<HTMLElement>('[data-organ-answer]').forEach(target=>{
      target.classList.remove('correct')
      target.querySelector('.target-gap')!.textContent='اسحب الاسم هنا'
    })
    organWords.forEach(word=>organBank.append(word))
  }
  organWords.forEach(word=>{
    word.addEventListener('dragstart',e=>e.dataTransfer?.setData('text/plain',word.dataset.organWord||''))
    word.addEventListener('click',()=>{
      const target=document.querySelector<HTMLElement>(`[data-organ-answer="${word.dataset.organWord}"]`)
      if(target){target.classList.add('correct');target.querySelector('.target-gap')!.textContent=word.dataset.organWord||'';word.remove();placedOrgans++;hideRetryFeedback('screen11-q2');checkOrgan()}
    })
  })
  document.querySelectorAll<HTMLElement>('[data-organ-answer]').forEach(target=>{
    target.addEventListener('dragover',e=>e.preventDefault())
    target.addEventListener('drop',e=>{
      e.preventDefault()
      const name=e.dataTransfer?.getData('text/plain')||''
      if(name&&name!==target.dataset.organAnswer){
        showRetryFeedback('screen11-q2','هذا العضو لا يناسب الموضع المحدد. أعد المحاولة.',resetOrgans)
      }else if(name===target.dataset.organAnswer){
        target.classList.add('correct');target.querySelector('.target-gap')!.textContent=name
        document.querySelector(`[data-organ-word="${name}"]`)?.remove();placedOrgans++;checkOrgan()
        hideRetryFeedback('screen11-q2')
      }
    })
  })
  function checkOrgan(){if(placedOrgans===4){act2=true;playRecording('a01');check()}}
  function check(){if(act1&&act2){state.completed.screen11=true;save();const n=document.querySelector<HTMLButtonElement>('.nav-btn.next');if(n)n.disabled=false}}
}
