import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, normalizeReview13Text, review13AssessmentHeader, showReview13Feedback } from './review13'

export function renderScreen22(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q7'
  shell(`<section class="review-page review-page-single review-screen22">${review13AssessmentHeader(state, 7)}<div class="review-grid"><article class="review-quiz-card review22-card" data-review-question="${id}"><div class="review22-activity"><img class="review22-image" src="${assets.respiratoryBoyIllustration}" alt="رسم يوضح الجهاز التنفسي والرئتين"><div class="review22-content"><div class="review-quiz-question-title"><strong>    اختار العبارة الصحيحة لتكتمل الجملة  </strong></div><p class="review22-correction">يتكوّن الجهاز التنفسي من الأنف و <select aria-label="اختر الكلمة الصحيحة بدل المعدة" data-review-response="${id}"><option value="">اختر العضو الصحيح</option><option value="stomach">المعدة</option><option value="trachea">القصبة الهوائية</option><option value="heart">القلب</option></select> والرئتين.</p><div class="review22-explanation" data-review-correction hidden><p class="review22-error">✖ الخطأ: كلمة «المعدة».</p><p class="review22-correct">✔ الصواب: «القصبة الهوائية».</p><p class="review22-correct-sentence">العبارة الصحيحة: يتكوّن الجهاز التنفسي من الأنف والقصبة الهوائية والرئتين.</p></div></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const replacement = normalizeReview13Text(card.querySelector<HTMLSelectElement>(`[data-review-response="${id}"]`)?.value || '')
    if (replacement !== 'trachea') {
      card.querySelector<HTMLElement>('[data-review-correction]')!.hidden = false
      return showReview13Feedback(card, 'اقرأ التصحيح ثم اختر الكلمة المناسبة.')
    }
    completeReview13(ctx, card, id)
  })
}
