import './style.css'
import lungsIllustration from './assets/ln.png'
import breathingLessonIllustration from './assets/breathing-lesson.svg'
import lesson1Illustration from './assets/lessn1.png'
import lesson2Illustration from './assets/lessn2.png'
import samiPhoto from './assets/sami-photo.png'
import cityCountryScene from './assets/city-country-scene.svg'
import runnerScene from './assets/runner-scene.svg'
import healthyHabitsScene from './assets/healthy-habits-scene.svg'
import respiratorySystemIllustration from './assets/respiratory-system.svg'

type State = {
  screen: number
  lesson2Unlocked: boolean
  prediction1: string
  prediction2: string
  lesson2Predictions: string[]
  completed: Record<string, boolean>
  normalBreathCount: number
  score: number
  [key: string]: unknown
}

const defaults: State = {
  screen: 1, lesson2Unlocked: false, prediction1: '', prediction2: '',
  lesson2Predictions: [], completed: {}, normalBreathCount: 0, score: 0,
}
let saved: Partial<State> = {}
try { saved = JSON.parse(localStorage.getItem('alyosser-state') || '{}') } catch {}
const state: State = { ...defaults, ...saved, completed: { ...defaults.completed, ...(saved.completed || {}) } }
state.screen = 0
let teacherDiscussionMode = false

const app = document.querySelector<HTMLDivElement>('#app')!
let audioStatusTimer: number | undefined
const screenTitles: Record<number, string> = {
  0:'مرحبًا بك في اليُسر',
  1:'بوابة محور التنفس', 2:'الدّرس الأول: وضعية الانطلاق', 3:'الدّرس الأول: مرحلة التنبؤ',
  4:'الدّرس الأول: لاحِظ – القفص الصدري', 5:'الدّرس الأول: لاحِظ – العدّ',
  6:'الدّرس الأول: فسّر', 7:'الدّرس الثاني: وضعية الانطلاق', 8:'الدّرس الثاني: مرحلة التنبؤ',
  9:'الدّرس الثاني: لاحِظ', 10:'الدّرس الثاني: فسّر', 11:'الأنشطة التقييمية – ج1',
  12:'الأنشطة التقييمية – ج2', 13:'النتيجة النهائية والوسام',
}
const headerAudioIds: Record<number, string> = {
  1:'a02', 2:'a04', 3:'a06', 4:'a11', 5:'a14', 6:'a20', 7:'a22',
  8:'a24', 9:'a26', 10:'a32', 11:'a34', 12:'a38', 13:'a43',
}

type IconName =
  | 'home' | 'volume' | 'rotate' | 'play' | 'pause' | 'expand'
  | 'arrow-left' | 'arrow-right' | 'lock' | 'unlock' | 'wind'
  | 'arrow-up' | 'arrow-down' | 'cigarette' | 'flame' | 'tree'
  | 'window' | 'bed' | 'award' | 'sparkles' | 'check' | 'clock' | 'volume-off'
  | 'dumbbell' | 'person' | 'leaf' | 'eye' | 'eye-off'

const iconShapes: Record<IconName, string> = {
  home: '<path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/>',
  volume: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 2.64-6.36L3 8"/><path d="M3 3v5h5"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  pause: '<path d="M8 5h3v14H8zM15 5h3v14h-3z"/>',
  expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3"/>',
  'arrow-left': '<path d="M19 12H5m7 7-7-7 7-7"/>',
  'arrow-right': '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  unlock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/>',
  wind: '<path d="M3 8h12a3 3 0 1 0-3-3"/><path d="M2 12h17a3 3 0 1 1-3 3"/><path d="M4 16h7"/>',
  'arrow-up': '<path d="M12 19V5m-7 7 7-7 7 7"/>',
  'arrow-down': '<path d="M12 5v14m7-7-7 7-7-7"/>',
  cigarette: '<path d="M3 14h15v4H3z"/><path d="M18 14h2v4h-2m-5-4v4"/><path d="M8 10c-1-1 1-2 0-3m5 3c-1-1 1-2 0-3"/>',
  flame: '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-2-2-3-4-3-7-3 3-6 7-6 11a9 9 0 0 0 9 7Z"/><path d="M12 22a4 4 0 0 0 4-4c0-2-1-3-2-4-1 2-2 2-2 3-1-1-2-2-2-3-1 2-2 3-2 5a4 4 0 0 0 4 3Z"/>',
  tree: '<path d="M12 22V12"/><path d="m12 3 6 7h-3l5 6h-7"/><path d="m12 3-6 7h3l-5 6h7"/>',
  window: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/>',
  bed: '<path d="M3 18v-8m0 4h18v4M3 14V8h7a4 4 0 0 1 4 4v2m0-4h3a4 4 0 0 1 4 4"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="m8.2 13.2-1 8.8 4.8-3 4.8 3-1-8.8"/>',
  sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15ZM5 3l.7 1.3L7 5l-1.3.7L5 7l-.7-1.3L3 5l1.3-.7L5 3Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  dumbbell: '<path d="M6 9v6m12-6v6M3 10v4m18-4v4M6 12h12"/>',
  person: '<circle cx="12" cy="5" r="3"/><path d="M7 21v-4l-2-3 2-5h10l2 5-2 3v4M7 13h10"/>',
  leaf: '<path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-6 10-16Z"/><path d="M4 21c3-5 7-8 12-11"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="m3 3 18 18"/><path d="M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a15.7 15.7 0 0 1-3 3.7M6.2 6.2C3.5 8.1 2 12 2 12s3.6 7 10 7c1 0 2-.2 2.8-.5"/>',
  'volume-off': '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6m0-6-5 6"/>',
}

function icon(name: IconName, size = 20, className = '') {
  return `<svg class="icon shrink-0 text-yosser-teal ${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconShapes[name]}</svg>`
}

function save() { localStorage.setItem('alyosser-state', JSON.stringify(state)) }
type AudioExtension = 'mp3.m4a' | 'mp3' | 'wav' | 'm4a' | 'mp3.mp3'
function audioUrl(id: string, extension: AudioExtension) {
  return `${import.meta.env.BASE_URL}audio/${id}.${extension}`
}
function missingRecording(id: string) {
  showAudioStatus(`التسجيل الصوتي ${id} غير موجود بصيغة قابلة للتشغيل في مجلد public/audio.`)
}
function showAudioStatus(message: string) {
  const status = document.querySelector<HTMLElement>('#audioStatus')
  if (!status) return
  status.textContent = message
  status.hidden = false
  if (audioStatusTimer) window.clearTimeout(audioStatusTimer)
  audioStatusTimer = window.setTimeout(() => { status.hidden = true }, 6000)
}
function stopPromptAudio() {
  promptAudio?.pause()
  promptAudio = null
}
function loadLocalAudio(audio: HTMLAudioElement, id: string, onMissing: () => void) {
  const extensions: AudioExtension[] = ['mp3', 'wav', 'm4a', 'mp3.m4a', 'mp3.mp3']
  let nextExtension = 0
  const loadNext = () => {
    const extension = extensions[nextExtension++]
    if (!extension) {
      onMissing()
      return
    }
    let failed = false
    const retry = () => {
      if (failed) return
      failed = true
      audio.removeEventListener('error', retry)
      loadNext()
    }
    audio.addEventListener('error', retry, { once: true })
    audio.src = audioUrl(id, extension)
    audio.load()
    audio.play().catch(retry)
  }
  loadNext()
}
let promptAudio: HTMLAudioElement | null = null
function playRecording(id: string) {
  stopPromptAudio()
  const audio = new Audio()
  promptAudio = audio
  audio.addEventListener('ended', () => { if (promptAudio === audio) promptAudio = null }, { once: true })
  loadLocalAudio(audio, id, () => {
    if (promptAudio === audio) promptAudio = null
    missingRecording(id)
  })
}
function speaker(_text: string, audioId: string, label='اقرأ بصوت') {
  return `<button class="speaker inline-flex items-center gap-2 rounded-full transition-colors duration-200" type="button" data-audio-id="${audioId}" aria-label="${label}">${icon('volume',18)}<span>${label}</span></button>`
}
function lungs(extra='', illustration=lungsIllustration, alt='رسم توضيحي للرئتين والشعب الهوائية داخل القفص الصدري') {
  return `<div class="lungs ${extra}"><img class="lung-art" src="${illustration}" alt="${alt}"></div>`
}
const sceneVideos: Record<number, { file: string; alt: string }> = {
  2: { file: 'sami-holding - Trim.mp4', alt: 'سامي يحبس أنفاسه ثم يشعر بالحاجة إلى التنفس' },
  4: { file: 'how-we-breathe-inhalatio.mp4', alt: 'فيديو يشرح الشهيق وحركة القفص الصدري' },
  5: { file: 'sami-s-breathing.mp4', alt: 'فيديو عن التنفس أثناء الراحة والجهد' },
  6: { file: 'comment-on-respire - Trim.mp4', alt: 'فيديو تفسيري عن حركة التنفس' },
  7: { file: 'polluted-air.mp4', alt: 'فيديو عن الهواء الملوث والهواء النقي' },
  10: { file: 'four-health.mp4', alt: 'فيديو عن القواعد الصحية للتنفس' },
}
function videoPlayer(title:string, visual:string, caption:string) {
  const scene: Record<string, { src: string; alt: string }> = {
    swimmer: { src: samiPhoto, alt: 'سامي يضع يده على أنفه ويحاول حبس أنفاسه' },
    runner: { src: runnerScene, alt: 'طفل يركض في حديقة خضراء' },
    'city-forest': { src: cityCountryScene, alt: 'مقارنة بين هواء المدينة الملوّث وهواء الريف النقي' },
    healthy: { src: healthyHabitsScene, alt: 'طفل يتنفس هواء غرفة جيدة التهوية قرب الطبيعة' },
  }
  const illustration = scene[visual]
  const breathingImage = visual === 'breathing'
    ? lungs('', respiratorySystemIllustration, 'رسم يوضح مسار الهواء عبر القصبة الهوائية إلى الرئتين')
    : lungs()
  const airLabel = visual === 'breathing' ? `<div class="breath-air-label">${icon('wind',18)}<span>هواء نقي</span></div>` : ''
  const video = sceneVideos[state.screen]
  const mediaContent = video
    ? `<video class="scene-video" src="${import.meta.env.BASE_URL}video/${encodeURIComponent(video.file)}" preload="metadata" playsinline aria-label="${video.alt}"></video>`
    : illustration ? `<img class="scene-art" src="${illustration.src}" alt="${illustration.alt}">` : breathingImage
  return `<section class="media-card"><div class="media-stage ${visual} ${video?'has-video':''}" data-media-stage>${mediaContent}${video?'':airLabel}<div class="stage-caption">${caption}</div></div>
  <div class="media-controls" aria-label="مشغّل ${title}">
    <button type="button" class="icon-btn" data-media-restart title="إعادة التشغيل" aria-label="إعادة التشغيل">${icon('rotate')}</button>
    <button type="button" class="icon-btn" data-media-play title="تشغيل" aria-label="تشغيل">${icon('play')}</button>
    <button type="button" class="icon-btn" data-media-pause title="إيقاف مؤقت" aria-label="إيقاف مؤقت">${icon('pause')}</button>
    <span class="media-time" data-media-time>0:00 / 0:00</span>
    <input class="media-range" type="range" min="0" max="20" value="0" aria-label="شريط التقدم">
    <button type="button" class="icon-btn" data-media-mute title="كتم الصوت" aria-label="كتم الصوت" aria-pressed="false">${icon('volume')}</button>
    <button type="button" class="icon-btn" data-media-full title="ملء الشاشة" aria-label="ملء الشاشة">${icon('expand')}</button>
  </div></section>`
}
function header() {
  const modeLabel = teacherDiscussionMode ? 'إظهار النصوص' : 'عرض المشهد دون نصوص'
  const titleAudioId = headerAudioIds[state.screen] || 'a02'
  return `<header class="topbar backdrop-blur-xl"><button class="home-btn inline-flex items-center gap-2 transition-all duration-200" type="button" id="homeBtn">${icon('home',21)}<b>الرئيسية</b></button>
    <div class="brand"><img class="brand-logo" src="${import.meta.env.BASE_URL}logo.png" alt=""><div class="brand-copy"><strong>اليُسر | Al Yosser</strong><small>${screenTitles[state.screen]}</small></div></div>
    <button class="teacher-mode-btn inline-flex items-center justify-center gap-2 transition-all duration-200" type="button" id="teacherModeBtn" aria-label="${modeLabel}" aria-pressed="${teacherDiscussionMode}" title="${modeLabel}">${icon(teacherDiscussionMode?'eye-off':'eye',19)}<span class="teacher-mode-label">${modeLabel}</span></button>
    <button class="global-speaker transition-colors duration-200" type="button" data-audio-id="${titleAudioId}" title="الاستماع إلى تعليمات الشاشة" aria-label="الاستماع إلى تعليمات الشاشة">${icon('volume',22)}</button></header>`
}
function canNext() {
  if ([3,6,8,10,11,12].includes(state.screen)) return !!state.completed[`screen${state.screen}`]
  return true
}
function footer() {
  const nextLabels:Record<number,string>={2:'التالي: ابدأ التوقّع',4:'التالي: عدّاد التنفس',5:'التالي: فسّر',6:'التالي: القواعد الصحية',7:'التالي: تنبّأ',9:'التالي: فسّر',10:'التالي: التقييم'}
  const backLabel=state.screen===1?'العودة إلى الرئيسية':'العودة'
  return `<footer class="bottombar"><button class="nav-btn back inline-flex items-center justify-center gap-2 transition-all duration-200" type="button" id="backBtn" ${state.screen===1?'disabled':''}>${icon('arrow-right',18)}<span>${backLabel}</span></button>
    ${state.screen===1||state.screen===13?'':`<button class="nav-btn next inline-flex items-center justify-center gap-2 transition-all duration-200" type="button" id="nextBtn" ${canNext()?'':'disabled'}><span>${nextLabels[state.screen]||'التالي'}</span>${icon('arrow-left',18,'text-white')}</button>`}</footer>`
}
function shell(content:string) {
  app.innerHTML=`<div class="app-shell min-h-screen font-arabic ${teacherDiscussionMode?'teacher-discussion':''}">${header()}<div class="audio-status" id="audioStatus" role="status" aria-live="polite" hidden></div><main class="screen mx-auto">${progressTrack()}${content}</main>${footer()}</div>`
  bindGlobal()
}
function progressTrack() {
  const firstLesson = state.screen >= 2 && state.screen <= 6
  const secondLesson = state.screen >= 7 && state.screen <= 10
  if (!firstLesson && !secondLesson) return ''
  const active = firstLesson
    ? (state.screen <= 3 ? 0 : state.screen <= 5 ? 1 : 2)
    : (state.screen <= 8 ? 0 : state.screen === 9 ? 1 : 2)
  const names = ['تنبّأ', 'لاحِظ', 'فسّر']
  return `<nav class="step-track" aria-label="مراحل الدرس ${firstLesson ? 'الأول' : 'الثاني'}">
    <span class="track-title">${firstLesson ? 'الدرس الأول' : 'الدرس الثاني'}</span>
    <div class="track-steps">${names.map((name,index)=>`${index?'<i aria-hidden="true"></i>':''}<span class="track-step ${index===active?'active':index<active?'done':''}" ${index===active?'aria-current="step"':''}><b>${index+1}</b><span>${name}</span></span>`).join('')}</div>
  </nav>`
}
function bindGlobal() {
  document.querySelectorAll<HTMLButtonElement>('[data-audio-id]').forEach(el=>el.addEventListener('click',()=>playRecording(el.dataset.audioId!)))
  document.querySelector<HTMLButtonElement>('#teacherModeBtn')?.addEventListener('click',event=>{
    teacherDiscussionMode=!teacherDiscussionMode
    document.querySelector('.app-shell')?.classList.toggle('teacher-discussion',teacherDiscussionMode)
    const button=event.currentTarget as HTMLButtonElement
    const label=teacherDiscussionMode?'إظهار النصوص':'عرض المشهد دون نصوص'
    button.setAttribute('aria-pressed',String(teacherDiscussionMode))
    button.setAttribute('aria-label',label)
    button.title=label
    button.innerHTML=`${icon(teacherDiscussionMode?'eye-off':'eye',19)}<span class="teacher-mode-label">${label}</span>`
  })
  document.querySelector('#homeBtn')?.addEventListener('click',()=>{if(confirm('هل تريد العودة إلى الشاشة الرئيسية؟')) goScreen(1)})
  document.querySelector('#backBtn')?.addEventListener('click',()=>{if(state.screen>1) goScreen(state.screen-1)})
  document.querySelector('#nextBtn')?.addEventListener('click',()=>{if(canNext()) goScreen(Math.min(13,state.screen+1))})
  document.querySelectorAll<HTMLElement>('[data-media-stage]').forEach(setupMedia)
}
function goScreen(screen:number) {
  stopPromptAudio()
  document.querySelectorAll<HTMLVideoElement>('.scene-video').forEach(video=>video.pause())
  state.screen=screen
  save()
  render()
  window.scrollTo({top:0,behavior:'smooth'})
}
function setupMedia(stage:HTMLElement) {
  const card=stage.closest('.media-card')!, range=card.querySelector<HTMLInputElement>('.media-range')!, time=card.querySelector<HTMLElement>('.media-time')!
  const video=stage.querySelector<HTMLVideoElement>('.scene-video')
  if (!video) return
  const formatTime=(seconds:number)=>`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`
  const update=()=>{
    const duration=Number.isFinite(video.duration)&&video.duration>0?video.duration:0
    range.max=String(Math.ceil(duration))
    range.value=String(Math.min(video.currentTime,duration))
    time.textContent=`${formatTime(video.currentTime||0)} / ${formatTime(duration)}`
  }
  video.addEventListener('loadedmetadata',update)
  video.addEventListener('durationchange',update)
  video.addEventListener('timeupdate',update)
  video.addEventListener('ended',update)
  video.addEventListener('error',()=>showAudioStatus('تعذّر تحميل الفيديو. تحقّق من وجود ملفه في مجلد public/video.'),{once:true})
  card.querySelector('[data-media-play]')?.addEventListener('click',()=>{
    stopPromptAudio()
    video.play().catch(()=>showAudioStatus('تعذّر تشغيل الفيديو على هذا الجهاز.'))
  })
  card.querySelector('[data-media-pause]')?.addEventListener('click',()=>video.pause())
  card.querySelector('[data-media-restart]')?.addEventListener('click',()=>{
    const wasPlaying=!video.paused
    if(video.readyState>0)video.currentTime=0
    if(wasPlaying)video.play().catch(()=>showAudioStatus('تعذّر تشغيل الفيديو على هذا الجهاز.'))
    update()
  })
  card.querySelector('[data-media-mute]')?.addEventListener('click',event=>{
    video.muted=!video.muted
    const button=event.currentTarget as HTMLButtonElement
    const label=video.muted?'تشغيل الصوت':'كتم الصوت'
    button.setAttribute('aria-label',label)
    button.setAttribute('title',label)
    button.setAttribute('aria-pressed',String(video.muted))
    button.innerHTML=icon(video.muted?'volume-off':'volume')
  })
  range.addEventListener('input',()=>{if(video.readyState>0)video.currentTime=Number(range.value)})
  card.querySelector('[data-media-full]')?.addEventListener('click',()=>{if(stage.requestFullscreen)stage.requestFullscreen()})
}
function render() {
  switch (state.screen) {
    case 0: renderCover(); break
    case 1: render1(); break
    case 2: render2(); break
    case 3: render3(); break
    case 4: render4(); break
    case 5: render5(); break
    case 6: render6(); break
    case 7: render7(); break
    case 8: render8(); break
    case 9: render9(); break
    case 10: render10(); break
    case 11: render11(); break
    case 12: render12(); break
    case 13: render13(); break
  }
}

function renderCover() {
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

function render1(){
  shell(`<section class="welcome portal-home">
  <div class="portal-hero">
    <div class="portal-hero-copy"><div class="portal-title">${icon('leaf',20)}<h1>علم الأحياء: التنفس</h1></div><p>اكتشف كيف يتنفس جسمك</p>${speaker('مرحبا بك يا صديقي في محور التنفس! اضغط على الدرس الأول حركات القفص الصدري لتبدأ رحلة الاكتشاف.','a02','صوت ترحيبي')}</div>
    <img class="portal-hero-art" src="${lungsIllustration}" alt="رسم توضيحي للرئتين والقفص الصدري">
  </div>
  <div class="lesson-grid">
    <button class="lesson-card" id="lesson1" type="button"><span class="lesson-number">الدرس 1</span><img class="lesson-icon" src="${lesson1Illustration}" alt="" aria-hidden="true"><strong>حركات القفص الصدري<br>(الشهيق والزفير)</strong><small>تعلم آلية التنفس وحركات الصدر</small><span class="lesson-cta">ابدأ الدرس 1 ${icon('arrow-left',17,'text-white')}</span></button>
    <button class="lesson-card locked ${state.lesson2Unlocked?'unlocked':''}" id="lesson2" type="button"><span class="lock">${icon(state.lesson2Unlocked?'unlock':'lock',26)}</span><span class="lesson-number">الدرس 2</span><img class="lesson-icon" src="${lesson2Illustration}" alt="" aria-hidden="true"><strong>القواعد الصحيّة للتنفس</strong><small>${state.lesson2Unlocked?'الدرس متاح الآن':'كيف نحافظ على سلامة جهازنا التنفسي؟'}</small><span class="lesson-cta">${state.lesson2Unlocked?'ابدأ الدرس 2':'يُفتح بعد إتمام الدرس الأول'}${state.lesson2Unlocked?icon('arrow-left',17,'text-white'):''}</span></button>
  </div></section>`)
  document.querySelector('#lesson1')?.addEventListener('click',()=>{goScreen(2);playRecording('a02')})
  document.querySelector('#lesson2')?.addEventListener('click',()=>{if(state.lesson2Unlocked)goScreen(7);else playRecording('a03')})
}
function render2(){
  shell(`<div class="question-banner"><span>وضعية الانطلاق</span>${speaker('مرحبا يا أصدقاء! انظروا إلى سامي في هذا الفيديو. لقد قرر أن يغلق فمه ويمسك أنفه بيده ليمنع الهواء من الدخول، لكنه شعر بضيق وسارع لفتح فمه.','a05')}</div>
  ${videoPlayer('وضعية الانطلاق','swimmer','سامي يحبس نفسه ثم يفتح فمه')}
  <article class="challenge"><h2>لماذا لا يستطيع سامي البقاء طويلا مغلق الفم والأنف؟</h2>${speaker('لماذا لا يستطيع سامي البقاء طويلا مغلق الفم والأنف؟','a04')}</article>`)
}
function render3(){
  shell(`<div class="question-banner"><span>مرحلة تنبّأ</span>${speaker('توقّع قبل أن تجرّب: ضع يدك على صدرك وتنفس بعمق. ماذا يحدث لصدرك عندما يدخل الهواء إلى جسمك؟ يرتفع صدري، أم ينخفض صدري، أم لا يتحرك؟','a07')}</div>
  <section class="prediction-list"><fieldset><legend>ماذا يحدث للصدر عند دخول الهواء؟</legend>${['يرتفع الصدر','ينخفض الصدر','لا يتحرك الصدر'].map((x,i)=>`<label class="choice"><input type="radio" name="p1" value="${x}" ${state.prediction1===x?'checked':''}><span>${i+1}</span>${x}</label>`).join('')}</fieldset>
  <fieldset><legend>سرعة التنفس بعد الركض؟ ${speaker('حسب توقعك، بعد الركض واللعب، كيف يصبح عدد حركات تنفسك؟ أسرع وأكثر، أم أبطأ وأقل، أم لا يتغير؟','a08','قراءة السؤال الثاني')}</legend>${['أسرع وأكثر','أبطأ وأقل','لا يتغير'].map((x,i)=>`<label class="choice"><input type="radio" name="p2" value="${x}" ${state.prediction2===x?'checked':''}><span>${i+1}</span>${x}</label>`).join('')}</fieldset></section>
  <button class="primary wide" id="confirmPrediction" type="button" ${state.prediction1&&state.prediction2?'':'disabled'}>تأكيد التوقّع</button>`)
  document.querySelectorAll<HTMLInputElement>('input[name="p1"]').forEach(el=>el.addEventListener('change',()=>{state.prediction1=el.value;save();render()}))
  document.querySelectorAll<HTMLInputElement>('input[name="p2"]').forEach(el=>el.addEventListener('change',()=>{state.prediction2=el.value;save();render()}))
  document.querySelector('#confirmPrediction')?.addEventListener('click',()=>{state.completed.screen3=true;save();goScreen(4);playRecording('a09')})
}
function render4(){
  shell(`<div class="question-banner"><span>مرحلة لاحِظ – الج2</span>${speaker('الآن لاحظ جيدًا حركة القفص الصدري والرئتين. اضغط على زر الشهيق، ثم على زر الزفير، وشاهد ماذا يحدث!','a10')}</div>
  ${videoPlayer('القفص الصدري والرئتان','breathing','الشهيق والزفير')}
  <div class="breath-actions"><button class="breath-btn inhale inline-flex items-center justify-center gap-2 transition-all duration-200" id="inhale" type="button">${icon('arrow-up',22,'text-sky-700')}شهيق</button><button class="breath-btn exhale inline-flex items-center justify-center gap-2 transition-all duration-200" id="exhale" type="button">${icon('arrow-down',22,'text-orange-700')}زفير</button></div>
  <div id="breathResult" class="feedback" aria-live="polite">اضغط على زرٍّ لمشاهدة الحركة</div>`)
  const stage=document.querySelector<HTMLElement>('.media-stage')!
  document.querySelector('#inhale')?.addEventListener('click',()=>{stage.classList.add('inhale-state');stage.classList.remove('exhale-state');const t='يدخل الهواء النقي عبر الأنف والفم إلى الرئتين، فيتسع القفص الصدري ويرتفع';document.querySelector('#breathResult')!.textContent=t;playRecording('a12')})
  document.querySelector('#exhale')?.addEventListener('click',()=>{stage.classList.add('exhale-state');stage.classList.remove('inhale-state');const t='يخرج الهواء من الرئتين، فينخفض القفص الصدري ويعود إلى وضعه الطبيعي';document.querySelector('#breathResult')!.textContent=t;playRecording('a13')})
}
function render5(){
  shell(`<div class="question-banner"><span>مرحلة لاحِظ – العدّاد</span>${speaker('اجلس بهدوء، واضغط على زر ابدأ العدّ، واحسب كم مرة يرتفع صدرك خلال دقيقة واحدة','a14')}</div>
  <section class="counter-layout"><div class="timer-card"><img class="counter-child" src="${breathingLessonIllustration}" alt="طفل يتابع حركة تنفسه"><div id="timer">60</div><p>ثانية متبقية</p><button class="primary inline-flex items-center justify-center gap-2" id="startTimer" type="button">${icon('play',18,'text-white')}ابدأ العدّ</button><button class="secondary inline-flex items-center justify-center gap-2" id="stopTimer" type="button">${icon('rotate',18)}إيقاف / إعادة</button></div>
  <div class="comparison-card"><img class="runner-mini" src="${runnerScene}" alt="طفل يركض"><h3>جدول المقارنة</h3><table><tbody><tr><th>الراحة</th><td>15–22 حركة / دقيقة</td></tr><tr><th>الجهد</th><td>أكثر من 30 حركة / دقيقة</td></tr></tbody></table>${speaker('نلاحظ أن عدد حركات التنفس أثناء الراحة يتراوح بين خمس عشرة واثنتين وعشرين حركة في الدقيقة، ويزداد بسرعة عند الركض والقيام بمجهود عضلي.','a16','قارن بين الراحة والجهد')}</div></section>
  ${videoPlayer('طفل يركض ومقارنة التنفس','runner','الركض يزيد عدد حركات التنفس')}`)
  let timer:number|undefined,seconds=60
  const el=document.querySelector<HTMLElement>('#timer')!
  document.querySelector('#startTimer')?.addEventListener('click',()=>{if(timer)clearInterval(timer);seconds=60;el.textContent='60';timer=window.setInterval(()=>{seconds--;el.textContent=String(seconds);if(seconds<=0&&timer){clearInterval(timer);timer=undefined;playRecording('a17')}},1000)})
  document.querySelector('#stopTimer')?.addEventListener('click',()=>{if(timer)clearInterval(timer);timer=undefined;seconds=60;el.textContent='60'})
}
function render6(){
  shell(`<div class="question-banner"><span>مرحلة فسّر</span>${speaker('لقد اكتشفت الحقيقة بنفسك! تتكون الحركة التنفسية من شهيق وزفير؛ فالشهيق يدخل الهواء ويرفع الصدر، والزفير يخرج الهواء ويخفض الصدر. وبذلك يتجدد الهواء باستمرار داخل جسمنا.','a19')}</div>
  ${videoPlayer('فيديو تفسيري للتنفس','breathing','الحقيقة العلمية للشهيق والزفير')}
  <section class="compare"><h3>توقّعك والنتيجة الصحيحة</h3><div><strong>توقّعك:</strong><span>${state.prediction1||'لم يجر اختيار'} — ${state.prediction2||'لم يجر اختيار'}</span></div><div><strong>الصحيح:</strong><span>الصدر يرتفع عند دخول الهواء ويصبح التنفس أسرع بعد الجهد.</span></div></section>
  <section class="drop-activity" data-drop-target="screen6"><h3>أكمِل الاستنتاج بسحب الكلمة المناسبة إلى مكانها الصحيح. ${speaker('أكمل الاستنتاج بسحب الكلمة المناسبة إلى مكانها الصحيح.','a18','تعليمة النشاط')}</h3><div class="fill-sentence"><span class="dropzone" data-answer="الشهيق"></span> يدخل الهواء ويرفع الصدر. <span class="dropzone" data-answer="الزفير"></span> يخرج الهواء ويخفض الصدر.</div><div class="word-bank">${['الشهيق','الزفير'].map(w=>`<button class="drag-word" draggable="true" data-word="${w}" type="button">${w}</button>`).join('')}</div>${retryFeedbackMarkup('screen6')}</section>`)
  setupDropActivity('screen6',['الشهيق','الزفير'],()=>{state.lesson2Unlocked=true;state.completed.screen6=true;save()})
}
function render7(){
  shell(`<div class="question-banner"><span>وضعية الانطلاق</span>${speaker('في المدينة المزدحمة ينتشر دخان السيارات والمصانع، فيسعل أحمد بشدة. أما في الريف بين الأشجار فيتنفس بارتياح وسعادة.','a23')}</div>
  ${videoPlayer('الهواء الملوث والنقي','city-forest','المدينة الملوثة مقابل ريف الهواء النقي')}
  <article class="challenge"><h2>ذهب أحمد من المدينة إلى الريف فقال لأقاربِه: هواء الريف ألطف من هواء المدينة. هل توافقه الرأي؟ ولماذا؟</h2>${speaker('ذهب أحمد من المدينة إلى الريف فقال لأقاربه: هواء الريف ألطف من هواء المدينة. هل توافقه الرأي؟ ولماذا؟','a22')}</article>`)
}
function render8(){
  const cards: Array<{id:string;glyph:IconName;label:string}>=[
    {id:'smoke',glyph:'cigarette',label:'دخان السجائر والمصانع'},
    {id:'kannon',glyph:'flame',label:'الكانون في غرفة مغلقة'},
    {id:'forest',glyph:'tree',label:'هواء الغابة'},
    {id:'windows',glyph:'window',label:'فتح النوافذ'},
  ]
  shell(`<div class="question-banner"><span>مرحلة تنبّأ</span>${speaker('توقّع قبل التجربة: ما الذي يضر بجهازنا التنفسي؟ انقر على البطاقات التي تظن أنها مضرة؛ يمكنك اختيار أكثر من بطاقة.','a24')}</div>
  <section class="harm-grid">${cards.map(({id,glyph,label})=>`<button class="harm-card ${state.lesson2Predictions.includes(id)?'selected':''}" data-harm="${id}" type="button"><span class="harm-icon">${icon(glyph,42)}</span><strong>${label}</strong></button>`).join('')}</section>
  <button class="primary wide" id="confirmPrediction2" type="button" ${state.lesson2Predictions.length?'':'disabled'}>تأكيد التوقّع</button>`)
  document.querySelectorAll<HTMLButtonElement>('[data-harm]').forEach(btn=>btn.addEventListener('click',()=>{const id=btn.dataset.harm!;state.lesson2Predictions=state.lesson2Predictions.includes(id)?state.lesson2Predictions.filter(x=>x!==id):[...state.lesson2Predictions,id];save();render()}))
  document.querySelector('#confirmPrediction2')?.addEventListener('click',()=>{state.completed.screen8=true;save();goScreen(9)})
}
function render9(){
  shell(`<div class="question-banner"><span>مرحلة لاحِظ</span>${speaker('اضغط على كل زر في الأسفل، ولاحظ كيف تتأثر الرئتان بنوعية الهواء.','a25')}</div>
  <div class="lungs-demo">${lungs('demo-lungs')}<div class="air-warning" id="airWarning">اختر عاملًا هوائيًا</div></div>
  <div class="air-actions"><button class="air-btn danger inline-flex items-center justify-center gap-2" data-air="smoke" type="button">${icon('cigarette',22,'text-rose-700')}<span>دخان السجائر والمصانع</span></button><button class="air-btn danger inline-flex items-center justify-center gap-2" data-air="kannon" type="button">${icon('flame',22,'text-rose-700')}<span>الكانون في غرفة مغلقة</span></button><button class="air-btn good inline-flex items-center justify-center gap-2" data-air="forest" type="button">${icon('tree',22,'text-green-700')}<span>فتح النوافذ وهواء الغابة</span></button></div>`)
  document.querySelectorAll<HTMLButtonElement>('[data-air]').forEach(btn=>btn.addEventListener('click',()=>{
    const l=document.querySelector<HTMLElement>('.demo-lungs')!,w=document.querySelector<HTMLElement>('#airWarning')!;l.classList.remove('dirty','clean','danger')
    if(btn.dataset.air==='smoke'){l.classList.add('dirty');const t='انتبه! دخان السجائر والمصانع يلوّث الهواء ويتلف الرئتين.';w.textContent=t;w.className='air-warning danger';playRecording('a27')}
    else if(btn.dataset.air==='kannon'){l.classList.add('danger');const t='خطر شديد! التدفئة بالكانون في غرفة مغلقة تنتج غازا ساما يسبب الاختناق.';w.textContent=t;w.className='air-warning danger';playRecording('a28')}
    else{l.classList.add('clean');const t='رائع! فتح النوافذ صباحا والتنزه في الغابة يوفران هواء نقيا يحافظ على سلامة الرئتين.';w.textContent=t;w.className='air-warning good';playRecording('a29')}
  }))
}
function render10(){
  const names:Record<string,string>={smoke:'دخان السجائر والمصانع',kannon:'الكانون في غرفة مغلقة',forest:'هواء الغابة',windows:'فتح النوافذ'}
  shell(`<div class="prediction-compare"><strong>توقّعك:</strong> ${state.lesson2Predictions.map(id=>names[id]).join('، ')||'لم يجر اختيار'} <span class="inline-flex items-center gap-2">${icon('check',18,'text-green-700')}النتيجة الصحيحة: الابتعاد عن الدخان والكانون والاستفادة من الهواء النقي</span>${speaker('للمحافظة على سلامة جهازنا التنفسي، يجب أن نتجنب التدخين والأماكن الملوثة، وألا نستعمل الكانون في غرفة مغلقة، وأن نجدد هواء الغرف يوميا ونمارس الرياضة.','a31','شرح القواعد الصحية')}</div>
  ${videoPlayer('القواعد الصحية للتنفس','healthy','القواعد الصحية لحماية الجهاز التنفسي')}
  <section class="sort-section"><h3>اسحب كل سلوك وضعه في السلة المناسبة: سلوكات مفيدة أو سلوكات مضرة. ${speaker('اسحب كل سلوك وضعه في السلة المناسبة: سلوكات مفيدة، أو سلوكات مضرة.','a30')}</h3>
  <div class="sort-board"><div class="drop-basket good-basket" data-basket="good"><h4>✅ سلوكات مفيدة</h4></div><div class="behavior-bank">${[['تهوية الغرفة','good'],['ممارسة الرياضة','good'],['التدخين','bad'],['الجلوس قرب الدخان','bad'],['استخدام الكانون بغرفة مغلقة','bad']].map(([w,id])=>`<button class="drag-word" draggable="true" data-word="${w}" data-category="${id}" type="button">${w}</button>`).join('')}</div><div class="drop-basket bad-basket" data-basket="bad"><h4>❌ سلوكات مضرة</h4></div></div>${retryFeedbackMarkup('screen10')}</section>`)
  setupSortActivity()
}
function retryFeedbackMarkup(id:string) {
  return `<div class="activity-feedback" data-retry-feedback="${id}" role="status" aria-live="polite" hidden><span data-retry-message></span><button class="retry-btn" type="button" data-retry="${id}">${icon('rotate',17)}إعادة المحاولة</button></div>`
}
function showRetryFeedback(id:string,message:string,onRetry:()=>void) {
  const feedback=document.querySelector<HTMLElement>(`[data-retry-feedback="${id}"]`)
  const button=feedback?.querySelector<HTMLButtonElement>('[data-retry]')
  if(!feedback||!button)return
  feedback.querySelector<HTMLElement>('[data-retry-message]')!.textContent=message
  feedback.hidden=false
  button.onclick=()=>{feedback.hidden=true;onRetry()}
}
function hideRetryFeedback(id:string) {
  const feedback=document.querySelector<HTMLElement>(`[data-retry-feedback="${id}"]`)
  if(feedback)feedback.hidden=true
}
function setupDropActivity(key:string,answers:string[],onComplete:()=>void){
  const zones=[...document.querySelectorAll<HTMLElement>(`[data-drop-target="${key}"] .dropzone`)]
  const words=[...document.querySelectorAll<HTMLElement>(`[data-drop-target="${key}"] [data-word]`)]
  const bank=document.querySelector<HTMLElement>(`[data-drop-target="${key}"] .word-bank`)!
  const reset=()=>{
    zones.forEach(zone=>{zone.textContent='';zone.classList.remove('filled')})
    bank.append(...words)
  }
  const wrong=()=>showRetryFeedback(key,'ليست هذه الكلمة المناسبة هنا. أعد المحاولة.',reset)
  words.forEach(word=>{
    word.addEventListener('dragstart',e=>e.dataTransfer?.setData('text/plain',word.dataset.word||''))
    word.addEventListener('click',()=>{
      const zone=zones.find(item=>!item.textContent)
      if(!zone)return
      if(zone.dataset.answer!==word.dataset.word){wrong();return}
      place(zone,word.dataset.word!,word)
    })
  })
  zones.forEach(zone=>{
    zone.addEventListener('dragover',e=>e.preventDefault())
    zone.addEventListener('drop',e=>{
      e.preventDefault()
      const name=e.dataTransfer?.getData('text/plain')||''
      const word=words.find(item=>item.dataset.word===name)
      if(!word)return
      if(zone.dataset.answer!==name){wrong();return}
      place(zone,name,word)
    })
  })
  function place(zone:HTMLElement,name:string,word:HTMLElement){
    if(zone.textContent)return
    zone.textContent=name
    zone.classList.add('filled')
    word.remove()
    hideRetryFeedback(key)
    check()
  }
  function check(){if(zones.every((z,i)=>z.textContent===answers[i])){hideRetryFeedback(key);state.completed[key==='screen6'?'screen6':'screen10']=true;onComplete();playRecording(key==='screen6'?'a21':'a33');const b=document.querySelector<HTMLButtonElement>('.nav-btn.next');if(b)b.disabled=false}}
}
function setupSortActivity(){
  let placed=0
  const words=[...document.querySelectorAll<HTMLElement>('[data-word][data-category]')]
  const bank=document.querySelector<HTMLElement>('.behavior-bank')!
  const reset=()=>{
    placed=0
    words.forEach(word=>{word.classList.remove('placed');bank.append(word)})
  }
  words.forEach(word=>{
    word.addEventListener('dragstart',e=>e.dataTransfer?.setData('text/plain',word.dataset.word||''))
    word.addEventListener('click',()=>move(word))
  })
  document.querySelectorAll<HTMLElement>('[data-basket]').forEach(b=>{b.addEventListener('dragover',e=>e.preventDefault());b.addEventListener('drop',e=>{e.preventDefault();const name=e.dataTransfer?.getData('text/plain')||'';const w=words.find(x=>x.dataset.word===name);if(w)move(w,b.dataset.basket!)})})
  function move(word:HTMLElement,chosen?:string){
    const target=chosen||(word.dataset.category==='good'?'good':'bad')
    if((word.dataset.category==='good')!==(target==='good')){
      showRetryFeedback('screen10','هذا السلوك لا يناسب هذه السلة. أعد المحاولة.',reset)
      return
    }
    const basket=document.querySelector<HTMLElement>(`[data-basket="${target}"]`)!
    basket.appendChild(word)
    word.classList.add('placed')
    placed++
    hideRetryFeedback('screen10')
    if(placed===5){state.completed.screen10=true;save();const b=document.querySelector<HTMLButtonElement>('.nav-btn.next');if(b)b.disabled=false;playRecording('a33')}
    else playRecording('a01')
  }
}
function render11(){
  shell(`<section class="assessment"><h2>النشاط الأول: اختر من يحتاج هواءً أكثر</h2>${speaker('السؤال الأول: اختر من يحتاج إلى كمية أكبر من الهواء: العامل الذي يرفع الأثقال، أم الرجل الواقف بهدوء؟ ثم اختر التعليل المناسب.','a35','قراءة السؤال الأول')}
  <div class="person-grid"><button class="person-card" data-person="worker" type="button"><span class="person-icon">${icon('dumbbell',54)}</span><strong>عامل يرفع أثقالاً</strong></button><button class="person-card" data-person="man" type="button"><span class="person-icon">${icon('person',54)}</span><strong>رجل واقف بهدوء</strong></button></div>
  <div class="reason-options"><button type="button" data-reason="wrong">لأنه أقل حركة</button><button type="button" data-reason="right">لأن المجهود العضلي يحتاج هواءً أكثر</button></div>${retryFeedbackMarkup('screen11-q1')}<hr>
  <h2>النشاط الثاني: ضع أسماء أعضاء الجهاز التنفسي</h2>${speaker('السؤال الثاني: اسحب كل اسم من أسماء أعضاء الجهاز التنفسي إلى مكانه الصحيح على الرسم: الأنف، الفم، القصبة الهوائية، الرئتان.','a36','قراءة السؤال الثاني')}
  <section class="organ-drop"><div class="body-outline"><img class="body-art" src="${respiratorySystemIllustration}" alt="رسم لجسم الإنسان يوضح الرئتين والقصبة الهوائية"><div class="mouth">الفم</div><div class="nose">الأنف</div><div class="trachea-label">القصبة</div><div class="lung-label left">الرئتان</div><div class="lung-label right">الرئتان</div></div><div class="organ-targets">${['الأنف','الفم','القصبة الهوائية','الرئتان'].map(w=>`<button class="organ-target" data-organ-answer="${w}" type="button">${w}<span class="target-gap"></span></button>`).join('')}</div></section><div class="organ-bank">${['الأنف','الفم','القصبة الهوائية','الرئتان'].map(w=>`<button class="drag-word organ-word" draggable="true" data-organ-word="${w}" type="button">${w}</button>`).join('')}</div>${retryFeedbackMarkup('screen11-q2')}</section>`)
  let person='',act1=false,act2=false
  document.querySelectorAll<HTMLButtonElement>('[data-person]').forEach(b=>b.addEventListener('click',()=>{
    person=b.dataset.person||''
    document.querySelectorAll('[data-person]').forEach(x=>x.classList.remove('selected'))
    b.classList.add('selected')
    hideRetryFeedback('screen11-q1')
    if(person!=='worker')showRetryFeedback('screen11-q1','العامل الذي يرفع الأثقال يحتاج إلى هواء أكثر. أعد المحاولة.',()=>{
      person=''
      document.querySelectorAll('[data-person]').forEach(x=>x.classList.remove('selected'))
    })
  }))
  document.querySelectorAll<HTMLButtonElement>('[data-reason]').forEach(b=>b.addEventListener('click',()=>{
    if(person==='worker'&&b.dataset.reason==='right'){
      act1=true
      b.classList.add('correct')
      hideRetryFeedback('screen11-q1')
      playRecording('a37')
    }else{
      showRetryFeedback('screen11-q1','اختر العامل الذي يبذل مجهودًا، ثم حدّد التعليل الصحيح.',()=>{
        person=''
        document.querySelectorAll('[data-person]').forEach(x=>x.classList.remove('selected'))
        document.querySelectorAll('[data-reason]').forEach(x=>x.classList.remove('correct'))
      })
    }
    check()
  }))
  let placedOrgans=0
  const organWords=[...document.querySelectorAll<HTMLElement>('[data-organ-word]')]
  const organBank=document.querySelector<HTMLElement>('.organ-bank')!
  const resetOrgans=()=>{
    placedOrgans=0
    act2=false
    document.querySelectorAll<HTMLElement>('[data-organ-answer]').forEach(target=>{
      target.classList.remove('correct')
      target.querySelector('.target-gap')!.textContent=''
    })
    organWords.forEach(word=>organBank.append(word))
  }
  organWords.forEach(word=>{
    word.addEventListener('dragstart',e=>e.dataTransfer?.setData('text/plain',word.dataset.organWord||''))
    word.addEventListener('click',()=>{
      const target=document.querySelector<HTMLElement>(`[data-organ-answer="${word.dataset.organWord}"]`)
      if(target){target.classList.add('correct');target.querySelector('.target-gap')!.textContent=word.dataset.organWord||'';word.remove();placedOrgans++;hideRetryFeedback('screen11-q2');checkOrgan()}
    })
  })
  document.querySelectorAll<HTMLElement>('[data-organ-answer]').forEach(target=>{
    target.addEventListener('dragover',e=>e.preventDefault())
    target.addEventListener('drop',e=>{
      e.preventDefault()
      const name=e.dataTransfer?.getData('text/plain')||''
      if(name&&name!==target.dataset.organAnswer){
        showRetryFeedback('screen11-q2','هذا العضو لا يناسب الموضع المحدد. أعد المحاولة.',resetOrgans)
      }else if(name===target.dataset.organAnswer){
        target.classList.add('correct');target.querySelector('.target-gap')!.textContent=name
        document.querySelector(`[data-organ-word="${name}"]`)?.remove();placedOrgans++;checkOrgan()
        hideRetryFeedback('screen11-q2')
      }
    })
  })
  function checkOrgan(){if(placedOrgans===4){act2=true;playRecording('a01');check()}}
  function check(){if(act1&&act2){state.completed.screen11=true;save();const n=document.querySelector<HTMLButtonElement>('.nav-btn.next');if(n)n.disabled=false}}
}
function render12(){
  shell(`<section class="assessment"><h2>النشاط الثالث: أصحح الخطأ</h2>${speaker('السؤال الثالث: انقر على الكلمة الخاطئة في كل جملة وأصلحها.','a39','قراءة النشاط الثالث')}
  <div class="correction">
    <div class="correction-question" data-fix-question="daily"><p>نجدّد هواء الغرف <button class="wrong-word" type="button">أسبوعيا</button></p><div class="word-options"><button type="button" data-fix="good">يوميا</button><button type="button" data-fix="bad">أسبوعيا</button></div>${retryFeedbackMarkup('screen12-daily')}</div>
    <div class="correction-question" data-fix-question="breath"><p>الحركة التنفسية تتكون من الحبس و <button class="wrong-word" type="button">الزفير</button></p><div class="word-options"><button type="button" data-fix="good">الشهيق</button><button type="button" data-fix="bad">الزفير</button></div>${retryFeedbackMarkup('screen12-breath')}</div>
  </div><hr>
  <h2>النشاط الرابع: حدّد الخطر واختر التصرف السليم</h2>${speaker('السؤال الرابع: انقر على موضع الخطر في الصورة، ثم اختر التصرف السليم لحماية الطفل النائم.','a40','قراءة النشاط الرابع')}
  <div class="danger-room"><div class="bed">${icon('bed',72)}<span>طفل نائم</span></div><button class="kannon-hotspot" data-danger type="button" aria-label="الكانون قرب السرير">${icon('flame',38,'text-orange-700')}</button><span class="window-room">${icon('window',48,'text-sky-700')}</span></div><div class="danger-options"><button type="button" data-danger-answer="wrong">ترك الكانون كما هو</button><button type="button" data-danger-answer="right">إخراج الكانون وتهوية الغرفة</button></div>${retryFeedbackMarkup('screen12-danger')}</section>`)
  const fixed=new Set<string>()
  let danger=false,act4=false
  document.querySelectorAll<HTMLButtonElement>('[data-fix]').forEach(button=>button.addEventListener('click',()=>{
    const question=button.closest<HTMLElement>('[data-fix-question]')!
    const id=question.dataset.fixQuestion!
    if(fixed.has(id))return
    if(button.dataset.fix==='good'){
      fixed.add(id)
      question.querySelector<HTMLButtonElement>('.wrong-word')!.textContent=button.textContent
      button.classList.add('correct')
      hideRetryFeedback(`screen12-${id}`)
      playRecording('a01')
    }else{
      showRetryFeedback(`screen12-${id}`,'هذه ليست الكلمة الصحيحة. أعد المحاولة.',()=>{
        question.querySelector<HTMLButtonElement>('.wrong-word')!.textContent=id==='daily'?'أسبوعيا':'الزفير'
        question.querySelectorAll('[data-fix]').forEach(option=>option.classList.remove('correct'))
        fixed.delete(id)
      })
    }
    check()
  }))
  document.querySelector('[data-danger]')?.addEventListener('click',()=>{
    danger=true
    document.querySelector('[data-danger]')?.classList.add('selected')
    hideRetryFeedback('screen12-danger')
    playRecording('a41')
  })
  document.querySelectorAll<HTMLButtonElement>('[data-danger-answer]').forEach(button=>button.addEventListener('click',()=>{
    if(danger&&button.dataset.dangerAnswer==='right'){
      act4=true
      button.classList.add('correct')
      hideRetryFeedback('screen12-danger')
      playRecording('a42')
    }else{
      showRetryFeedback('screen12-danger','انقر على الكانون قرب السرير ثم اختر التصرف السليم.',()=>{
        danger=false
        act4=false
        document.querySelector('[data-danger]')?.classList.remove('selected')
        document.querySelectorAll('[data-danger-answer]').forEach(option=>option.classList.remove('correct'))
      })
    }
    check()
  }))
  function check(){if(fixed.size===2&&act4){state.completed.screen12=true;save();const n=document.querySelector<HTMLButtonElement>('.nav-btn.next');if(n)n.disabled=false}}
}
function render13(){
  const score=Math.min(10,(state.completed.screen6?2:0)+(state.completed.screen10?2:0)+(state.completed.screen11?3:0)+(state.completed.screen12?3:0))
  state.score=score;save()
  shell(`<section class="result"><div class="confetti" aria-hidden="true">${icon('sparkles',38,'text-amber-500')}</div><div class="medal">${icon('award',104,'text-amber-500')}</div><h1>بطل الإيقاظ العلمي – محور التنفس</h1><p class="score">${score} <small>/ 10</small></p><p class="result-message">${score>=8?'عمل رائع! فهمت حركات التنفس والقواعد الصحية.':score>=5?'جيد! تحتاج إلى مراجعة بسيطة.':'أعد المحاولة وشاهد الأنشطة مرة أخرى.'}</p><div class="result-actions"><button class="primary inline-flex items-center justify-center gap-2" id="restartAxis" type="button">${icon('rotate',18,'text-white')}إعادة المحور</button><button class="secondary inline-flex items-center justify-center gap-2" id="returnHome" type="button">${icon('home',18)}العودة إلى الرئيسية</button></div></section>`)
  document.querySelector('#restartAxis')?.addEventListener('click',()=>{if(confirm('هل تريد إعادة المحور وتصفير النقاط؟')){const unlocked=state.lesson2Unlocked;Object.assign(state,defaults,{lesson2Unlocked:unlocked,completed:{}});save();goScreen(1)}})
  document.querySelector('#returnHome')?.addEventListener('click',()=>goScreen(1))
}

render()
