import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13AssessmentHeader, showReview13Feedback } from './review13'

export function renderScreen19(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q4'
  shell(`<section class="review-page review-page-single review-screen23">${review13AssessmentHeader(state, 4)}<div class="review-grid"><article class="review-quiz-card" data-review-question="${id}"><div class="review-writing-layout review19-layout"><img class="review-writing-image" src="${assets.question4Image}" alt="طفل يجري في ساحة خارجية"><div class="review-writing-box"><strong>ماذا يحدث لجسمك إذا مارست نشاطًا بدنيًا؟</strong><label for="q4-answer">اختر الإجابة الصحيحة:</label><select id="q4-answer" aria-label="ماذا يحدث لجسمك إذا مارست نشاطًا بدنيًا؟" data-review-response="${id}"><option value="">اختر إجابتك</option><option value="breathing-faster">يزداد عدد حركات التنفّس</option><option value="breathing-slower">يقلّ عدد حركات التنفّس</option><option value="breathing-unchanged">لا يتغيّر التنفّس</option></select></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const answer = card.querySelector<HTMLSelectElement>(`[data-review-response="${id}"]`)?.value
    if (answer !== 'breathing-faster') return showReview13Feedback(card, 'اختر الإجابة التي توضّح أن التنفّس يزداد أثناء النشاط البدني.')
    completeReview13(ctx, card, id)
  })
}
