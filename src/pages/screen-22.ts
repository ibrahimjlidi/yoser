import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13AssessmentHeader, showReview13Feedback } from './review13'

export function renderScreen22(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q7'
  shell(`<section class="review-page review-page-single review-screen22">${review13AssessmentHeader(state, 7)}<div class="review-grid"><article class="review-quiz-card review22-card" data-review-question="${id}"><div class="review22-activity"><img class="review22-image" src="${assets.respiratoryBoyIllustration}" alt="رسم يوضح الجهاز التنفسي والرئتين"><div class="review22-content"><div class="review-quiz-question-title"><strong>اختر العبارة الصحيحة لتكتمل الجملة.</strong></div><p class="review22-correction">يتكوّن الجهاز التنفسي من الأنف و _____ والرئتين.</p><div class="review-answer-options review22-answer-options" role="radiogroup" aria-label="اختر العضو المناسب"><label class="review-answer-option"><input type="radio" name="${id}" value="stomach" data-review-response="${id}"><span>المعدة</span></label><label class="review-answer-option"><input type="radio" name="${id}" value="trachea" data-review-response="${id}"><span>القصبة الهوائية</span></label><label class="review-answer-option"><input type="radio" name="${id}" value="heart" data-review-response="${id}"><span>القلب</span></label></div><div class="review22-explanation" data-review-correction hidden><p class="review22-error">✖ الخطأ: كلمة «المعدة».</p><p class="review22-correct">✔ الصواب: «القصبة الهوائية».</p><p class="review22-correct-sentence">العبارة الصحيحة: يتكوّن الجهاز التنفسي من الأنف والقصبة الهوائية والرئتين.</p></div></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const replacement = card.querySelector<HTMLInputElement>(`input[name="${id}"]:checked`)?.value || ''
    if (replacement !== 'trachea') {
      card.querySelector<HTMLElement>('[data-review-correction]')!.hidden = false
      return showReview13Feedback(card, 'اقرأ التصحيح ثم اختر الكلمة المناسبة.')
    }
    completeReview13(ctx, card, id)
  })
}
