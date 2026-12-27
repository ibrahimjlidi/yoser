import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13Header, showReview13Feedback } from './review13'

export function renderScreen24(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q9'
  shell(`<section class="review-page review-page-single">${review13Header(state, 9)}<div class="review-grid"><article class="review-question review-breath-question" data-review-question="${id}"><div class="review-question-title"><span>السؤال 9</span><strong>اختر الصورة التي تظهر خروج الهواء من الجسم.</strong></div><div class="review-answer"><div class="review-image-options"><label class="review-image-option"><input type="radio" name="${id}" value="inhale" data-review-response="${id}"><img src="${assets.question1SecondImage}" alt="طفل يتنفس ويزداد اتساع صدره"><strong>الصورة الأولى</strong></label><label class="review-image-option"><input type="radio" name="${id}" value="exhale" data-review-response="${id}"><img src="${assets.question1Image}" alt="طفل يزفر ويخرج الهواء من فمه"><strong>الصورة الثانية</strong></label></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const correct = card.querySelector<HTMLInputElement>(`input[name="${id}"]:checked`)?.value === 'exhale'
    if (!correct) return showReview13Feedback(card, 'حاول مرة أخرى. اختر الصورة التي يخرج فيها الهواء من الفم.')
    completeReview13(ctx, card, id)
  })
}
