import type { PageContext } from './types'

export function renderScreen12(ctx: PageContext) {
  const { state, shell, speaker, icon, playRecording, save, retryFeedbackMarkup, showRetryFeedback, hideRetryFeedback } = ctx
  shell(`<section class="assessment"><h2>النشاط الثالث: أصحح الخطأ</h2>${speaker('السؤال الثالث: انقر على الكلمة الخاطئة في كل جملة وأصلحها.','a39','قراءة النشاط الثالث')}
  <div class="correction">
    <div class="correction-question" data-fix-question="daily"><p>نجدّد هواء الغرف <button class="wrong-word" type="button">أسبوعيا</button></p><div class="word-options"><button type="button" data-fix="good">يوميا</button><button type="button" data-fix="bad">أسبوعيا</button></div>${retryFeedbackMarkup('screen12-daily')}</div>
    <div class="correction-question" data-fix-question="breath"><p>الحركة التنفسية تتكون من الحبس و <button class="wrong-word" type="button">الزفير</button></p><div class="word-options"><button type="button" data-fix="good">الشهيق</button><button type="button" data-fix="bad">الزفير</button></div>${retryFeedbackMarkup('screen12-breath')}</div>
  </div><hr>
  <h2>النشاط الرابع: حدّد الخطر واختر التصرف السليم</h2>${speaker('السؤال الرابع: انقر على موضع الخطر في الصورة، ثم اختر التصرف السليم لحماية الطفل النائم.','a40','قراءة النشاط الرابع')}
  <div class="danger-room"><div class="bed">${icon('bed',72)}<span>طفل نائم</span></div><button class="kannon-hotspot" data-danger type="button" aria-label="الكانون قرب السرير">${icon('flame',38,'text-orange-700')}</button><span class="window-room">${icon('window',48,'text-sky-700')}</span></div><div class="danger-options"><button type="button" data-danger-answer="wrong">ترك الكانون كما هو</button><button type="button" data-danger-answer="right">إخراج الكانون وتهوية الغرفة</button></div>${retryFeedbackMarkup('screen12-danger')}</section>`)
  const fixed=new Set<string>()
  let danger=false,act4=false
  document.querySelectorAll<HTMLButtonElement>('[data-fix]').forEach(button=>button.addEventListener('click',()=>{
    const question=button.closest<HTMLElement>('[data-fix-question]')!
    const id=question.dataset.fixQuestion!
    if(fixed.has(id))return
    if(button.dataset.fix==='good'){
      fixed.add(id)
      question.querySelector<HTMLButtonElement>('.wrong-word')!.textContent=button.textContent
      button.classList.add('correct')
      hideRetryFeedback(`screen12-${id}`)
      playRecording('a01')
    }else{
      showRetryFeedback(`screen12-${id}`,'هذه ليست الكلمة الصحيحة. أعد المحاولة.',()=>{
        question.querySelector<HTMLButtonElement>('.wrong-word')!.textContent=id==='daily'?'أسبوعيا':'الزفير'
        question.querySelectorAll('[data-fix]').forEach(option=>option.classList.remove('correct'))
        fixed.delete(id)
      })
    }
    check()
  }))
  document.querySelector('[data-danger]')?.addEventListener('click',()=>{
    danger=true
    document.querySelector('[data-danger]')?.classList.add('selected')
    hideRetryFeedback('screen12-danger')
    playRecording('a41')
  })
  document.querySelectorAll<HTMLButtonElement>('[data-danger-answer]').forEach(button=>button.addEventListener('click',()=>{
    if(danger&&button.dataset.dangerAnswer==='right'){
      act4=true
      button.classList.add('correct')
      hideRetryFeedback('screen12-danger')
      playRecording('a42')
    }else{
      showRetryFeedback('screen12-danger','انقر على الكانون قرب السرير ثم اختر التصرف السليم.',()=>{
        danger=false
        act4=false
        document.querySelector('[data-danger]')?.classList.remove('selected')
        document.querySelectorAll('[data-danger-answer]').forEach(option=>option.classList.remove('correct'))
      })
    }
    check()
  }))
  function check(){if(fixed.size===2&&act4){state.completed.screen12=true;save();const n=document.querySelector<HTMLButtonElement>('.nav-btn.next');if(n)n.disabled=false}}
}
