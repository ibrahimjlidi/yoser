import type { PageContext } from './types'

const trueFalseOptions = `<label><input type="radio" value="true"> صحيح</label><label><input type="radio" value="false"> خطأ</label>`

function questionCard(id: string, number: number, question: string, content: string, answered: boolean) {
  return `<article class="review-question ${answered ? 'answered' : ''}" data-review-question="${id}">
    <div class="review-question-title"><span>السؤال ${number}</span><strong>${question}</strong></div>
    <div class="review-answer">${content}</div>
    <p class="review-feedback" data-review-feedback role="status" aria-live="polite" ${answered ? '' : 'hidden'}>${answered ? 'أحسنت! إجابة صحيحة، حصلت على نقطة.' : ''}</p>
    <button class="primary review-check" type="button" data-review-check="${id}" ${answered ? 'disabled' : ''}>تحقّق من الإجابة</button>
  </article>`
}

export function renderScreen16(ctx: PageContext) {
  const { state, shell, assets } = ctx
  const q2Statements = [
    'يدخل الهواء إلى الجسم عبر الأنف.',
    'أثناء الشهيق يتسع القفص الصدري.',
    'تزداد حركات التنفس بعد الجري.',
    'تسمح الرئتان بتبادل الغازات.',
    'الهواء النقي يحمي الجهاز التنفسي.',
  ]
  const q2Answers = [true, true, true, true, true]
  const q2 = q2Statements.map((statement, index) =>
    `<fieldset class="review-true-false"><legend>${statement}</legend>${trueFalseOptions.replaceAll('type="radio"', `type="radio" name="q2-${index}"`)}</fieldset>`
  ).join('')
  const q6Rows = [
    ['الأنف', 'enters'],
    ['القصبة الهوائية', 'carries'],
    ['الرئتان', 'exchange'],
  ]
  const q6 = q6Rows.map(([organ, id]) =>
    `<label class="review-match"><strong>${organ}</strong><select name="q6-${id}" aria-label="وظيفة ${organ}"><option value="">اختر الوظيفة</option><option value="enters">يدخل منه الهواء</option><option value="carries">ينقل الهواء إلى الرئتين</option><option value="exchange">تسمحان بتبادل الغازات</option></select></label>`
  ).join('')
  const answered = (id: string) => state.reviewAnswers[id] === true
  const questions = [
    questionCard('q1', 1, 'في أيّ مرحلة ينتفخ القفص الصدري؟',
      `<div class="review-options"><label><input type="radio" name="q1" value="exhale"> أثناء الزفير ⬇️</label><label><input type="radio" name="q1" value="inhale"> أثناء الشهيق ⬆️</label></div>`, answered('q1')),
    questionCard('q2', 2, 'حدّد صحة العبارات التالية.', `<div class="review-statements">${q2}</div>`, answered('q2')),
    questionCard('q3', 3, 'أكمل: يتكوّن الجهاز التنفسي من الأنف و... والرئتين.',
      `<div class="review-options"><label><input type="radio" name="q3" value="heart"> القلب</label><label><input type="radio" name="q3" value="trachea"> القصبة الهوائية</label><label><input type="radio" name="q3" value="stomach"> المعدة</label></div>`, answered('q3')),
    questionCard('q4', 4, 'ماذا يحدث لتنفسك عند ممارسة نشاط بدني؟',
      `<div class="review-options"><label><input type="radio" name="q4" value="slower"> يصبح أبطأ.</label><label><input type="radio" name="q4" value="faster"> يصبح أسرع.</label><label><input type="radio" name="q4" value="same"> لا يتغيّر.</label></div>`, answered('q4')),
    questionCard('q5', 5, 'ما العضو الذي يمرّ عبره الهواء أولًا؟',
      `<div class="review-organ-options"><label><input type="radio" name="q5" value="nose"><span>👃</span> الأنف</label><label><input type="radio" name="q5" value="lungs"><img src="${assets.lungsIllustration}" alt=""> الرئتان</label><label><input type="radio" name="q5" value="trachea"><span>〰️</span> القصبة الهوائية</label></div>`, answered('q5')),
    questionCard('q6', 6, 'صل كل عضو بوظيفته المناسبة.', `<div class="review-matches">${q6}</div>`, answered('q6')),
    questionCard('q7', 7, 'رتّب مراحل التنفس: اختر رقمًا لكل مرحلة.',
      `<div class="review-order">${[['اتساع القفص الصدري','expansion'],['دخول الهواء إلى الرئتين','entry'],['خروج الهواء من الرئتين','exit']].map(([label,id]) => `<label>${label}<select name="q7-${id}" aria-label="ترتيب ${label}"><option value="">—</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></label>`).join('')}</div>`, answered('q7')),
    questionCard('q8', 8, 'يؤدي الجري إلى تقلّص القفص الصدري.',
      `<div class="review-options"><label><input type="radio" name="q8" value="true"> صحيح</label><label><input type="radio" name="q8" value="false"> خطأ</label></div>`, answered('q8')),
    questionCard('q9', 9, 'ماذا تفعل لحماية جهازك التنفسي؟ اختر كل الإجابات الصحيحة.',
      `<div class="review-options review-multiple"><label><input type="checkbox" name="q9" value="clean"> أتجنّب التدخين والتلوث.</label><label><input type="checkbox" name="q9" value="exercise"> أمارس الرياضة بانتظام.</label><label><input type="checkbox" name="q9" value="smoke"> أتعرّض للغبار والدخان.</label></div>`, answered('q9')),
    questionCard('q10', 10, 'لماذا يكون التنفس أسرع أثناء الحركة؟',
      `<label class="review-writing"><span>اكتب إجابتك:</span><textarea name="q10" rows="3" aria-label="إجابتك عن سبب سرعة التنفس أثناء الحركة" placeholder="لأن الجسم..."></textarea></label>`, answered('q10')),
  ].join('')

  shell(`<section class="review-page">
    <header class="review-summary"><div><h1>مراجعة درس التنفس</h1><p>أجب عن الأسئلة لتتذكّر ما تعلّمته. لكل إجابة صحيحة نقطة.</p></div>
      <div class="review-score" aria-live="polite"><strong><span id="review-score">${Object.values(state.reviewAnswers).filter(Boolean).length}</span> / 10</strong><span>نقاطك</span>
        <div class="review-progress" role="progressbar" aria-label="تقدّم المراجعة" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${Object.values(state.reviewAnswers).filter(Boolean).length}"><span id="review-progress" style="width:${Object.values(state.reviewAnswers).filter(Boolean).length * 10}%"></span></div>
      </div>
    </header>
    <div class="review-grid">${questions}</div>
    <p class="review-finish" id="review-finish" role="status" ${Object.values(state.reviewAnswers).filter(Boolean).length === 10 ? '' : 'hidden'}>أحسنت! أتممت مراجعة درس التنفس بنجاح. 🌟</p>
  </section>`)
  document.querySelectorAll<HTMLElement>('.review-question.answered').forEach(card => {
    card.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach(input => { input.disabled = true })
  })

  const expectedMatches: Record<string, string> = { enters: 'enters', carries: 'carries', exchange: 'exchange' }
  const expectedOrder: Record<string, string> = { expansion: '1', entry: '2', exit: '3' }
  document.querySelectorAll<HTMLButtonElement>('[data-review-check]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.reviewCheck!
      const card = button.closest<HTMLElement>('[data-review-question]')!
      const selected = (name: string) => card.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value
      let correct = false
      switch (id) {
        case 'q1':
          correct = selected('q1') === 'inhale'
          break
        case 'q2':
          correct = q2Answers.every((answer, index) => selected(`q2-${index}`) === String(answer))
          break
        case 'q3':
          correct = selected('q3') === 'trachea'
          break
        case 'q4':
          correct = selected('q4') === 'faster'
          break
        case 'q5':
          correct = selected('q5') === 'nose'
          break
        case 'q6':
          correct = Object.entries(expectedMatches).every(([id, answer]) =>
            card.querySelector<HTMLSelectElement>(`select[name="q6-${id}"]`)?.value === answer
          )
          break
        case 'q7':
          correct = Object.entries(expectedOrder).every(([id, answer]) =>
            card.querySelector<HTMLSelectElement>(`select[name="q7-${id}"]`)?.value === answer
          )
          break
        case 'q8':
          correct = selected('q8') === 'false'
          break
        case 'q9': {
          const choices = [...card.querySelectorAll<HTMLInputElement>('input[name="q9"]:checked')].map(input => input.value)
          correct = choices.length === 2 && choices.includes('clean') && choices.includes('exercise')
          break
        }
        case 'q10': {
          const answer = card.querySelector<HTMLTextAreaElement>('textarea[name="q10"]')?.value
            .toLowerCase()
            .replace(/[أإآ]/g, 'ا')
            .replace(/[\u064B-\u065F\u0670]/g, '') || ''
          const fasterBreathing = answer.includes('تنفس') && (answer.includes('اسرع') || answer.includes('سريع'))
          const effortNeedsAir = /حرك|نشاط|مجهود|جهد|ركض/.test(answer) && /اكسجين|هواء/.test(answer)
          correct = fasterBreathing || effortNeedsAir
          break
        }
      }

      const feedback = card.querySelector<HTMLElement>('[data-review-feedback]')!
      feedback.hidden = false
      if (!correct) {
        feedback.textContent = 'حاول مرة أخرى، وفكّر فيما تعلّمته عن التنفس.'
        feedback.classList.remove('success')
        return
      }

      state.reviewAnswers[id] = true
      ctx.save()
      feedback.textContent = 'أحسنت! إجابة صحيحة، حصلت على نقطة.'
      feedback.classList.add('success')
      card.classList.add('answered')
      card.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach(input => { input.disabled = true })
      button.disabled = true
      const score = Object.values(state.reviewAnswers).filter(Boolean).length
      document.querySelector<HTMLElement>('#review-score')!.textContent = String(score)
      const progress = document.querySelector<HTMLElement>('#review-progress')!
      progress.style.width = `${score * 10}%`
      progress.parentElement?.setAttribute('aria-valuenow', String(score))
      if (score === 10) document.querySelector<HTMLElement>('#review-finish')!.hidden = false
    })
  })
}
