import type { PageContext } from './types'

export function renderScreen0(ctx: PageContext) {
  const { app, icon, goScreen } = ctx
  const { lungsIllustration } = ctx.assets
  app.innerHTML=`<main class="cover-page" dir="rtl">
    <div class="cover-glow cover-glow-one" aria-hidden="true"></div>
    <div class="cover-glow cover-glow-two" aria-hidden="true"></div>
    <section class="cover-panel">
      <div class="cover-copy">
        <span class="cover-badge">${icon('sparkles',17)} الإيقاظ العلمي · السنة الثالثة ابتدائي</span>
        <div class="cover-title"><img class="cover-logo" src="${import.meta.env.BASE_URL}logo.png" alt=""><h1>اليُسر <span>| Al Yosser</span></h1></div>
        <h2>مرحبًا يا صديقي!</h2>
        <p>هيا نبدأ رحلة ممتعة لاكتشاف كيف يتنفس جسمنا، خطوةً خطوة.</p>
        <div class="cover-steps" aria-label="مراحل التعلم"><span>تنبّأ</span><i></i><span>لاحِظ</span><i></i><span>فسّر</span></div>
        <button class="cover-start inline-flex items-center justify-center gap-3 transition-all duration-200" id="enterApp" type="button">ابدأ الرحلة ${icon('arrow-left',21,'text-white')}</button>
      </div>
      <div class="cover-art">
        <div class="cover-art-orbit" aria-hidden="true"></div>
        <img src="${lungsIllustration}" alt="رسم توضيحي للرئتين والجهاز التنفسي">
        <span class="cover-leaf cover-leaf-one" aria-hidden="true">${icon('leaf',26,'text-green-700')}</span>
        <span class="cover-leaf cover-leaf-two" aria-hidden="true">${icon('wind',24,'text-yosser-teal')}</span>
      </div>
    </section>
  </main>`
  document.querySelector<HTMLButtonElement>('#enterApp')?.addEventListener('click',()=>{
    goScreen(1)
  })
}
