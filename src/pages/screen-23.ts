import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, normalizeReview13Text, review13AssessmentHeader, showReview13Feedback } from './review13'

export function renderScreen23(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q8'
  shell(`<section class="review-page review-page-single review-screen23">${review13AssessmentHeader(state, 8)}<div class="review-grid"><article class="review-quiz-card" data-review-question="${id}"><div class="review23-layout"><img class="review23-image" src="${assets.question23Image}" alt="طفل يرتدي كمامة ويرفع إبهامه"><div class="review23-content"><div class="review-quiz-question-title"><strong>لماذا نستنشّق الهواء؟</strong></div><label class="review-writing-box"><span>أجب باختصار:</span><textarea rows="3" aria-label="لماذا نستنشّق الهواء؟" placeholder="لأن جسمنا يحتاج إلى..." data-review-response="${id}"></textarea></label></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const answer = normalizeReview13Text(card.querySelector<HTMLTextAreaElement>(`[data-review-response="${id}"]`)?.value || '')
    const correct = /اكسجين|اوكسجين/.test(answer) && /عيش|حيا|طاق/.test(answer)
    if (!correct) return showReview13Feedback(card, 'اذكر أن الجسم يحتاج إلى الأكسجين للعيش أو إنتاج الطاقة.')
    completeReview13(ctx, card, id)
  })
}
