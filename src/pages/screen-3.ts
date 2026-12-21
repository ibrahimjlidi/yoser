import type { PageContext } from './types'
import runningQuestionImage from '../assets/question-running.png'
import breathingQuestionImage from '../assets/question-breathing.png'

export function renderScreen3(ctx: PageContext) {
  const { state, shell, speaker, playRecording, save, goScreen, render } = ctx
  shell(`<div class="question-banner"><span>مرحلة تنبّأ</span>${speaker('توقّع قبل أن تجرّب: ضع يدك على صدرك وتنفس بعمق. ماذا يحدث لصدرك عندما يدخل الهواء إلى جسمك؟ يرتفع صدري، أم ينخفض صدري، أم لا يتحرك؟','a07')}</div>
  <section class="prediction-list"><fieldset><legend><img class="prediction-question-image" src="${breathingQuestionImage}" alt="طفل يتنفس بعمق"><span>ماذا يحدث للصدر عند دخول الهواء؟</span></legend>${['يرتفع الصدر','ينخفض الصدر','لا يتحرك الصدر'].map((x,i)=>`<label class="choice"><input type="radio" name="p1" value="${x}" ${state.prediction1===x?'checked':''}><span>${i+1}</span>${x}</label>`).join('')}</fieldset>
  <fieldset><legend><img class="prediction-question-image" src="${runningQuestionImage}" alt="طفل يركض"><span>سرعة التنفس بعد الركض؟</span>${speaker('حسب توقعك، بعد الركض واللعب، كيف يصبح عدد حركات تنفسك؟ أسرع وأكثر، أم أبطأ وأقل، أم لا يتغير؟','a08','قراءة السؤال الثاني')}</legend>${['أسرع وأكثر','أبطأ وأقل','لا يتغير'].map((x,i)=>`<label class="choice"><input type="radio" name="p2" value="${x}" ${state.prediction2===x?'checked':''}><span>${i+1}</span>${x}</label>`).join('')}</fieldset></section>
  <button class="primary wide" id="confirmPrediction" type="button" ${state.prediction1&&state.prediction2?'':'disabled'}>تأكيد التوقّع</button>`)
  document.querySelectorAll<HTMLInputElement>('input[name="p1"]').forEach(el=>el.addEventListener('change',()=>{state.prediction1=el.value;save();render()}))
  document.querySelectorAll<HTMLInputElement>('input[name="p2"]').forEach(el=>el.addEventListener('change',()=>{state.prediction2=el.value;save();render()}))
  document.querySelector('#confirmPrediction')?.addEventListener('click',()=>{state.completed.screen3=true;save();goScreen(4);playRecording('a09')})
}
