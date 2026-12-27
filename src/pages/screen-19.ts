import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, normalizeReview13Text, review13AssessmentHeader, showReview13Feedback } from './review13'

export function renderScreen19(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q4'
  shell(`<section class="review-page review-page-single review-screen23">${review13AssessmentHeader(state, 4)}<div class="review-grid"><article class="review-quiz-card" data-review-question="${id}"><div class="review-writing-layout review19-layout"><img class="review-writing-image" src="${assets.question4Image}" alt="طفل يجري في ساحة خارجية"><div class="review-writing-box"><strong>ماذا يحدث لجسمك إذا مارست نشاطًا بدنيًا؟</strong><label for="q4-answer">اكتب إجابتك:</label><textarea id="q4-answer" rows="3" aria-label="ماذا يحدث لجسمك إذا مارست نشاطًا بدنيًا؟" placeholder="يصبح التنفس..." data-review-response="${id}"></textarea></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const answer = normalizeReview13Text(card.querySelector<HTMLTextAreaElement>(`[data-review-response="${id}"]`)?.value || '')
    const fasterBreathing = /تنفس|حرك/.test(answer) && /اسرع|سرع|يزيد|اكث/.test(answer)
    const fasterHeartbeat = /قلب|نبض/.test(answer) && /اسرع|سرع|يزيد|اكث/.test(answer)
    if (!(fasterBreathing || fasterHeartbeat)) return showReview13Feedback(card, 'اذكر استجابةً لجسمك، مثل ازدياد سرعة التنفس أو نبض القلب.')
    completeReview13(ctx, card, id)
  })
}
