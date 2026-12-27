import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13Header, showReview13Feedback } from './review13'

export function renderScreen21(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q6'
  shell(`<section class="review-page review-page-single">${review13Header(state, 6)}<div class="review-grid"><article class="review-quiz-card review6-card" data-review-question="${id}"><div class="review6-title"><strong>ماذا يحدث عندما تحبس النفس لفترة طويلة؟</strong></div><div class="review6-layout"><img class="review6-image" src="${assets.questionBreathingIllustration}" alt="طفل يحبس نفسه ويخرج الهواء"><div class="review6-options" role="radiogroup" aria-label="اختر ما يحدث للأكسجين في الدم"><label class="review6-option"><input type="radio" name="${id}" value="increase" data-review-response="${id}"><span>أ. يزداد الأكسجين في الدم.</span></label><label class="review6-option"><input type="radio" name="${id}" value="decrease" data-review-response="${id}"><span>ب. ينقص الأكسجين في الدم.</span></label><label class="review6-option"><input type="radio" name="${id}" value="same" data-review-response="${id}"><span>ج. لا يحدث أي تغيير.</span></label></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const correct = card.querySelector<HTMLInputElement>(`input[name="${id}"]:checked`)?.value === 'decrease'
    if (!correct) return showReview13Feedback(card, 'حاول مرة أخرى. هل يزيد الأكسجين أم ينقص عند حبس النفس؟')
    completeReview13(ctx, card, id)
  })
}
