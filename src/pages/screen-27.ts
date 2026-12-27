import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13Header, showReview13Feedback } from './review13'

export function renderScreen27(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q12'
  shell(`<section class="review-page review-page-single">${review13Header(state, 12)}<div class="review-grid"><article class="review-quiz-card review12-card" data-review-question="${id}"><div class="review12-title"><strong>ماذا تفعل لحماية جهازك التنفسي؟</strong><span>(يمكنك اختيار أكثر من إجابة)</span></div><div class="review12-options"><label class="review12-option"><input type="checkbox" name="${id}" value="clean" data-review-response="${id}"><span class="review12-image-wrap"><img src="${assets.healthyHabitsScene}" alt="طفل يتنفس هواءً نقيًا"><span class="review12-badge" aria-hidden="true">🚭</span></span><span class="review12-option-label"><span>أ. تجنّب التدخين والتلوّث</span><b aria-hidden="true">✓</b></span></label><label class="review12-option"><input type="checkbox" name="${id}" value="exercise" data-review-response="${id}"><img class="review12-image" src="${assets.activityImage1}" alt="طفل يمارس الجري في الحديقة"><span class="review12-option-label"><span>ب. ممارسة الرياضة بانتظام</span><b aria-hidden="true">✓</b></span></label><label class="review12-option"><input type="checkbox" name="${id}" value="smoke" data-review-response="${id}"><img class="review12-image" src="${assets.cigaretteFactoryIllustration}" alt="دخان السجائر والمصانع يلوث الهواء"><span class="review12-option-label"><span>ج. التعرّض للغبار والدخان</span><b aria-hidden="true">✓</b></span></label></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const selected = [...card.querySelectorAll<HTMLInputElement>(`input[name="${id}"]:checked`)].map(input => input.value)
    const correct = selected.length === 2 && selected.includes('clean') && selected.includes('exercise')
    if (!correct) return showReview13Feedback(card, 'اختر السلوكين اللذين يحميان الجهاز التنفسي فقط.')
    completeReview13(ctx, card, id)
  })
}
