const quiz = document.querySelector('#quiz');
const entries = [...words, ...idioms];
const byReading = new Map(entries.map(entry => [entry[2], entry]));
const levels = ['하', '중', '상'];
const seen = new Map();
let round = 0;
let questions = [];
let answers = [];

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
  return shuffled(pool).sort((a, b) => (seen.get(a.id) ?? 0) - (seen.get(b.id) ?? 0)).slice(0, count);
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
  const correct = answers.filter(answer => answer.correct).length;
  document.querySelector('#set-title').textContent = `${round}회차`;
  document.querySelector('#progress').value = answers.length;
  document.querySelector('#count').textContent = `${answers.length} / 20`;
  document.querySelector('#score').textContent = `맞힌 문제 ${correct}개`;
}

function focusHeading() {
  quiz.querySelector('h2').focus();
}

function showQuestion(index, focus = true) {
  const q = questions[index];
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
  form.addEventListener('change', () => { submit.disabled = false; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const chosen = form.querySelector('input:checked');
    if (!chosen || answers.length !== index) return;
    const choice = q.options[Number(chosen.value)];
    const correct = choice === q.correct;
    answers.push({ q, choice, correct });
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
    feedback.innerHTML = `<strong>${correct ? '정답입니다' : '오답입니다'}</strong><p>${q.explanation}</p>`;
    feedback.hidden = false;
    next.hidden = false;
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

function showResults(stopped = false) {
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
    <p>${stopped ? '이번 연습을 마쳤습니다.' : '새로운 문제 20개로 다음 회차를 풀까요?'}</p>
    <div class="actions">
      ${stopped ? '' : '<button class="secondary" id="stop">여기서 마치기</button>'}
      <button id="next-set">다음 세트 풀기</button>
    </div>`;
  quiz.querySelector('#next-set').addEventListener('click', () => startRound());
  quiz.querySelector('#stop')?.addEventListener('click', () => showResults(true));
  focusHeading();
}

function startRound(focus = true) {
  round++;
  questions = makeSet();
  questions.forEach(q => seen.set(q.id, round));
  answers = [];
  updateProgress();
  showQuestion(0, focus);
}

document.querySelector('#scope').innerHTML = unitHanja.map(([unit, characters]) =>
  `<p><strong>${unit} 한자</strong><br>${characters}</p>`).join('');
startRound(false);
