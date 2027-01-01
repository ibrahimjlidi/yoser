import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13AssessmentHeader, showReview13Feedback } from './review13'

export function renderScreen19(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q4'
  shell(`<section class="review-page review-page-single review-screen23">${review13AssessmentHeader(state, 4)}<div class="review-grid"><article class="review-quiz-card" data-review-question="${id}"><div class="review-writing-layout review19-layout"><img class="review-writing-image" src="${assets.question4Image}" alt="طفل يجري في ساحة خارجية"><div class="review-writing-box"><strong>ماذا يحدث لجسمك إذا مارست نشاطًا بدنيًا؟</strong><span>اختر الإجابة الصحيحة:</span><div class="review-answer-options" role="radiogroup" aria-label="ماذا يحدث لجسمك إذا مارست نشاطًا بدنيًا؟"><label class="review-answer-option"><input type="radio" name="${id}" value="breathing-faster" data-review-response="${id}"><span>يزداد عدد حركات التنفّس</span></label><label class="review-answer-option"><input type="radio" name="${id}" value="breathing-slower" data-review-response="${id}"><span>يقلّ عدد حركات التنفّس</span></label><label class="review-answer-option"><input type="radio" name="${id}" value="breathing-unchanged" data-review-response="${id}"><span>لا يتغيّر التنفّس</span></label></div></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const answer = card.querySelector<HTMLInputElement>(`input[name="${id}"]:checked`)?.value
    if (answer !== 'breathing-faster') return showReview13Feedback(card, 'اختر الإجابة التي توضّح أن التنفّس يزداد أثناء النشاط البدني.')
    completeReview13(ctx, card, id)
  })
}
