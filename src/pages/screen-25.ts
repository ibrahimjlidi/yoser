import type { PageContext } from './types'
import { bindReview13Responses, completeReview13, review13Header, showReview13Feedback } from './review13'

export function renderScreen25(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const id = 'q10'
  const letters = ['ر','ز','ت','ي','ش','ه','ي','ق','ا','ه','و','ا','ف','ر','ا','س']
  shell(`<section class="review-page review-page-single">${review13Header(state, 10)}<div class="review-grid"><article class="review-quiz-card review10-card" data-review-question="${id}"><div class="review10-title"><strong>أوجد الكلمة المخفية في الشبكة:</strong></div><div class="review10-layout"><div class="review13-word-grid review10-grid" role="group" aria-label="شبكة حروف"><div class="review13-letter-grid review10-letter-grid">${letters.map((letter, index) => `<button type="button" data-review-cell data-letter-index="${index}" aria-label="الحرف ${letter}"> ${letter} </button>`).join('')}</div></div><div class="review10-answer-card"><strong>الكلمة التي وجدتها:</strong><span class="review10-word-preview" data-word-preview>—</span><img class="review10-image" src="${assets.questionBreathingIllustration}" alt="طفل يتنفس بهدوء"><button class="review10-clear" type="button" data-word-clear>مسح الاختيار</button></div></div><p class="review-feedback" data-review-feedback role="status" aria-live="polite" hidden></p><button class="primary review-check review-quiz-check" type="button" data-review-check>تحقّق من الإجابة</button></article></div></section>`)
  const card = document.querySelector<HTMLElement>(`[data-review-question="${id}"]`)!
  bindReview13Responses(ctx, card)
  const grid = card.querySelector<HTMLElement>('.review13-letter-grid')!
  const preview = card.querySelector<HTMLElement>('[data-word-preview]')!
  const selected = (ctx.state.review13Responses[id] || '').split(',').filter(Boolean)
  const update = () => {
    preview.textContent = selected.map(index => letters[Number(index)]).join('') || '—'
    grid.querySelectorAll<HTMLButtonElement>('[data-review-cell]').forEach(cell => {
      const isSelected = selected.includes(cell.dataset.letterIndex!)
      cell.classList.toggle('selected', isSelected)
      cell.setAttribute('aria-pressed', String(isSelected))
    })
  }
  grid.querySelectorAll<HTMLButtonElement>('[data-review-cell]').forEach(cell => cell.addEventListener('click', () => {
    const index = cell.dataset.letterIndex!
    const current = selected.indexOf(index)
    if (current >= 0) selected.splice(current, 1)
    else selected.push(index)
    ctx.state.review13Responses[id] = selected.join(',')
    ctx.save()
    update()
  }))
  card.querySelector<HTMLButtonElement>('[data-word-clear]')!.addEventListener('click', () => {
    selected.splice(0)
    ctx.state.review13Responses[id] = ''
    ctx.save()
    update()
  })
  update()
  if (ctx.state.review13Answers[id]) grid.querySelectorAll<HTMLButtonElement>('[data-review-cell]').forEach(cell => { cell.disabled = true })
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.addEventListener('click', () => {
    if (preview.textContent !== 'شهيق') return showReview13Feedback(card, 'حاول مرة أخرى. ابحث عن مرحلة دخول الهواء إلى الرئتين.')
    completeReview13(ctx, card, id)
  })
}
