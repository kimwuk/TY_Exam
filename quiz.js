const quiz = document.querySelector('#quiz');
const entries = [...words, ...idioms];
const byReading = new Map(entries.map(entry => [entry[2], entry]));
const levels = ['하', '중', '상'];
const roundLimit = 10;
const subjects = {
  history: { label: '역사', title: '역사 연습실', makeQuestions: makeHistorySet,
    scope: [['III-3 · 124~135쪽', '서아시아와 유럽 사회의 변화 (주제 24~27)'],
      ['IV-1', '유럽과 아메리카의 국민 국가 체제'],
      ['IV-2 · 160~169쪽', '산업 사회의 등장과 제국주의 (주제 33~34)'],
      ['V-1 · 192~195쪽', '제1차 세계 대전과 세계 질서의 변화 (주제 40)']] },
  math: { label: '수학', title: '수학 연습실', makeQuestions: makeMathSet,
    scope: [['VII · 193~227쪽', '도형의 닮음과 피타고라스의 정리'], ['VIII · 231~256쪽', '경우의 수와 확률']] },
  hanja: { label: '한자', title: '한문 연습실', makeQuestions: makeSet,
    scope: unitHanja.map(([unit, characters]) => [`${unit} 한자`, characters]), scopeTitle: '시험 범위 · 6~9과' },
  science: { label: '과학', title: '과학 연습실', makeQuestions: makeScienceSet,
    scope: [['전기와 자기', '정전기, 옴의 법칙, 저항 연결, 소비 전력, 전자석과 전동기'],
      ['은하와 우주 탐사', '우리은하와 성단, 우주 팽창, 우주 탐사의 성과']], scopeTitle: '시험 범위 · 전기·자기와 우주',
    types: '객관식 20 · 단답형 5 · 서술형 2', difficulty: [8, 11, 8] },
};
const sessions = Object.fromEntries(Object.keys(subjects).map(name => [name, {
  name, round: 0, setNumber: null, remainingSets: shuffled(Array.from({ length: roundLimit }, (_, i) => i + 1)),
  questions: [], answers: [], restore: null,
}]));
let session = sessions.hanja;

function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function choices(pool, answer, label) {
  const others = shuffled(pool.filter(entry => entry !== answer)).slice(0, 4);
  return shuffled([answer, ...others]).map(label);
}

const nameOf = ([, hanja, reading]) => `${hanja} (${reading})`;
const meaningOf = ([,,, meaning]) => meaning;

function meaningQuestion(entry, pool) {
  const [unit, hanja, reading, meaning] = entry;
  return {
    unit, id: `meaning-${reading}`, level: '하', kind: pool === words ? '한자어 뜻' : '사자성어 뜻',
    prompt: '다음 표현의 뜻으로 알맞은 것은?', clue: hanja, hanja: true,
    options: choices(pool, entry, meaningOf), correct: meaning,
    explanation: `${reading}의 뜻은 ‘${meaning}’입니다.`,
  };
}

function contextQuestion(entry, pool) {
  const [unit,, reading, meaning, situation] = entry;
  const isWord = pool === words;
  return {
    unit, id: `context-${reading}`, level: '중', kind: isWord ? '한자어 뜻' : '사자성어 뜻',
    prompt: isWord ? '빈칸에 들어갈 한자어는?' : '다음 상황에 가장 알맞은 사자성어는?',
    clue: situation, options: choices(pool, entry, nameOf), correct: nameOf(entry),
    explanation: `${reading}의 뜻은 ‘${meaning}’입니다.`,
  };
}

function comparisonQuestion([clue, reading, explanation, distinction], index) {
  const entry = byReading.get(reading);
  return {
    unit: entry[0], id: `compare-${index}`, level: '상', kind: '사자성어 비교',
    prompt: distinction ? '설명에 가장 잘 맞는 사자성어는?' : '다음 사자성어와 뜻이 가장 가까운 것은?',
    clue, options: choices(idioms, entry, nameOf), correct: nameOf(entry), explanation,
  };
}

function take(pool, count, setIndex) {
  return Array.from({ length: count }, (_, i) => pool[(setIndex * count + i) % pool.length]);
}

function makeSet(setIndex) {
  const easy = shuffled([
    ...take(words.map(entry => meaningQuestion(entry, words)), 3, setIndex),
    ...take(idioms.map(entry => meaningQuestion(entry, idioms)), 3, setIndex),
  ]);
  const medium = shuffled([
    ...take(words.map(entry => contextQuestion(entry, words)), 4, setIndex),
    ...take(idioms.map(entry => contextQuestion(entry, idioms)), 4, setIndex),
  ]);
  const comparisonsForSet = comparisons.map(comparisonQuestion);
  const hard = shuffled([
    ...take(comparisonsForSet.slice(0, 14), 4, setIndex),
    ...take(comparisonsForSet.slice(14), 2, setIndex),
  ]);
  return [...easy, ...medium, ...hard];
}

function updateProgress() {
  const { round, setNumber, answers, questions } = session;
  const correct = answers.filter(answer => answer.correct).length;
  document.querySelector('#set-title').textContent = `${setNumber}세트`;
  document.querySelector('#round-order').textContent = `이번 연습 ${round} / ${roundLimit}회차`;
  const progress = document.querySelector('#progress');
  progress.max = questions.length;
  progress.value = answers.length;
  document.querySelector('#count').textContent = `${answers.length} / ${questions.length}`;
  document.querySelector('#score').textContent = `맞힌 문제 ${correct}개`;
}

function focusHeading() {
  quiz.querySelector('h2').focus();
}

function escapeAnswer(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function normalizeAnswer(text) {
  return text.normalize('NFKC').toLowerCase().replace(/\s+/g, '').replace(/[.。]$/, '');
}

function showQuestion(index, focus = true, draft = '') {
  const { questions, answers } = session;
  const q = questions[index];
  const written = !q.options;
  const essay = q.type === 'essay';
  const last = index === questions.length - 1;
  const type = written ? (essay ? '서술형' : '단답형') : '객관식';
  const resultAtIndex = answers[index];
  let selected = resultAtIndex?.choice ?? draft;
  quiz.innerHTML = `
    <div class="meta"><strong>${index + 1} / ${questions.length}</strong><span>${type}</span><span>난이도 ${q.level}</span><span>${q.kind}</span></div>
    <h2 class="prompt" id="prompt" tabindex="-1">${q.prompt}</h2>
    <p class="clue${q.hanja ? ' hanja' : ''}" id="clue">${q.clue}</p>
    ${q.stimulus ?? ''}
    <form>
      <fieldset aria-labelledby="prompt" aria-describedby="clue${q.stimulus ? ' stimulus-description' : ''}">
        ${written ? `<label for="written-answer">내 답</label>${essay
          ? '<textarea id="written-answer" rows="4" maxlength="500" required placeholder="두세 문장으로 쓰세요."></textarea>'
          : '<input id="written-answer" type="text" maxlength="100" required placeholder="답을 입력하세요.">'}`
          : q.options.map((option, i) => `<label class="choice"><input required type="radio" name="answer" value="${i}"><span>${i + 1}. ${option}</span></label>`).join('')}
      </fieldset>
      <div id="feedback" class="feedback" role="status" tabindex="-1" hidden></div>
      <div class="actions">
        <button type="submit" disabled>${essay ? '모범 답안 보기' : '정답 확인'}</button>
        <button id="next-question" type="button" hidden>${last ? '결과 보기' : '다음 문제'}</button>
      </div>
    </form>`;
  const form = quiz.querySelector('form');
  const submit = form.querySelector('[type=submit]');
  const next = form.querySelector('#next-question');
  const feedback = form.querySelector('#feedback');
  const writtenInput = form.querySelector('#written-answer');
  session.restore = () => showQuestion(index, false, selected);

  function displayAnswer(result) {
    const { choice, correct } = result;
    form.querySelectorAll('.choice').forEach((label, i) => {
      const isCorrect = q.options[i] === q.correct;
      const isWrong = !correct && q.options[i] === choice;
      if (isCorrect || isWrong) {
        label.classList.add(isCorrect ? 'correct' : 'incorrect');
        const status = document.createElement('small');
        status.textContent = isCorrect ? '정답' : '내 답';
        label.append(status);
      }
    });
    form.querySelector('fieldset').disabled = true;
    submit.hidden = true;
    const heading = correct === null ? '모범 답안과 비교해 보세요' : correct ? '정답입니다' : '오답입니다';
    feedback.innerHTML = `<strong>${heading}</strong>${written ? `<p>${essay ? '모범 답안' : '정답'} · ${q.correct}</p>` : ''}
      <p class="explanation">${q.explanation}</p>
      ${q.figure ?? (session.name === 'science' ? scienceExplanationGraphic(q) : '')}
      ${correct === null ? '<div class="actions"><button class="secondary" type="button" data-assess="false">핵심이 빠졌어요</button><button type="button" data-assess="true">핵심을 모두 썼어요</button></div>' : ''}
      ${q.source ? `<a href="${q.source}" target="_blank" rel="noopener noreferrer">뉴스 출처 보기</a>` : ''}`;
    feedback.hidden = false;
    next.hidden = correct === null;
    feedback.querySelectorAll('[data-assess]').forEach(button => button.addEventListener('click', () => {
      result.correct = button.dataset.assess === 'true';
      displayAnswer(result);
      updateProgress();
      feedback.focus();
    }));
  }

  if (written) {
    writtenInput.value = selected;
    writtenInput.addEventListener('input', () => {
      selected = writtenInput.value;
      submit.disabled = !selected.trim();
    });
  } else {
    const selection = q.options.indexOf(selected);
    if (selection >= 0) form.querySelectorAll('input')[selection].checked = true;
    form.addEventListener('change', () => {
      selected = q.options[Number(form.querySelector('input:checked').value)];
      submit.disabled = false;
    });
  }
  submit.disabled = !selected.trim();
  if (resultAtIndex) displayAnswer(resultAtIndex);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const choice = selected.trim();
    if (!choice || answers.length !== index) return;
    const correct = essay ? null : written
      ? [q.correct, ...q.accepted].some(answer => normalizeAnswer(answer) === normalizeAnswer(choice))
      : choice === q.correct;
    const result = { q, choice, correct };
    answers.push(result);
    displayAnswer(result);
    updateProgress();
    feedback.focus();
  });
  next.addEventListener('click', () => {
    if (answers.length !== index + 1 || answers[index].correct === null) return;
    if (last) showResults();
    else showQuestion(index + 1);
  });
  if (focus) focusHeading();
}

function showResults(stopped = false, focus = true) {
  const { round, setNumber, answers, questions } = session;
  const finished = round === roundLimit;
  const subject = subjects[session.name].label;
  session.restore = () => showResults(stopped, false);
  const correct = answers.filter(answer => answer.correct).length;
  const missed = answers.filter(answer => !answer.correct);
  quiz.innerHTML = `
    <h2 class="prompt" tabindex="-1">${setNumber}세트 결과</h2>
    <p><strong>${Math.round(correct * 100 / questions.length)}점</strong> · ${questions.length}문제 중 ${correct}문제 정답${session.name === 'science' ? ' (서술형 자기 채점 포함)' : ''}</p>
    <div class="results">${levels.map(level => {
      const group = answers.filter(({ q }) => q.level === level);
      return `<div>난이도 ${level}<strong>${group.filter(answer => answer.correct).length} / ${group.length}</strong></div>`;
    }).join('')}</div>
    ${missed.length ? `<details class="review"><summary>틀린 문제 복습 (${missed.length})</summary>
      <ol>${missed.map(({ q, choice }) => `<li><strong>${q.clue}</strong> · ${q.prompt}
      ${q.stimulus?.replace(' id="stimulus-description"', '') ?? ''}<br>
      내 답: ${escapeAnswer(choice)}<br>${q.type === 'essay' ? '모범 답안' : '정답'}: ${q.correct}
      <p class="explanation">${q.explanation}</p>${q.figure ?? (session.name === 'science' ? scienceExplanationGraphic(q) : '')}</li>`).join('')}</ol></details>` : ''}
    <p>${finished ? `${subject} ${roundLimit}회차를 모두 마쳤습니다.` : stopped ? '이번 연습을 마쳤습니다.' : `새로운 문제 ${questions.length}개로 다음 회차를 풀까요?`}</p>
    <div class="actions">
      ${stopped || finished ? '' : '<button class="secondary" id="stop">여기서 마치기</button>'}
      ${finished ? '' : '<button id="next-set">다음 세트 풀기</button>'}
    </div>`;
  quiz.querySelector('#next-set')?.addEventListener('click', () => startRound());
  quiz.querySelector('#stop')?.addEventListener('click', () => showResults(true));
  if (focus) focusHeading();
}

function startRound(focus = true) {
  if (!session.remainingSets.length) return;
  session.setNumber = session.remainingSets.pop();
  session.round++;
  const setIndex = session.setNumber - 1;
  session.questions = subjects[session.name].makeQuestions(setIndex);
  session.answers = [];
  updateProgress();
  showQuestion(0, focus);
}

const subjectButtons = document.querySelectorAll('[data-subject]');
function selectSubject(name) {
  session = sessions[name];
  const subject = subjects[name];
  subjectButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.subject === name)));
  document.querySelector('#subject-title').textContent = subject.title;
  document.querySelector('#scope-title').textContent = subject.scopeTitle ?? '시험 범위';
  document.querySelector('#question-types').textContent = subject.types ?? '객관식 20문항';
  document.querySelector('#difficulty-counts').innerHTML = (subject.difficulty ?? [6, 8, 6])
    .map((count, index) => `<span>${levels[index]} ${count}문항</span>`).join('');
  document.querySelector('#scope').innerHTML = subject.scope.map(([unit, detail]) =>
    `<p><strong>${unit}</strong><br>${detail}</p>`).join('');
  Object.keys(subjects).forEach(key => { document.querySelector(`#${key}-source`).hidden = key !== name; });
  if (!session.restore) {
    startRound(false);
    return;
  }
  updateProgress();
  session.restore();
}
subjectButtons.forEach(button => button.addEventListener('click', () => {
  if (session.name !== button.dataset.subject) selectSubject(button.dataset.subject);
}));
selectSubject('hanja');
