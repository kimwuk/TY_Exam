const quiz = document.querySelector('#quiz');
const entries = [...words, ...idioms];
const byReading = new Map(entries.map(entry => [entry[2], entry]));
const levels = ['하', '중', '상'];
const sessions = Object.fromEntries(['hanja', 'science'].map(name => [name, {
  name, round: 0, questions: [], answers: [], seen: new Map(), restore: null,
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

function take(pool, count) {
  return shuffled(pool).sort((a, b) => (session.seen.get(a.id) ?? 0) - (session.seen.get(b.id) ?? 0)).slice(0, count);
}

function makeSet() {
  const easy = shuffled([
    ...take(words.map(entry => meaningQuestion(entry, words)), 3),
    ...take(idioms.map(entry => meaningQuestion(entry, idioms)), 3),
  ]);
  const medium = shuffled([
    ...take(words.map(entry => contextQuestion(entry, words)), 4),
    ...take(idioms.map(entry => contextQuestion(entry, idioms)), 4),
  ]);
  const comparisonsForSet = comparisons.map(comparisonQuestion);
  const hard = shuffled([
    ...take(comparisonsForSet.slice(0, 14), 4),
    ...take(comparisonsForSet.slice(14), 2),
  ]);
  return [...easy, ...medium, ...hard];
}

function updateProgress() {
  const { round, answers } = session;
  const correct = answers.filter(answer => answer.correct).length;
  document.querySelector('#set-title').textContent = session.name === 'science'
    ? `${round} / ${scienceRoundCount}회차` : `${round}회차`;
  document.querySelector('#progress').value = answers.length;
  document.querySelector('#count').textContent = `${answers.length} / 20`;
  document.querySelector('#score').textContent = `맞힌 문제 ${correct}개`;
}

function focusHeading() {
  quiz.querySelector('h2').focus();
}

function showQuestion(index, focus = true) {
  const { questions, answers } = session;
  const q = questions[index];
  let selected = null;
  quiz.innerHTML = `
    <div class="meta"><strong>${index + 1} / 20</strong><span>난이도 ${q.level}</span><span>${q.kind}</span></div>
    <h2 class="prompt" id="prompt" tabindex="-1">${q.prompt}</h2>
    <p class="clue${q.hanja ? ' hanja' : ''}" id="clue">${q.clue}</p>
    <form>
      <fieldset aria-labelledby="prompt" aria-describedby="clue">
        ${q.options.map((option, i) => `<label class="choice"><input required type="radio" name="answer" value="${i}"><span>${i + 1}. ${option}</span></label>`).join('')}
      </fieldset>
      <div id="feedback" class="feedback" role="status" tabindex="-1" hidden></div>
      <div class="actions">
        <button type="submit" disabled>정답 확인</button>
        <button type="button" hidden>${index === 19 ? '결과 보기' : '다음 문제'}</button>
      </div>
    </form>`;
  const form = quiz.querySelector('form');
  const submit = form.querySelector('[type=submit]');
  const next = form.querySelector('[type=button]');
  const feedback = form.querySelector('#feedback');
  function displayAnswer({ choice, correct }) {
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
    feedback.innerHTML = `<strong>${correct ? '정답입니다' : '오답입니다'}</strong><p>${q.explanation}</p>
      ${q.source ? `<a href="${q.source}" target="_blank" rel="noopener noreferrer">뉴스 출처 보기</a>` : ''}`;
    feedback.hidden = false;
    next.hidden = false;
  }
  session.restore = () => {
    showQuestion(index, false);
    if (selected !== null) {
      const input = quiz.querySelectorAll('input[name=answer]')[selected];
      input.checked = true;
      if (!answers[index]) input.dispatchEvent(new Event('change', { bubbles: true }));
    }
  };
  if (answers[index]) {
    selected = q.options.indexOf(answers[index].choice);
    form.querySelectorAll('input')[selected].checked = true;
    displayAnswer(answers[index]);
  }
  form.addEventListener('change', () => {
    selected = Number(form.querySelector('input:checked').value);
    submit.disabled = false;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const chosen = form.querySelector('input:checked');
    if (!chosen || answers.length !== index) return;
    const choice = q.options[Number(chosen.value)];
    const result = { q, choice, correct: choice === q.correct };
    answers.push(result);
    displayAnswer(result);
    updateProgress();
    feedback.focus();
  });
  next.addEventListener('click', () => {
    if (answers.length !== index + 1) return;
    if (index === 19) showResults();
    else showQuestion(index + 1);
  });
  if (focus) focusHeading();
}

function showResults(stopped = false, focus = true) {
  const { round, answers } = session;
  const finished = session.name === 'science' && round === scienceRoundCount;
  session.restore = () => showResults(stopped, false);
  const correct = answers.filter(answer => answer.correct).length;
  const missed = answers.filter(answer => !answer.correct);
  quiz.innerHTML = `
    <h2 class="prompt" tabindex="-1">${round}회차 결과</h2>
    <p><strong>${correct * 5}점</strong> · 20문제 중 ${correct}문제 정답</p>
    <div class="results">${levels.map(level => {
      const group = answers.filter(({ q }) => q.level === level);
      return `<div>난이도 ${level}<strong>${group.filter(answer => answer.correct).length} / ${group.length}</strong></div>`;
    }).join('')}</div>
    ${missed.length ? `<details class="review"><summary>틀린 문제 복습 (${missed.length})</summary>
      <ol>${missed.map(({ q, choice }) => `<li><strong>${q.clue}</strong> · ${q.prompt}<br>
      내 답: ${choice}<br>정답: ${q.correct}<br>${q.explanation}</li>`).join('')}</ol></details>` : ''}
    <p>${finished ? '과학 10회차를 모두 마쳤습니다.' : stopped ? '이번 연습을 마쳤습니다.' : '새로운 문제 20개로 다음 회차를 풀까요?'}</p>
    <div class="actions">
      ${stopped || finished ? '' : '<button class="secondary" id="stop">여기서 마치기</button>'}
      ${finished ? '' : '<button id="next-set">다음 세트 풀기</button>'}
    </div>`;
  quiz.querySelector('#next-set')?.addEventListener('click', () => startRound());
  quiz.querySelector('#stop')?.addEventListener('click', () => showResults(true));
  if (focus) focusHeading();
}

function startRound(focus = true) {
  const science = session.name === 'science';
  if (science && session.round >= scienceRoundCount) return;
  session.round++;
  session.questions = science ? makeScienceSet(session.round - 1) : makeSet();
  if (!science) session.questions.forEach(q => session.seen.set(q.id, session.round));
  session.answers = [];
  updateProgress();
  showQuestion(0, focus);
}

const subjectButtons = document.querySelectorAll('[data-subject]');
function selectSubject(name) {
  session = sessions[name];
  const science = name === 'science';
  subjectButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.subject === name)));
  document.querySelector('#subject-title').textContent = science ? '과학 연습실' : '한문 연습실';
  document.querySelector('#scope-title').textContent = science ? '시험 범위 · 전기·자기와 우주' : '시험 범위 · 6~9과';
  document.querySelector('#scope').innerHTML = science
    ? '<p><strong>전기와 자기</strong><br>정전기, 옴의 법칙, 저항 연결, 소비 전력, 전자석과 전동기</p><p><strong>은하와 우주 탐사</strong><br>우리은하와 성단, 우주 팽창, 우주 탐사의 성과</p>'
    : unitHanja.map(([unit, characters]) => `<p><strong>${unit} 한자</strong><br>${characters}</p>`).join('');
  document.querySelector('#hanja-source').hidden = science;
  document.querySelector('#science-source').hidden = !science;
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
