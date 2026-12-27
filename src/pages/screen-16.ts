import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13AssessmentHeader, showReview13Feedback } from './review13'

export function renderScreen16(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q1'
  shell(`<section class="review-page review-page-single review-screen22">${review13AssessmentHeader(state, 1)}<div class="review-grid"><article class="review-quiz-card" data-review-question="${id}"><div class="review-quiz-question-title"><strong>في أيّ صورة ينتفخ القفص الصدري؟</strong></div><div class="review-image-options"><label class="review-image-option"><input type="radio" name="${id}" value="inhale" data-review-response="${id}"><img src="${assets.question1SecondImage}" alt="طفل يتنفس وينتفخ قفصه الصدري"><strong>الصورة الأولى</strong></label><label class="review-image-option"><input type="radio" name="${id}" value="exhale" data-review-response="${id}"><img src="${assets.question1Image}" alt="طفل يزفر ويخرج الهواء من فمه"><strong>الصورة الثانية</strong></label></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const correct = card.querySelector<HTMLInputElement>(`input[name="${id}"]:checked`)?.value === 'inhale'
    if (!correct) return showReview13Feedback(card, 'انظر إلى الصورة التي يتّسع فيها القفص الصدري أثناء الشهيق.')
    completeReview13(ctx, card, id)
  })
}
