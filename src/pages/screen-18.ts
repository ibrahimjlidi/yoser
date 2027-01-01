import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13AssessmentHeader, showReview13Feedback } from './review13'

export function renderScreen18(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q3'
  shell(`<section class="review-page review-page-single review-screen22">${review13AssessmentHeader(state, 3)}<div class="review-grid"><article class="review-quiz-card" data-review-question="${id}"><div class="review-quiz-question-title"><strong>اختر الكلمة المناسبة.</strong></div><div class="review-complete-layout review18-layout"><img class="review-complete-image" src="${assets.question3Image}" alt="رسم توضيحي للرئتين والقصبة الهوائية"><div class="review18-sentence"><strong>يتكوّن الجهاز التنفسي من:</strong><p><span>الأنف</span><b>و</b><span>_____</span><b>و</b><span>الرئتين</span></p><div class="review-answer-options" role="radiogroup" aria-label="اختر العضو المناسب"><label class="review-answer-option"><input type="radio" name="${id}" value="heart" data-review-response="${id}"><span>القلب</span></label><label class="review-answer-option"><input type="radio" name="${id}" value="trachea" data-review-response="${id}"><span>القصبة الهوائية</span></label><label class="review-answer-option"><input type="radio" name="${id}" value="stomach" data-review-response="${id}"><span>المعدة</span></label></div></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const correct = card.querySelector<HTMLInputElement>(`input[name="${id}"]:checked`)?.value === 'trachea'
    if (!correct) return showReview13Feedback(card, 'اختر القصبة الهوائية لإكمال أعضاء الجهاز التنفسي.')
    completeReview13(ctx, card, id)
  })
}
