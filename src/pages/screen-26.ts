import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13Header, showReview13Feedback } from './review13'

export function renderScreen26(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q11'
  shell(`<section class="review-page review-page-single">${review13Header(state, 11)}<div class="review-grid"><article class="review-quiz-card review11-card" data-review-question="${id}"><div class="review22-activity"><img class="review22-image" src="${assets.questionRunningImage}" alt="طفل يجري في نشاط رياضي"><div class="review22-content"><div class="review-quiz-question-title"><strong>     اختر العبارة الصحيحة لتكتمل الجملة</strong></div><p class="review11-sentence">يؤدي الجري إلى <select aria-label="اختر الكلمة الصحيحة بدل تقلّص" data-review-response="${id}"><option value="">اختر التصحيح</option><option value="contraction">تقلّص</option><option value="expansion">اتساع</option><option value="widening">توسّع</option></select> القفص الصدري.</p><div class="review22-explanation" data-review-correction hidden><p class="review22-error">✖ الخطأ: كلمة «تقلّص».</p><p class="review22-correct">✔ الصواب: «اتساع» أو «توسّع» القفص الصدري أثناء الشهيق السريع.</p><p class="review22-correct-sentence">العبارة الصحيحة: يؤدي الجري إلى زيادة سرعة التنفس، ويتّسع القفص الصدري أثناء الشهيق.</p></div></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const correction = card.querySelector<HTMLSelectElement>(`[data-review-response="${id}"]`)?.value || ''
    if (!['expansion', 'widening'].includes(correction)) {
      card.querySelector<HTMLElement>('[data-review-correction]')!.hidden = false
      return showReview13Feedback(card, 'اقرأ التصحيح ثم اختر الكلمة المناسبة.')
    }
    card.querySelector<HTMLElement>('[data-review-correction]')!.hidden = false
    completeReview13(ctx, card, id)
  })
}
