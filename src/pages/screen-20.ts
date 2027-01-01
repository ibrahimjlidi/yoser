import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13Header, showReview13Feedback } from './review13'

export function renderScreen20(ctx: PageContext) {
  const { state, shell } = ctx
  const id = 'q5'
  const matches = [
    ['الأنف', 'nose'],
    ['القصبة الهوائية', 'trachea'],
    ['الرئتان', 'lungs'],
  ]
  const functions = [
    ['warm-filter', 'تسخين وترشيح الهواء'],
    ['transport', 'نقل الهواء إلى الرئتين'],
    ['exchange', 'تبادل الغازات مع الدم'],
  ]
  shell(`<section class="review-page review-page-single">${review13Header(state, 5)}<div class="review-grid"><article class="review-question" data-review-question="${id}"><div class="review-question-title"><span>السؤال 5</span><strong>اختر الوظيفة الصحيحة لكل عضو</strong></div><div class="review-answer review-matches">${matches.map(([organ, key]) => `<fieldset class="review-match-options"><legend>${organ}</legend><div class="review-answer-options" role="radiogroup" aria-label="وظيفة ${organ}">${functions.map(([value, label]) => `<label class="review-answer-option"><input type="radio" name="${id}-${key}" value="${value}" data-review-response="${id}-${key}"><span>${label}</span></label>`).join('')}</div></fieldset>`).join('')}</div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    const correct = matches.every(([, key], index) => card.querySelector<HTMLInputElement>(`input[name="${id}-${key}"]:checked`)?.value === functions[index][0])
    if (!correct) return showReview13Feedback(card, 'حاول مرة أخرى، وفكّر في وظيفة كل عضو.')
    completeReview13(ctx, card, id)
  })
}
