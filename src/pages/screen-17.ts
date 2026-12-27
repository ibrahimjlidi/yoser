import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13AssessmentHeader, showReview13Feedback } from './review13'

export function renderScreen17(ctx: PageContext) {
  const { state, shell } = ctx
  const id = 'q2'
  const statements = [
    'يدخل الهواء إلى الجسم عبر الأنف.',
    'أثناء الشهيق يتّسع القفص الصدري.',
    'تزداد حركات التنفس بعد الجري.',
    'دخان السجائر مضرّ بالرئتين.',
    'الهواء النقي يحمي الجهاز التنفسي.',
  ]
  shell(`<section class="review-page review-page-single review-screen22">${review13AssessmentHeader(state, 2)}<div class="review-grid"><article class="review-quiz-card" data-review-question="${id}"><div class="review-quiz-question-title"><strong>حدّد صحة العبارات التالية.</strong></div><div class="review-statements">${statements.map((statement, index) => `<div class="review-true-false-row"><span class="review-statement">${statement}</span><div class="review-true-false-actions"><label class="review-choice false-choice"><input type="radio" name="${id}-${index}" value="false" data-review-response="${id}-${index}"><span>خطأ</span></label><label class="review-choice true-choice"><input type="radio" name="${id}-${index}" value="true" data-review-response="${id}-${index}"><span>صحيح</span></label></div></div>`).join('')}</div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const correct = statements.every((_, index) => card.querySelector<HTMLInputElement>(`input[name="${id}-${index}"]:checked`)?.value === 'true')
    if (!correct) return showReview13Feedback(card, 'أعد قراءة العبارات واختر «صحيح» لكل عبارة.')
    completeReview13(ctx, card, id)
  })
}
