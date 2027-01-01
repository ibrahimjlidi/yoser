import './style.css'
import lungsIllustration from './assets/ln.png'
import countIllustration from './assets/count.png'
import lesson1Illustration from './assets/lessn1.png'
import lesson2Illustration from './assets/lessn2.png'
import samiPhoto from './assets/sami-photo.png'
import cityCountryScene from './assets/city-country-scene.svg'
import runnerScene from './assets/run.png'
import cigaretteFactoryIllustration from './assets/two.png'
import kanounIllustration from './assets/four.png'
import forestIllustration from './assets/three.png'
import openWindowIllustration from './assets/one.png'
import workerIllustration from './assets/worker.png'
import restingManIllustration from './assets/no-wrker.png'
import healthyHabitsScene from './assets/healthy-habits-scene.svg'
import respiratorySystemIllustration from './assets/respiratory-system.svg'
import respiratoryBoyIllustration from './assets/respiratory-boy.png'
import kanounBedroomIllustration from './assets/danger-kanoun-bedroom.png'
import awardIllustration from './assets/win.png'
import exhaleIllustration from './assets/zafir.png'
import inhaleIllustration from './assets/chahi9.png'
import expandedChestIllustration from './assets/big.png'
import airEntryIllustration from './assets/free.png'
import activityImage1 from './assets/1.png'
import activityImage2 from './assets/2.png'
import activityImage3 from './assets/3.png'
import activityImage4 from './assets/4.jpeg'
import activityImage5 from './assets/5.png'
import activityImage6 from './assets/6.png'
import question1Image from './assets/question1.png'
import question1SecondImage from './assets/question1-2.png'
import question3Image from './assets/question3.png'
import question4Image from './assets/question4.png'
import question23Image from './assets/question23.png'
import questionBreathingIllustration from './assets/question-breathing.png'
import questionRunningImage from './assets/question-running.png'
import review12CleanAirImage from './assets/review12-clean-air.png'
import type { IconName, PageContext, State } from './pages/types'
import { renderScreen0 } from './pages/screen-0'
import { renderScreen1 } from './pages/screen-1'
import { renderScreen2 } from './pages/screen-2'
import { renderScreen3 } from './pages/screen-3'
import { renderScreen4 } from './pages/screen-4'
import { renderScreen5 } from './pages/screen-5'
import { renderScreen6 } from './pages/screen-6'
import { renderScreen7 } from './pages/screen-7'
import { renderScreen8 } from './pages/screen-8'
import { renderScreen9 } from './pages/screen-9'
import { renderScreen10 } from './pages/screen-10'
import { renderScreen11 } from './pages/screen-11'
import { renderScreen12 } from './pages/screen-12'
import { renderScreen13 } from './pages/screen-13'
import { renderScreen14 } from './pages/screen-14'
import { renderScreen15 } from './pages/screen-15'
import { renderScreen16 } from './pages/screen-16'
import { renderScreen17 } from './pages/screen-17'
import { renderScreen18 } from './pages/screen-18'
import { renderScreen19 } from './pages/screen-19'
import { renderScreen20 } from './pages/screen-20'
import { renderScreen21 } from './pages/screen-21'
import { renderScreen22 } from './pages/screen-22'
import { renderScreen23 } from './pages/screen-23'
import { renderScreen24 } from './pages/screen-24'
import { renderScreen25 } from './pages/screen-25'
import { renderScreen26 } from './pages/screen-26'
import { renderScreen27 } from './pages/screen-27'
import { renderScreen28 } from './pages/screen-28'
import { renderScreen29 } from './pages/screen-29'

const defaults: State = {
  screen: 1, lesson2Unlocked: false, prediction1: '', prediction2: '',
  lesson2Predictions: [], completed: {}, reviewAnswers: {}, review13Answers: {}, review13Responses: {}, review13Version: 0, activity12Answers: {}, normalBreathCount: 0, score: 0,
}
localStorage.removeItem('alyosser-state')
const state: State = {
  ...defaults,
  lesson2Predictions: [...defaults.lesson2Predictions],
  completed: { ...defaults.completed },
  reviewAnswers: { ...defaults.reviewAnswers },
  review13Answers: { ...defaults.review13Answers },
  review13Responses: { ...defaults.review13Responses },
  activity12Answers: { ...defaults.activity12Answers },
}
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
  12:'الأنشطة التقييمية – ج2', 13:'الأنشطة التقييمية – ج3', 14:'الأنشطة التقييمية – ج4',
  15:'النتيجة النهائية والوسام',
  16:'مراجعة درس التنفس – السؤال 1',
  17:'مراجعة درس التنفس – السؤال 2',
  18:'مراجعة درس التنفس – السؤال 3',
  19:'مراجعة درس التنفس – السؤال 4',
  20:'مراجعة درس التنفس – السؤال 5',
  21:'مراجعة درس التنفس – السؤال 6',
  22:'مراجعة درس التنفس – السؤال 7',
  23:'مراجعة درس التنفس – السؤال 8',
  24:'مراجعة درس التنفس – السؤال 9',
  25:'مراجعة درس التنفس – السؤال 10',
  26:'مراجعة درس التنفس – السؤال 11',
  27:'مراجعة درس التنفس – السؤال 12',
  28:'مراجعة درس التنفس – السؤال 13',
  29:'رسالة شكر – نهاية المراجعة',
}
const headerAudioIds: Record<number, string> = {
  1:'a02', 2:'a04', 3:'a06', 4:'a11', 5:'a14', 6:'a20', 7:'a22',
  8:'a24', 9:'a26', 10:'a32', 11:'a34', 12:'a38', 15:'a43',
}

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
  promptAudioGeneration++
  promptAudio?.pause()
  promptAudio?.removeAttribute('src')
  promptAudio?.load()
  promptAudio = null
  promptAudioId = null
}
function loadLocalAudio(audio: HTMLAudioElement, id: string, isCurrent: () => boolean, onMissing: () => void, onLoaded?: (audio: HTMLAudioElement) => void, onPlaybackBlocked?: () => void) {
  const extensions: AudioExtension[] = ['mp3', 'wav', 'm4a', 'mp3.m4a', 'mp3.mp3']
  let nextExtension = 0
  const loadNext = () => {
    if (!isCurrent()) return
    const extension = extensions[nextExtension++]
    if (!extension) {
      onMissing()
      return
    }
    let failed = false
    const loaded = () => {
      if (isCurrent()) onLoaded?.(audio)
    }
    const retry = () => {
      if (failed) return
      failed = true
      audio.removeEventListener('error', retry)
      audio.removeEventListener('loadedmetadata', loaded)
      if (!isCurrent()) return
      loadNext()
    }
    audio.addEventListener('error', retry, { once: true })
    audio.addEventListener('loadedmetadata', loaded, { once: true })
    audio.src = audioUrl(id, extension)
    audio.load()
    audio.play().catch(error => {
      if (!isCurrent()) return
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        onPlaybackBlocked?.()
        return
      }
      retry()
    })
  }
  loadNext()
}
function alignVideoToAudio(video: HTMLVideoElement, audio: HTMLAudioElement) {
  if (!Number.isFinite(video.duration) || video.duration <= 0 || !Number.isFinite(audio.duration) || audio.duration <= 0) return
  const videoRate = video.duration / audio.duration
  video.playbackRate = videoRate
  const alignedVideoTime = audio.currentTime * videoRate
  if (Math.abs(video.currentTime - alignedVideoTime) > 0.25) video.currentTime = alignedVideoTime
}
let promptAudio: HTMLAudioElement | null = null
let promptAudioId: string | null = null
let promptAudioGeneration = 0
function playRecording(id: string, keepVideo?: HTMLVideoElement, syncVideo?: HTMLVideoElement, onEnded?: () => void) {
  document.querySelectorAll<HTMLVideoElement>('.scene-video').forEach(video => {
    if (video !== keepVideo) video.pause()
  })
  stopPromptAudio()
  const generation = promptAudioGeneration
  const audio = new Audio()
  promptAudio = audio
  promptAudioId = id
  audio.addEventListener('ended', () => {
    if (promptAudio !== audio) return
    if (syncVideo && !syncVideo.ended) {
      syncVideo.pause()
      if (Number.isFinite(syncVideo.duration)) syncVideo.currentTime = syncVideo.duration
    }
    promptAudio = null
    promptAudioId = null
    onEnded?.()
  }, { once: true })
  loadLocalAudio(
    audio,
    id,
    () => promptAudio === audio && promptAudioGeneration === generation,
    () => {
      if (promptAudio === audio) {
        promptAudio = null
        promptAudioId = null
      }
      onEnded?.()
      missingRecording(id)
    },
    loadedAudio => {
      if (syncVideo) alignVideoToAudio(syncVideo, loadedAudio)
    },
    () => {
      syncVideo?.pause()
      showAudioStatus('حظر المتصفح تشغيل الصوت. اضغط زر التشغيل مرة أخرى أو تحقّق من إعدادات الصوت في الهاتف.')
      onEnded?.()
      if (onEnded) showAudioStatus('حظر المتصفح تشغيل الصوت. اضغط زر التشغيل مرة أخرى أو تحقّق من إعدادات الصوت في الهاتف.')
    },
  )
  if (syncVideo) {
    audio.addEventListener('timeupdate', () => {
      if (promptAudio !== audio || audio.paused || syncVideo.paused || syncVideo.ended || !Number.isFinite(syncVideo.duration) || !Number.isFinite(audio.duration) || audio.duration <= 0) return
      const videoRate = syncVideo.duration / audio.duration
      const alignedVideoTime = audio.currentTime * videoRate
      if (Math.abs(syncVideo.currentTime - alignedVideoTime) > 0.35) syncVideo.currentTime = alignedVideoTime
    })
  }
}
function startVideoWithNarration(video: HTMLVideoElement, narrationId: string, restart = false) {
  if (restart || video.ended) video.currentTime = 0
  video.playbackRate = 1
  playRecording(narrationId, video, video)
  const videoPlayback = video.play()
  videoPlayback.catch(() => {
    if (promptAudioId === narrationId) stopPromptAudio()
    showAudioStatus('تعذّر تشغيل الفيديو على هذا الجهاز.')
  })
}
function speaker(_text: string, audioId: string, label='اقرأ بصوت') {
  return `<button class="speaker inline-flex items-center gap-2 rounded-full transition-colors duration-200" type="button" data-audio-id="${audioId}" aria-label="${label}">${icon('volume',18)}<span>${label}</span></button>`
}
function lungs(extra='', illustration=lungsIllustration, alt='رسم توضيحي للرئتين والشعب الهوائية داخل القفص الصدري') {
  return `<div class="lungs ${extra}"><img class="lung-art" src="${illustration}" alt="${alt}"></div>`
}
const sceneVideos: Record<number, { file: string; alt: string; narrationId?: string }> = {
  2: { file: 'sami-holding - Trim.mp4', alt: 'سامي يحبس أنفاسه ثم يشعر بالحاجة إلى التنفس', narrationId: 'a05' },
  4: { file: 'how-we-breathe-inhalatio.mp4', alt: 'فيديو يشرح الشهيق وحركة القفص الصدري', narrationId: 'a10' },
  5: { file: 'sami-s-breathing.mp4', alt: 'فيديو عن التنفس أثناء الراحة والجهد', narrationId: 'ex' },
  6: { file: 'comment-on-respire - Trim.mp4', alt: 'فيديو تفسيري عن حركة التنفس', narrationId: 'a19' },
  7: { file: 'polluted.mp4', alt: 'فيديو عن الهواء الملوث والهواء النقي', narrationId: 'a23' },
  10: { file: 'four-health.mp4', alt: 'فيديو عن القواعد الصحية للتنفس', narrationId: 'a31' },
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
    ? `<video class="scene-video" src="${import.meta.env.BASE_URL}video/${encodeURIComponent(video.file)}" preload="metadata" playsinline aria-label="${video.alt}"${video.narrationId ? ` data-narration-audio="${video.narrationId}"` : ''}></video>`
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
  const titleAudioId = headerAudioIds[state.screen]
  const audioLabel = titleAudioId ? 'الاستماع إلى تعليمات الشاشة' : 'التسجيل الصوتي لهذه الشاشة غير متوفر'
  return `<header class="topbar backdrop-blur-xl"><button class="home-btn inline-flex items-center gap-2 transition-all duration-200" type="button" id="homeBtn">${icon('home',21)}<b>الرئيسية</b></button>
    <div class="brand"><img class="brand-logo" src="${import.meta.env.BASE_URL}logo.png" alt=""><div class="brand-copy"><strong>اليُسر | Al Yosser</strong><small>${screenTitles[state.screen]}</small></div></div>
    <button class="teacher-mode-btn inline-flex items-center justify-center gap-2 transition-all duration-200" type="button" id="teacherModeBtn" aria-label="${modeLabel}" aria-pressed="${teacherDiscussionMode}" title="${modeLabel}">${icon(teacherDiscussionMode?'eye-off':'eye',19)}<span class="teacher-mode-label">${modeLabel}</span></button>
    <button class="global-speaker transition-colors duration-200" type="button" ${titleAudioId ? `data-audio-id="${titleAudioId}"` : 'disabled'} title="${audioLabel}" aria-label="${audioLabel}">${icon('volume',22)}</button></header>`
}
function canNext() {
  if (state.screen === 13) return !!state.completed.screen12Activity5Safe && !!state.completed.screen12Activity5
  if (state.screen === 14) return !!state.completed.screen12Activity6
  if (state.screen >= 16 && state.screen <= 28) return !!state.review13Answers[`q${state.screen - 15}`]
  if ([3,6,8,10,11,12].includes(state.screen)) return !!state.completed[`screen${state.screen}`]
  return true
}
function footer() {
  const nextLabels:Record<number,string>={2:'التالي: ابدأ التوقّع',4:'التالي: عدّاد التنفس',5:'التالي: فسّر',6:'التالي: القواعد الصحية',7:'التالي: تنبّأ',9:'التالي: فسّر',10:'التالي: التقييم',11:'التالي: النشاط الثالث والرابع',12:'التالي: النشاط الخامس والسادس',13:'التالي: النشاط السابع',14:'التالي: النتيجة',16:'السؤال التالي',17:'السؤال التالي',18:'السؤال التالي',19:'السؤال التالي',20:'السؤال التالي',21:'السؤال التالي',22:'السؤال التالي',23:'السؤال التالي',24:'السؤال التالي',25:'السؤال التالي',26:'السؤال التالي',27:'السؤال التالي',28:'التالي: رسالة الشكر',29:'العودة إلى بوابة الدروس'}
  const backLabel=state.screen===1||state.screen===16?'العودة إلى الرئيسية':'العودة'
  return `<footer class="bottombar"><button class="nav-btn back inline-flex items-center justify-center gap-2 transition-all duration-200" type="button" id="backBtn" ${state.screen===1?'disabled':''}>${icon('arrow-right',18)}<span>${backLabel}</span></button>
    ${state.screen===1||state.screen===15?'':`<button class="nav-btn next inline-flex items-center justify-center gap-2 transition-all duration-200" type="button" id="nextBtn" ${canNext()?'':'disabled'}><span>${nextLabels[state.screen]||'التالي'}</span>${icon('arrow-left',18,'text-white')}</button>`}</footer>`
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
  document.querySelectorAll<HTMLButtonElement>('[data-audio-id]').forEach(el=>el.addEventListener('click',()=>{
    const id = el.dataset.audioId!
    const linkedVideo = [...document.querySelectorAll<HTMLVideoElement>('.scene-video')].find(video => video.dataset.narrationAudio === id)
    if (!linkedVideo) {
      playRecording(id)
      return
    }
    startVideoWithNarration(linkedVideo, id, true)
  }))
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
  document.querySelector('#backBtn')?.addEventListener('click',()=>{if(state.screen===16)goScreen(1);else if(state.screen>1)goScreen(state.screen-1)})
  document.querySelector('#nextBtn')?.addEventListener('click',()=>{if(canNext()) {if(state.screen===29)goScreen(1);else if(state.screen>=16)goScreen(state.screen+1);else goScreen(Math.min(15,state.screen+1))}})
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
  const narrationId=video.dataset.narrationAudio
  const muteButton=card.querySelector<HTMLButtonElement>('[data-media-mute]')
  if(narrationId&&muteButton){
    video.muted=true
    muteButton.disabled=true
    muteButton.setAttribute('aria-label','صوت الفيديو مكتوم أثناء قراءة التعليق')
    muteButton.setAttribute('title','صوت الفيديو مكتوم أثناء قراءة التعليق')
    muteButton.setAttribute('aria-pressed','true')
    muteButton.innerHTML=icon('volume-off')
  }
  const formatTime=(seconds:number)=>`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`
  const update=()=>{
    const duration=Number.isFinite(video.duration)&&video.duration>0?video.duration:0
    range.max=String(Math.ceil(duration))
    range.value=String(Math.min(video.currentTime,duration))
    time.textContent=`${formatTime(video.currentTime||0)} / ${formatTime(duration)}`
  }
  video.addEventListener('loadedmetadata',update)
  video.addEventListener('durationchange',update)
  video.addEventListener('loadedmetadata',()=>{
    if(narrationId&&promptAudioId===narrationId&&promptAudio)alignVideoToAudio(video,promptAudio)
  })
  video.addEventListener('durationchange',()=>{
    if(narrationId&&promptAudioId===narrationId&&promptAudio)alignVideoToAudio(video,promptAudio)
  })
  video.addEventListener('timeupdate',update)
  video.addEventListener('pause',()=>{
    if(narrationId&&promptAudioId===narrationId)promptAudio?.pause()
  })
  video.addEventListener('ended',()=>{
    update()
    if(narrationId&&promptAudioId===narrationId)stopPromptAudio()
    video.playbackRate=1
  })
  video.addEventListener('error',()=>showAudioStatus('تعذّر تحميل الفيديو. تحقّق من وجود ملفه في مجلد public/video.'),{once:true})
  card.querySelector('[data-media-play]')?.addEventListener('click',()=>{
    if(narrationId&&promptAudioId===narrationId&&promptAudio){
      Promise.all([video.play(),promptAudio.play()]).catch(()=>showAudioStatus('تعذّر استئناف الفيديو والصوت معًا.'))
      return
    }
    stopPromptAudio()
    if(narrationId)startVideoWithNarration(video,narrationId)
    else video.play().catch(()=>showAudioStatus('تعذّر تشغيل الفيديو على هذا الجهاز.'))
  })
  card.querySelector('[data-media-pause]')?.addEventListener('click',()=>video.pause())
  card.querySelector('[data-media-restart]')?.addEventListener('click',()=>{
    const wasPlaying=!video.paused
    if(video.readyState>0)video.currentTime=0
    if(narrationId&&promptAudioId===narrationId&&promptAudio){
      if(promptAudio.readyState>0)promptAudio.currentTime=0
      if(wasPlaying)Promise.all([video.play(),promptAudio.play()]).catch(()=>showAudioStatus('تعذّر إعادة تشغيل الفيديو والصوت معًا.'))
      else stopPromptAudio()
    }else if(wasPlaying){
      if(narrationId)startVideoWithNarration(video,narrationId,true)
      else video.play().catch(()=>showAudioStatus('تعذّر تشغيل الفيديو على هذا الجهاز.'))
    }
    update()
  })
  muteButton?.addEventListener('click',event=>{
    if(narrationId){
      showAudioStatus('يُكتم صوت الفيديو أثناء تشغيل التعليق الصوتي لتجنّب تداخل الأصوات.')
      return
    }
    video.muted=!video.muted
    const button=event.currentTarget as HTMLButtonElement
    const label=video.muted?'تشغيل الصوت':'كتم الصوت'
    button.setAttribute('aria-label',label)
    button.setAttribute('title',label)
    button.setAttribute('aria-pressed',String(video.muted))
    button.innerHTML=icon(video.muted?'volume-off':'volume')
  })
  range.addEventListener('input',()=>{
    if(video.readyState>0)video.currentTime=Number(range.value)
    if(narrationId&&promptAudioId===narrationId&&promptAudio?.readyState){
      const audioDuration=promptAudio.duration
      if(Number.isFinite(audioDuration)&&audioDuration>0&&Number.isFinite(video.duration)&&video.duration>0){
        promptAudio.currentTime=Math.min(audioDuration,video.currentTime*audioDuration/video.duration)
      }
    }
  })
  card.querySelector('[data-media-full]')?.addEventListener('click',()=>{if(stage.requestFullscreen)stage.requestFullscreen()})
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
  function check(){
    if(!zones.every((zone,index)=>zone.textContent===answers[index]))return
    hideRetryFeedback(key)
    if(key==='screen6')state.completed.screen6=true
    else if(key==='screen10')state.completed.screen10=true
    onComplete()
    if(key==='screen6'||key==='screen10'){
      playRecording(key==='screen6'?'a21':'a33')
      const next=document.querySelector<HTMLButtonElement>('.nav-btn.next')
      if(next)next.disabled=false
    }else playRecording('a01')
  }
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
const pageContext: PageContext = {
  state,
  defaults,
  app,
  assets: {
    lungsIllustration,
    countIllustration,
    lesson1Illustration,
    lesson2Illustration,
    samiPhoto,
    cityCountryScene,
    runnerScene,
    cigaretteFactoryIllustration,
    kanounIllustration,
    forestIllustration,
    openWindowIllustration,
    workerIllustration,
    restingManIllustration,
    healthyHabitsScene,
    respiratorySystemIllustration,
    respiratoryBoyIllustration,
    kanounBedroomIllustration,
    awardIllustration,
    exhaleIllustration,
    inhaleIllustration,
    expandedChestIllustration,
    airEntryIllustration,
    activityImage1,
    activityImage2,
    activityImage3,
    activityImage4,
    activityImage5,
    activityImage6,
    question1Image,
    question1SecondImage,
    question3Image,
    question4Image,
    question23Image,
    questionBreathingIllustration,
    questionRunningImage,
    review12CleanAirImage,
  },
  shell,
  speaker,
  icon,
  videoPlayer,
  lungs,
  playRecording,
  save,
  goScreen,
  render,
  retryFeedbackMarkup,
  showRetryFeedback,
  hideRetryFeedback,
  setupDropActivity,
  setupSortActivity,
}
function render() {
  switch (state.screen) {
    case 0: renderScreen0(pageContext); break
    case 1: renderScreen1(pageContext); break
    case 2: renderScreen2(pageContext); break
    case 3: renderScreen3(pageContext); break
    case 4: renderScreen4(pageContext); break
    case 5: renderScreen5(pageContext); break
    case 6: renderScreen6(pageContext); break
    case 7: renderScreen7(pageContext); break
    case 8: renderScreen8(pageContext); break
    case 9: renderScreen9(pageContext); break
    case 10: renderScreen10(pageContext); break
    case 11: renderScreen11(pageContext); break
    case 12: renderScreen12(pageContext); break
    case 13: renderScreen13(pageContext); break
    case 14: renderScreen14(pageContext); break
    case 15: renderScreen15(pageContext); break
    case 16: renderScreen16(pageContext); break
    case 17: renderScreen17(pageContext); break
    case 18: renderScreen18(pageContext); break
    case 19: renderScreen19(pageContext); break
    case 20: renderScreen20(pageContext); break
    case 21: renderScreen21(pageContext); break
    case 22: renderScreen22(pageContext); break
    case 23: renderScreen23(pageContext); break
    case 24: renderScreen24(pageContext); break
    case 25: renderScreen25(pageContext); break
    case 26: renderScreen26(pageContext); break
    case 27: renderScreen27(pageContext); break
    case 28: renderScreen28(pageContext); break
    case 29: renderScreen29(pageContext); break
  }
}


render()
