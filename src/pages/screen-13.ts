import type { PageContext } from './types'

export function renderScreen13(ctx: PageContext) {
  const { state, defaults, shell, icon, save, goScreen } = ctx
  const score=Math.min(10,(state.completed.screen6?2:0)+(state.completed.screen10?2:0)+(state.completed.screen11?3:0)+(state.completed.screen12?3:0))
  state.score=score;save()
  shell(`<section class="result"><div class="confetti" aria-hidden="true">${icon('sparkles',38,'text-amber-500')}</div><div class="medal">${icon('award',104,'text-amber-500')}</div><h1>بطل الإيقاظ العلمي – محور التنفس</h1><p class="score">${score} <small>/ 10</small></p><p class="result-message">${score>=8?'عمل رائع! فهمت حركات التنفس والقواعد الصحية.':score>=5?'جيد! تحتاج إلى مراجعة بسيطة.':'أعد المحاولة وشاهد الأنشطة مرة أخرى.'}</p><div class="result-actions"><button class="primary inline-flex items-center justify-center gap-2" id="restartAxis" type="button">${icon('rotate',18,'text-white')}إعادة المحور</button><button class="secondary inline-flex items-center justify-center gap-2" id="returnHome" type="button">${icon('home',18)}العودة إلى الرئيسية</button></div></section>`)
  document.querySelector('#restartAxis')?.addEventListener('click',()=>{if(confirm('هل تريد إعادة المحور وتصفير النقاط؟')){const unlocked=state.lesson2Unlocked;Object.assign(state,defaults,{lesson2Unlocked:unlocked,completed:{}});save();goScreen(1)}})
  document.querySelector('#returnHome')?.addEventListener('click',()=>goScreen(1))
}
