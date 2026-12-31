import type { PageContext } from './types'

export function renderScreen1(ctx: PageContext) {
  const { state, shell, speaker, icon, playRecording, goScreen } = ctx
  const { lungsIllustration, lesson1Illustration, lesson2Illustration } = ctx.assets
  const canOpenAssessment = state.completed.screen6 === true && state.completed.screen10 === true
  shell(`<section class="welcome portal-home">
  <div class="portal-hero">
    <div class="portal-hero-copy"><div class="portal-title">${icon('leaf',20)}<h1>علم الأحياء: التنفس</h1></div><p>اكتشف كيف يتنفس جسمك</p>${speaker('مرحبا بك يا صديقي في محور التنفس! اضغط على الدرس الأول حركات القفص الصدري لتبدأ رحلة الاكتشاف.','a02','صوت ترحيبي')}</div>
    <img class="portal-hero-art" src="${lungsIllustration}" alt="رسم توضيحي للرئتين والقفص الصدري">
  </div>
  <div class="lesson-grid">
    <button class="lesson-card" id="lesson1" type="button"><span class="lesson-number">الدرس الأول</span><img class="lesson-icon" src="${lesson1Illustration}" alt="" aria-hidden="true"><strong>حركات القفص الصدري<br>(الشهيق والزفير)</strong><small>تعلم آلية التنفس وحركات الصدر</small><span class="lesson-cta">ابدأ الدرس الأول ${icon('arrow-left',17,'text-white')}</span></button>
    <button class="lesson-card locked ${state.lesson2Unlocked?'unlocked':''}" id="lesson2" type="button"><span class="lock">${icon(state.lesson2Unlocked?'unlock':'lock',26)}</span><span class="lesson-number">الدرس الثاني</span><img class="lesson-icon" src="${lesson2Illustration}" alt="" aria-hidden="true"><strong>القواعد الصحيّة للتنفس</strong><small>${state.lesson2Unlocked?'الدرس متاح الآن':'كيف نحافظ على سلامة جهازنا التنفسي؟'}</small><span class="lesson-cta">${state.lesson2Unlocked?'ابدأ الدرس الثاني':'يُفتح بعد إتمام الدرس الأول'}${state.lesson2Unlocked?icon('arrow-left',17,'text-white'):''}</span></button>
    <button class="lesson-card locked assessment-card ${canOpenAssessment?'unlocked':''}" id="assessmentActivities" type="button" ${canOpenAssessment?'':'disabled'}>
      <span class="lock">${icon(canOpenAssessment?'unlock':'lock',26)}</span><span class="lesson-number">الأنشطة التقييمية</span>
      <span class="lesson-icon portal-symbol" aria-hidden="true">${icon('check',42)}</span><strong>اختبر ما تعلّمته</strong>
      <small>${canOpenAssessment?'الأنشطة متاحة الآن':'تُفتح بعد إتمام الدرسين'}</small>
      <span class="lesson-cta">${canOpenAssessment?'ابدأ الأنشطة التقييمية':'أكمل الدرسين لفتح الأنشطة'}${canOpenAssessment?icon('arrow-left',17,'text-white'):''}</span>
    </button>
    <button class="lesson-card review-card" id="reviewLesson" type="button">
      <span class="lesson-number">مراجعة درس التنفس</span>
      <img class="lesson-icon" src="${lungsIllustration}" alt="" aria-hidden="true">
      <strong>تمارين تفاعلية</strong><small>راجع معلوماتك في ثلاثة عشر سؤالًا</small>
      <span class="lesson-cta">ابدأ المراجعة ${icon('arrow-left',17,'text-white')}</span>
    </button>
  </div></section>`)
  document.querySelector('#lesson1')?.addEventListener('click',()=>playRecording('a02',undefined,undefined,()=>goScreen(2)))
  document.querySelector('#lesson2')?.addEventListener('click',()=>{if(state.lesson2Unlocked)goScreen(7);else playRecording('a03')})
  document.querySelector('#assessmentActivities')?.addEventListener('click',()=>{if(canOpenAssessment)goScreen(11)})
  document.querySelector('#reviewLesson')?.addEventListener('click',()=>goScreen(16))
}
