import type { PageContext } from './types'

export function renderScreen2(ctx: PageContext) {
  const { shell, speaker, videoPlayer } = ctx
  shell(`<div class="question-banner"><span>وضعية الانطلاق</span>${speaker('مرحبا يا أصدقاء! انظروا إلى سامي في هذا الفيديو. لقد قرر أن يغلق فمه ويمسك أنفه بيده ليمنع الهواء من الدخول، لكنه شعر بضيق وسارع لفتح فمه.','a05')}</div>
  ${videoPlayer('وضعية الانطلاق','swimmer','سامي يحبس نفسه ثم يفتح فمه')}
  <article class="challenge"><h2>لماذا لا يستطيع سامي البقاء طويلا مغلق الفم والأنف؟</h2>${speaker('لماذا لا يستطيع سامي البقاء طويلا مغلق الفم والأنف؟','a04')}</article>`)
}
