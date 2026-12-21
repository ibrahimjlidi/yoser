import type { PageContext } from './types'

export function renderScreen10(ctx: PageContext) {
  const { state, shell, speaker, icon, videoPlayer, retryFeedbackMarkup, setupSortActivity } = ctx
  const names:Record<string,string>={smoke:'دخان السجائر والمصانع',kannon:'الكانون في غرفة مغلقة',forest:'هواء الغابة',windows:'فتح النوافذ'}
  shell(`<div class="prediction-compare"><strong>توقّعك:</strong> ${state.lesson2Predictions.map(id=>names[id]).join('، ')||'لم يجر اختيار'} <span class="inline-flex items-center gap-2">${icon('check',18,'text-green-700')}النتيجة الصحيحة: الابتعاد عن الدخان والكانون والاستفادة من الهواء النقي</span>${speaker('للمحافظة على سلامة جهازنا التنفسي، يجب أن نتجنب التدخين والأماكن الملوثة، وألا نستعمل الكانون في غرفة مغلقة، وأن نجدد هواء الغرف يوميا ونمارس الرياضة.','a31','شرح القواعد الصحية')}</div>
  ${videoPlayer('القواعد الصحية للتنفس','healthy','القواعد الصحية لحماية الجهاز التنفسي')}
  <section class="sort-section"><h3>اسحب كل سلوك وضعه في السلة المناسبة: سلوكات مفيدة أو سلوكات مضرة. ${speaker('اسحب كل سلوك وضعه في السلة المناسبة: سلوكات مفيدة، أو سلوكات مضرة.','a30')}</h3>
  <div class="sort-board"><div class="drop-basket good-basket" data-basket="good"><h4>✅ سلوكات مفيدة</h4></div><div class="behavior-bank">${[['تهوية الغرفة','good'],['ممارسة الرياضة','good'],['التدخين','bad'],['الجلوس قرب الدخان','bad'],['استخدام الكانون بغرفة مغلقة','bad']].map(([w,id])=>`<button class="drag-word" draggable="true" data-word="${w}" data-category="${id}" type="button">${w}</button>`).join('')}</div><div class="drop-basket bad-basket" data-basket="bad"><h4>❌ سلوكات مضرة</h4></div></div>${retryFeedbackMarkup('screen10')}</section>`)
  setupSortActivity()
}
