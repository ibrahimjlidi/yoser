import type { PageContext } from './types'

export function renderScreen9(ctx: PageContext) {
  const { shell, speaker, lungs, playRecording } = ctx
  const { cigaretteFactoryIllustration, kanounIllustration, forestIllustration, openWindowIllustration } = ctx.assets
  shell(`<div class="question-banner"><span>مرحلة لاحِظ</span>${speaker('اضغط على كل زر في الأسفل، ولاحظ كيف تتأثر الرئتان بنوعية الهواء.','a25')}</div>
  <div class="lungs-demo">${lungs('demo-lungs')}<div class="air-warning" id="airWarning">اختر عاملًا هوائيًا</div></div>
  <div class="air-actions"><button class="air-btn danger" data-air="smoke" type="button"><img class="air-btn-image" src="${cigaretteFactoryIllustration}" alt=""><span>دخان السجائر والمصانع</span></button><button class="air-btn danger" data-air="kannon" type="button"><img class="air-btn-image" src="${kanounIllustration}" alt=""><span>الكانون في غرفة مغلقة</span></button><button class="air-btn good" data-air="forest" type="button"><span class="air-btn-images"><img class="air-btn-image" src="${openWindowIllustration}" alt=""><img class="air-btn-image" src="${forestIllustration}" alt=""></span><span>فتح النوافذ وهواء الغابة</span></button></div>`)
  document.querySelectorAll<HTMLButtonElement>('[data-air]').forEach(btn=>btn.addEventListener('click',()=>{
    const l=document.querySelector<HTMLElement>('.demo-lungs')!,w=document.querySelector<HTMLElement>('#airWarning')!;l.classList.remove('dirty','clean','danger')
    if(btn.dataset.air==='smoke'){l.classList.add('dirty');const t='انتبه! دخان السجائر والمصانع يلوّث الهواء ويتلف الرئتين.';w.textContent=t;w.className='air-warning danger';playRecording('a27')}
    else if(btn.dataset.air==='kannon'){l.classList.add('danger');const t='خطر شديد! التدفئة بالكانون في غرفة مغلقة تنتج غازا ساما يسبب الاختناق.';w.textContent=t;w.className='air-warning danger';playRecording('a28')}
    else{l.classList.add('clean');const t='رائع! فتح النوافذ صباحا والتنزه في الغابة يوفران هواء نقيا يحافظ على سلامة الرئتين.';w.textContent=t;w.className='air-warning good';playRecording('a29')}
  }))
}
