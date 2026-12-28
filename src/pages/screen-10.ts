import type { PageContext } from './types'

export function renderScreen10(ctx: PageContext) {
  const { state, shell, speaker, videoPlayer, retryFeedbackMarkup, setupSortActivity } = ctx
  const names:Record<string,string>={smoke:'دخان السجائر والمصانع',kannon:'الكانون في غرفة مغلقة',forest:'هواء الغابة',windows:'فتح النوافذ'}
  const predictedHarmful = state.lesson2Predictions
  const predictionCorrect = predictedHarmful.length === 2 && predictedHarmful.includes('smoke') && predictedHarmful.includes('kannon')
  const predictionStatus = predictedHarmful.length === 0 ? 'pending' : predictionCorrect ? 'correct' : 'incorrect'
  shell(`<div class="prediction-compare"><div class="prediction-judgment ${predictionStatus}"><strong>توقّعك:</strong><span>${predictedHarmful.map(id=>names[id]).join('، ')||'لم يجر اختيار'}</span>${predictionStatus === 'pending' ? '' : `<b aria-label="${predictionCorrect?'توقع صحيح':'توقع غير صحيح'}">${predictionCorrect?'✓':'✖'}</b>`}</div><div class="prediction-answer"><strong>النتيجة الصحيحة:</strong><span>الابتعاد عن الدخان والكانون والاستفادة من الهواء النقي</span></div>${speaker('للمحافظة على سلامة جهازنا التنفسي، يجب أن نتجنب التدخين والأماكن الملوثة، وألا نستعمل الكانون في غرفة مغلقة، وأن نجدد هواء الغرف يوميا ونمارس الرياضة.','a31','شرح القواعد الصحية')}</div>
  ${videoPlayer('القواعد الصحية للتنفس','healthy','القواعد الصحية لحماية الجهاز التنفسي')}
  <section class="sort-section"><h3>اسحب كل سلوك وضعه في السلة المناسبة: سلوكات مفيدة أو سلوكات مضرة. ${speaker('اسحب كل سلوك وضعه في السلة المناسبة: سلوكات مفيدة، أو سلوكات مضرة.','a30')}</h3>
  <div class="sort-board"><div class="drop-basket good-basket" data-basket="good"><h4>✅ سلوكات مفيدة</h4></div><div class="behavior-bank">${[['تهوية الغرفة','good'],['ممارسة الرياضة','good'],['التدخين','bad'],['الجلوس قرب الدخان','bad'],['استخدام الكانون بغرفة مغلقة','bad']].map(([w,id])=>`<button class="drag-word" draggable="true" data-word="${w}" data-category="${id}" type="button">${w}</button>`).join('')}</div><div class="drop-basket bad-basket" data-basket="bad"><h4>❌ سلوكات مضرة</h4></div></div>${retryFeedbackMarkup('screen10')}</section>`)
  setupSortActivity()
}
