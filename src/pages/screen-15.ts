import type { PageContext } from './types'

export function renderScreen15(ctx: PageContext) {
  const { state, defaults, shell, icon, speaker, save, goScreen, playRecording } = ctx
  const { awardIllustration } = ctx.assets
  const assessmentComplete=state.completed.screen12===true&&state.completed.screen12Activity5Safe===true&&state.completed.screen12Activity5===true&&state.completed.screen12Activity6===true
  const score=Math.min(10,(state.completed.screen6?2:0)+(state.completed.screen10?2:0)+(state.completed.screen11?3:0)+(assessmentComplete?3:0))
  state.score=score;save()
  shell(`<section class="result"><div class="result-card"><div class="result-award"><img src="${awardIllustration}" alt="وسام بطل الإيقاظ العلمي لمحور التنفس"><strong>بطل الإيقاظ العلمي<br>محور التنفس</strong></div><h1>أحسنت يا بطل!</h1>${speaker('أحسنت يا بطل! لقد أتممت المحور بنجاح.','a43','استمع إلى التهنئة')}<p class="result-message">${score>=8?'لقد أتممت المحور بنجاح.':score>=5?'أكملت المحور! راجع ما تعلمته وحاول تحسين نتيجتك.':'أكملت المحور! أعد الأنشطة لتتقن ما تعلمته.'}</p><div class="result-score" aria-label="النتيجة النهائية"><span aria-hidden="true">⭐ ⭐ ⭐</span><strong>النتيجة النهائية: ${score} / 10</strong></div><ul class="result-skills"><li>${icon('check',19)}إتقان حركات التنفس والشهيق والزفير</li><li>${icon('check',19)}معرفة القواعد الصحية للتنفس</li></ul><div class="result-actions"><button class="primary inline-flex items-center justify-center gap-2" id="returnHome" type="button">${icon('home',18,'text-white')}العودة إلى الرئيسية</button><button class="secondary inline-flex items-center justify-center gap-2" id="restartAxis" type="button">${icon('rotate',18)}إعادة المحور</button></div></div></section>`)
  playRecording('a43')
  document.querySelector('#restartAxis')?.addEventListener('click',()=>{if(confirm('هل تريد إعادة المحور وتصفير النقاط؟')){const unlocked=state.lesson2Unlocked;Object.assign(state,defaults,{lesson2Unlocked:unlocked,completed:{}});save();goScreen(1)}})
  document.querySelector('#returnHome')?.addEventListener('click',()=>goScreen(1))
}
