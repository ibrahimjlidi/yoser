import type { PageContext } from './types'

export function renderScreen29(ctx: PageContext) {
  const { state, shell, icon } = ctx
  const completedQuestions = Object.values(state.review13Answers).filter(Boolean).length
  shell(`<section class="result review-thanks-page"><div class="result-card review-thanks-card"><div class="review-thanks-sparkles">${icon('sparkles',42)}</div><span class="review-thanks-badge">مراجعة درس التنفّس</span><h1>شكرًا لكم يا أبطال!</h1><p class="result-message">شكرًا لمعلّمتكم على جهوده، وشكرًا لكم على مشاركتكم واجتهادكم.</p><p class="review-thanks-encouragement">أحسنتم إتمام المراجعة! واصلوا التعلّم والفضول، فكلّ يوم يحمل اكتشافًا جديدًا.</p><div class="result-score" aria-label="نتيجة المراجعة"><span aria-hidden="true">⭐</span><strong>أكملتم ${completedQuestions} من 13 سؤالًا</strong></div></div></section>`)
}
