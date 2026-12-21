import type { PageContext } from './types'

export function renderScreen6(ctx: PageContext) {
  const { state, shell, speaker, videoPlayer, save, retryFeedbackMarkup, setupDropActivity } = ctx
  shell(`<div class="question-banner"><span>مرحلة فسّر</span>${speaker('لقد اكتشفت الحقيقة بنفسك! تتكون الحركة التنفسية من شهيق وزفير؛ فالشهيق يدخل الهواء ويرفع الصدر، والزفير يخرج الهواء ويخفض الصدر. وبذلك يتجدد الهواء باستمرار داخل جسمنا.','a19')}</div>
  ${videoPlayer('فيديو تفسيري للتنفس','breathing','الحقيقة العلمية للشهيق والزفير')}
  <section class="compare"><h3>توقّعك والنتيجة الصحيحة</h3><div><strong>توقّعك:</strong><span>${state.prediction1||'لم يجر اختيار'} — ${state.prediction2||'لم يجر اختيار'}</span></div><div><strong>الصحيح:</strong><span>الصدر يرتفع عند دخول الهواء ويصبح التنفس أسرع بعد الجهد.</span></div></section>
  <section class="drop-activity" data-drop-target="screen6"><h3>أكمِل الاستنتاج بسحب الكلمة المناسبة إلى مكانها الصحيح. ${speaker('أكمل الاستنتاج بسحب الكلمة المناسبة إلى مكانها الصحيح.','a18','تعليمة النشاط')}</h3><div class="fill-sentence"><span class="dropzone" data-answer="الشهيق"></span> يدخل الهواء ويرفع الصدر. <span class="dropzone" data-answer="الزفير"></span> يخرج الهواء ويخفض الصدر.</div><div class="word-bank">${['الشهيق','الزفير'].map(w=>`<button class="drag-word" draggable="true" data-word="${w}" type="button">${w}</button>`).join('')}</div>${retryFeedbackMarkup('screen6')}</section>`)
  setupDropActivity('screen6',['الشهيق','الزفير'],()=>{state.lesson2Unlocked=true;state.completed.screen6=true;save()})
}
