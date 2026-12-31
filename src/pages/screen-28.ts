import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, normalizeReview13Text, review13Header, showReview13Feedback } from './review13'

export function renderScreen28(ctx: PageContext) {
  const { state, shell } = ctx
  const id = 'q13'
  shell(`<section class="review-page review-page-single">${review13Header(state, 13)}<div class="review-grid"><article class="review-question review-writing-question" data-review-question="${id}"><div class="review-question-title"><span>السؤال 13</span><strong>لماذا يكون التنفس أسرع أثناء الحركة؟</strong></div><div class="review-answer"><label class="review-writing"><span>اكتب كلمة أو إجابة قصيرة:</span><textarea rows="4" aria-label="لماذا يكون التنفس أسرع أثناء الحركة؟" placeholder="الأكسجين" data-review-response="${id}"></textarea></label></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const answer = normalizeReview13Text(card.querySelector<HTMLTextAreaElement>(`[data-review-response="${id}"]`)?.value || '')
    if (!/اكسجين|اوكسجين/.test(answer)) return showReview13Feedback(card, 'تتضمن الإجابة كلمة «الأكسجين».')
    completeReview13(ctx, card, id)
  })
}
