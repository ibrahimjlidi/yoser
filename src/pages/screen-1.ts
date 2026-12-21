import type { PageContext } from './types'

export function renderScreen1(ctx: PageContext) {
  const { state, shell, speaker, icon, playRecording, goScreen } = ctx
  const { lungsIllustration, lesson1Illustration, lesson2Illustration } = ctx.assets
  shell(`<section class="welcome portal-home">
  <div class="portal-hero">
    <div class="portal-hero-copy"><div class="portal-title">${icon('leaf',20)}<h1>علم الأحياء: التنفس</h1></div><p>اكتشف كيف يتنفس جسمك</p>${speaker('مرحبا بك يا صديقي في محور التنفس! اضغط على الدرس الأول حركات القفص الصدري لتبدأ رحلة الاكتشاف.','a02','صوت ترحيبي')}</div>
    <img class="portal-hero-art" src="${lungsIllustration}" alt="رسم توضيحي للرئتين والقفص الصدري">
  </div>
  <div class="lesson-grid">
    <button class="lesson-card" id="lesson1" type="button"><span class="lesson-number">الدرس 1</span><img class="lesson-icon" src="${lesson1Illustration}" alt="" aria-hidden="true"><strong>حركات القفص الصدري<br>(الشهيق والزفير)</strong><small>تعلم آلية التنفس وحركات الصدر</small><span class="lesson-cta">ابدأ الدرس 1 ${icon('arrow-left',17,'text-white')}</span></button>
    <button class="lesson-card locked ${state.lesson2Unlocked?'unlocked':''}" id="lesson2" type="button"><span class="lock">${icon(state.lesson2Unlocked?'unlock':'lock',26)}</span><span class="lesson-number">الدرس 2</span><img class="lesson-icon" src="${lesson2Illustration}" alt="" aria-hidden="true"><strong>القواعد الصحيّة للتنفس</strong><small>${state.lesson2Unlocked?'الدرس متاح الآن':'كيف نحافظ على سلامة جهازنا التنفسي؟'}</small><span class="lesson-cta">${state.lesson2Unlocked?'ابدأ الدرس 2':'يُفتح بعد إتمام الدرس الأول'}${state.lesson2Unlocked?icon('arrow-left',17,'text-white'):''}</span></button>
  </div></section>`)
  document.querySelector('#lesson1')?.addEventListener('click',()=>{goScreen(2);playRecording('a02')})
  document.querySelector('#lesson2')?.addEventListener('click',()=>{if(state.lesson2Unlocked)goScreen(7);else playRecording('a03')})
}
