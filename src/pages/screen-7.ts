import type { PageContext } from './types'

export function renderScreen7(ctx: PageContext) {
  const { shell, speaker, videoPlayer } = ctx
  shell(`<div class="question-banner"><span>وضعية الانطلاق</span>${speaker('في المدينة المزدحمة ينتشر دخان السيارات والمصانع، فيسعل أحمد بشدة. أما في الريف بين الأشجار فيتنفس بارتياح وسعادة.','a23')}</div>
  ${videoPlayer('الهواء الملوث والنقي','city-forest','المدينة الملوثة مقابل ريف الهواء النقي')}
  <article class="challenge"><h2>ذهب أحمد من المدينة إلى الريف فقال لأقاربِه: هواء الريف ألطف من هواء المدينة. هل توافقه الرأي؟ ولماذا؟</h2>${speaker('ذهب أحمد من المدينة إلى الريف فقال لأقاربه: هواء الريف ألطف من هواء المدينة. هل توافقه الرأي؟ ولماذا؟','a22')}</article>`)
}
