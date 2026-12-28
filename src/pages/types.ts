export type State = {
  screen: number
  lesson2Unlocked: boolean
  prediction1: string
  prediction2: string
  lesson2Predictions: string[]
  completed: Record<string, boolean>
  reviewAnswers: Record<string, boolean>
  review13Answers: Record<string, boolean>
  review13Responses: Record<string, string>
  review13Version: number
  activity12Answers: Record<string, string>
  normalBreathCount: number
  score: number
  [key: string]: unknown
}

export type IconName =
  | 'home' | 'volume' | 'rotate' | 'play' | 'pause' | 'expand'
  | 'arrow-left' | 'arrow-right' | 'lock' | 'unlock' | 'wind'
  | 'arrow-up' | 'arrow-down' | 'cigarette' | 'flame' | 'tree'
  | 'window' | 'bed' | 'award' | 'sparkles' | 'check' | 'clock' | 'volume-off'
  | 'dumbbell' | 'person' | 'leaf' | 'eye' | 'eye-off'

export type PageAssets = {
  lungsIllustration: string
  countIllustration: string
  lesson1Illustration: string
  lesson2Illustration: string
  samiPhoto: string
  cityCountryScene: string
  runnerScene: string
  cigaretteFactoryIllustration: string
  kanounIllustration: string
  forestIllustration: string
  openWindowIllustration: string
  workerIllustration: string
  restingManIllustration: string
  healthyHabitsScene: string
  respiratorySystemIllustration: string
  respiratoryBoyIllustration: string
  kanounBedroomIllustration: string
  awardIllustration: string
  exhaleIllustration: string
  inhaleIllustration: string
  expandedChestIllustration: string
  airEntryIllustration: string
  activityImage1: string
  activityImage2: string
  activityImage3: string
  activityImage4: string
  activityImage5: string
  activityImage6: string
  question1Image: string
  question1SecondImage: string
  question3Image: string
  question4Image: string
  question23Image: string
  questionBreathingIllustration: string
  questionRunningImage: string
  review12CleanAirImage: string
}

export type PageContext = {
  state: State
  defaults: State
  app: HTMLDivElement
  assets: PageAssets
  shell: (content: string) => void
  speaker: (text: string, audioId: string, label?: string) => string
  icon: (name: IconName, size?: number, className?: string) => string
  videoPlayer: (title: string, visual: string, caption: string) => string
  lungs: (extra?: string, illustration?: string, alt?: string) => string
  playRecording: (id: string) => void
  save: () => void
  goScreen: (screen: number) => void
  render: () => void
  retryFeedbackMarkup: (id: string) => string
  showRetryFeedback: (id: string, message: string, onRetry: () => void) => void
  hideRetryFeedback: (id: string) => void
  setupDropActivity: (key: string, answers: string[], onComplete: () => void) => void
  setupSortActivity: () => void
}
