import type { PageContext, State } from './types'

export function review13Header(state: State, question: number) {
  return review13AssessmentHeader(state, question)
}

export function review13AssessmentHeader(state: State, question: number) {
  return `<header class="review-assessment-summary"><div class="review-assessment-points"><strong>⭐ النقاط</strong><span><b id="review-score">${Object.values(state.review13Answers).filter(Boolean).length}</b> / 13</span></div><div class="review-assessment-heading"><h1>تمارين مراجعة</h1><p>السؤال ${question} من 13</p></div><span class="review-assessment-home" aria-hidden="true">🏠</span></header>`
}

export function bindReview13Responses(ctx: PageContext, card: HTMLElement) {
  const answered = ctx.state.review13Answers[card.dataset.reviewQuestion!]
  card.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[data-review-response]').forEach(input => {
    const key = input.dataset.reviewResponse!
    const saved = ctx.state.review13Responses[key] || ''
    if (input instanceof HTMLInputElement) {
      if (input.type === 'checkbox') input.checked = saved.split(',').includes(input.value)
      else if (input.type === 'radio') input.checked = saved === input.value
    } else input.value = saved

    const saveResponse = () => {
      if (input instanceof HTMLInputElement && input.type === 'checkbox') {
        const values = [...card.querySelectorAll<HTMLInputElement>(`input[type="checkbox"][data-review-response="${key}"]:checked`)].map(option => option.value)
        ctx.state.review13Responses[key] = values.join(',')
      } else if (input instanceof HTMLInputElement && input.type === 'radio') {
        if (input.checked) ctx.state.review13Responses[key] = input.value
      } else ctx.state.review13Responses[key] = input.value
      ctx.save()
    }

    input.addEventListener(input instanceof HTMLTextAreaElement ? 'input' : 'change', saveResponse)
    if (answered) input.disabled = true
  })
  if (answered) {
    card.querySelector<HTMLButtonElement>('[data-review-check]')!.disabled = true
    const clear = card.querySelector<HTMLButtonElement>('[data-word-clear]')
    if (clear) clear.disabled = true
  }
}

export function showReview13Feedback(card: HTMLElement, message: string, success = false) {
  const feedback = card.querySelector<HTMLElement>('[data-review-feedback]')!
  feedback.hidden = false
  feedback.textContent = message
  feedback.classList.toggle('success', success)
}

export function normalizeReview13Text(text: string) {
  return text.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/[\u064B-\u065F\u0670]/g, '')
}

export function completeReview13(ctx: PageContext, card: HTMLElement, id: string) {
  ctx.state.review13Answers[id] = true
  ctx.save()
  card.classList.add('answered')
  card.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input,select,textarea').forEach(input => { input.disabled = true })
  card.querySelectorAll<HTMLButtonElement>('[data-review-cell]').forEach(button => { button.disabled = true })
  const clear = card.querySelector<HTMLButtonElement>('[data-word-clear]')
  if (clear) clear.disabled = true
  card.querySelector<HTMLButtonElement>('[data-review-check]')!.disabled = true
  showReview13Feedback(card, 'أحسنت! إجابة صحيحة، حصلت على نقطة.', true)
  const score = document.querySelector<HTMLElement>('#review-score')
  if (score) score.textContent = String(Object.values(ctx.state.review13Answers).filter(Boolean).length)
  const next = document.querySelector<HTMLButtonElement>('.nav-btn.next')
  if (next) next.disabled = false
}
