import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13Header, showReview13Feedback } from './review13'

export function renderScreen28(ctx: PageContext) {
  const { state, shell } = ctx
  const id = 'q13'
  shell(`<section class="review-page review-page-single">${review13Header(state, 13)}<div class="review-grid"><article class="review-question review-writing-question" data-review-question="${id}"><div class="review-question-title"><span>السؤال 13</span><strong>لماذا يكون التنفس أسرع أثناء الحركة؟</strong></div><div class="review-answer"><div class="review-writing"><span>اختر الإجابة الصحيحة:</span><div class="review-answer-options" role="radiogroup" aria-label="لماذا يكون التنفس أسرع أثناء الحركة؟"><label class="review-answer-option"><input type="radio" name="${id}" value="more-oxygen" data-review-response="${id}"><span>ليحصل الجسم على أكسجين أكثر لإنتاج الطاقة</span></label><label class="review-answer-option"><input type="radio" name="${id}" value="lungs-stop" data-review-response="${id}"><span>لأن الرئتين تتوقفان عن العمل أثناء الراحة</span></label><label class="review-answer-option"><input type="radio" name="${id}" value="less-oxygen" data-review-response="${id}"><span>لأن الحركة تقلّل حاجة الجسم إلى الأكسجين</span></label></div></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const answer = card.querySelector<HTMLInputElement>(`input[name="${id}"]:checked`)?.value
    if (answer !== 'more-oxygen') return showReview13Feedback(card, 'اختر الإجابة التي توضّح حاجة الجسم إلى أكسجين أكثر أثناء الحركة.')
    completeReview13(ctx, card, id)
  })
}
