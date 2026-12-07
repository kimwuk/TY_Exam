function mathFigure(drawing, caption) {
  return `<figure class="explanation-figure"><svg viewBox="0 0 360 152" aria-hidden="true" focusable="false">${drawing}</svg>
    <figcaption>${caption}</figcaption></figure>`;
}

function visualQuestion(question, clue, drawing, description, prompt = question.prompt) {
  return { ...question, prompt, clue,
    stimulus: `<figure class="explanation-figure question-figure">
      <svg viewBox="0 0 360 152" aria-hidden="true" focusable="false">${drawing}</svg>
      <figcaption id="stimulus-description">${description}</figcaption></figure>` };
}

function diagramText(x, y, label) {
  return `<text x="${x}" y="${y}" text-anchor="middle">${label}</text>`;
}

function diagramPath(d) {
  return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/>`;
}

function rightTriangleFigure(base, height, hypotenuse) {
  return mathFigure(`<path d="M78 24 V120 H264 Z M78 105 H93 V120" fill="none" stroke="currentColor" stroke-width="2"/>
    <text x="170" y="141">${base}</text><text x="19" y="79">${height}</text><text x="182" y="56">${hypotenuse}</text>`,
    `밑변 ${base}, 높이 ${height}, 직각 맞은편의 빗변 ${hypotenuse}.`);
}

function fraction(n, d) {
  let a = n;
  let b = d;
  while (b) [a,b] = [b,a % b];
  return d === a ? String(n / a) : `${n / a}/${d / a}`;
}

function makeMathSet(index) {
  const n = index + 2;
  const q = (level, kind, prompt, clue, correct, wrong, explanation, figure) => ({
    level, kind, prompt, clue, correct: String(correct), options: shuffled([correct, ...wrong].map(String)), explanation, figure,
  });
  function integer(level, kind, prompt, clue, answer, distractors, explanation, figure) {
    const wrong = [...new Set([...distractors, answer - 1, answer + 1, answer + 2, answer + 3])]
      .filter(value => value >= 0 && value !== answer).slice(0, 4);
    return q(level, kind, prompt, clue, answer, wrong, explanation, figure);
  }
  function probability(level, prompt, clue, wins, total, explanation, figure) {
    const answer = fraction(wins, total);
    const wrong = [...new Set([wins - 1, wins + 1, total - wins, wins * 2, Math.floor(wins / 2), total, 0]
      .filter(value => value >= 0 && value <= total).map(value => fraction(value, total)))]
      .filter(value => value !== answer).slice(0, 4);
    return q(level, '확률', prompt, clue, answer, wrong, explanation, figure);
  }
  const scale = 2 + index % 3;
  const colors = n + 3;
  const count = n + 4;
  const bag = n + 5;
  const totalPairs = bag * (bag - 1);
  const atLeast = totalPairs - 5 * 4;
  const geometry = '도형의 닮음';
  const pythagoras = '피타고라스 정리';
  const cases = '경우의 수';
  const easy = [
    integer('하', geometry, '큰 도형의 대응변 길이는?', `닮음비가 1 : ${scale}이고 작은 도형의 한 변은 ${n} cm이다. (단위 cm)`,
      n * scale, [n + scale, n * (scale - 1), n * (scale + 1), n], `대응변의 길이에 ${scale}을 곱하면 ${n * scale} cm입니다.`),
    integer('하', pythagoras, '빗변의 길이는?', `직각을 낀 두 변의 길이는 ${3*n} cm와 ${4*n} cm이다. (단위 cm)`,
      5*n, [7*n, 6*n, 4*n, 3*n], `빗변² = ${3*n}² + ${4*n}² = ${(5*n)**2}이므로 빗변은 ${5*n} cm입니다.`,
      rightTriangleFigure(4*n, 3*n, 5*n)),
    integer('하', geometry, '두 삼각형의 넓이의 비가 1 : k일 때 k는?', `두 닮은 삼각형의 닮음비가 1 : ${n}이다.`,
      n*n, [n, 2*n, n**3, n*n+n], `넓이의 비는 닮음비를 제곱한 1 : ${n*n}입니다.`),
    integer('하', cases, '한 끼 식사를 고르는 경우의 수는?', `주식 ${n}가지와 반찬 4가지 중에서 각각 하나씩 고른다.`,
      4*n, [n+4, 2*n, 3*n, 5*n], `각 주식마다 반찬 선택이 4가지이므로 ${n} × 4 = ${4*n}가지입니다.`),
    integer('하', cases, '한 개를 고르는 경우의 수는?', `서로 다른 소설 ${n}권과 서로 다른 만화 ${n+3}권 중에서 한 권을 선택한다.`,
      2*n+3, [n*(n+3), n+3, n, 2*n], `겹치지 않는 두 종류 중 하나를 고르므로 ${n} + ${n+3} = ${2*n+3}가지입니다.`),
    probability('하', '파란 공을 뽑을 확률은?', `파란 공 3개와 노란 공 ${colors}개 중 같은 가능성으로 한 개를 뽑는다.`,
      3, colors+3, `전체 ${colors+3}개 중 파란 공이 3개입니다.`),
  ];
  const medium = [
    integer('중', geometry, 'AE의 길이는?', `삼각형 ABC에서 D는 AB 위, E는 AC 위이며 DE ∥ BC이다. AD = ${n}, DB = ${2*n}, AC = ${6*n}이다.`,
      2*n, [n, 3*n, 4*n, 6*n], `AA 닮음으로 AE : AC = AD : AB = 1 : 3입니다. AE = ${6*n} ÷ 3 = ${2*n}입니다.`,
      mathFigure('<path d="M175 19 L60 124 H305 Z M137 54 H218" fill="none" stroke="currentColor" stroke-width="2"/><text x="170" y="15">A</text><text x="44" y="141">B</text><text x="307" y="141">C</text><text x="120" y="54">D</text><text x="223" y="56">E</text>', 'DE ∥ BC이므로 △ADE와 △ABC의 대응각이 같습니다.')),
    integer('중', geometry, '큰 입체도형의 부피는?', `작은 입체도형의 부피는 ${n} cm³이고, 작은 도형과 큰 도형의 닮음비는 1 : ${scale}이다. (단위 cm³)`,
      n*scale**3, [n*scale,n*scale**2,n+scale**3,n*(scale+1)**3], `부피의 비는 닮음비의 세제곱입니다. ${n} × ${scale}³ = ${n*scale**3} cm³입니다.`),
    integer('중', geometry, '중선 AM의 길이는?', `삼각형 ABC에서 M은 BC의 중점, G는 무게중심이다. AG = ${2*n}이다.`,
      3*n, [n,2*n,4*n,6*n], `무게중심은 중선을 2 : 1로 나눕니다. GM = ${n}이므로 AM = ${3*n}입니다.`,
      mathFigure('<path d="M105 22 L40 120 H320 Z M105 22 L180 120" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="155" cy="87" r="4"/><text x="96" y="18">A</text><text x="164" y="88">G</text><text x="174" y="143">M</text><text x="110" y="61">2</text><text x="149" y="114">1</text>', 'A에서 G까지 2몫, G에서 M까지 1몫입니다.')),
    integer('중', pythagoras, '사다리의 윗부분이 닿는 높이는?', `길이 ${13*n}인 사다리를 수직 벽에 기댔다. 사다리 아랫부분과 벽 사이의 수평 거리는 ${5*n}이다.`,
      12*n, [8*n, 5*n, 13*n, 18*n], `높이² = ${13*n}² − ${5*n}² = ${(12*n)**2}입니다.`, rightTriangleFigure(5*n, 12*n, 13*n)),
    integer('중', cases, '회장과 부회장을 뽑는 경우의 수는?', `후보 ${count}명 중 두 직책에 서로 다른 두 사람을 뽑는다.`,
      count*(count-1), [count*(count-1)/2, count**2, 2*count, count+count-1],
      `회장은 ${count}가지, 회장을 뺀 부회장은 ${count-1}가지입니다. 직책이 달라 순서를 구분합니다.`),
    probability('중', '적어도 한 번 별이 나올 확률은?', `같은 가능성인 칸 ${count}개 중 별 칸 하나가 있는 회전판을 독립적으로 두 번 돌린다.`,
      2*count-1, count**2, `별이 한 번도 안 나올 확률은 (${count-1}/${count})²입니다. 이를 1에서 빼세요.`),
    probability('중', '2의 배수 또는 3의 배수인 카드를 뽑을 확률은?', `1부터 ${count+6}까지 한 장씩 있는 카드 중 한 장을 같은 가능성으로 뽑는다.`,
      Math.floor((count+6)/2)+Math.floor((count+6)/3)-Math.floor((count+6)/6), count+6,
      `2의 배수 ${Math.floor((count+6)/2)}개와 3의 배수 ${Math.floor((count+6)/3)}개를 더하고, 중복인 6의 배수 ${Math.floor((count+6)/6)}개를 뺍니다.`),
    probability('중', '두 번 모두 빨간 공일 확률은?', `빨간 공 ${n}개와 흰 공 5개 중 한 개를 뽑고 다시 넣지 않은 채 한 개 더 뽑는다. 남은 공은 각각 같은 가능성으로 뽑힌다.`,
      n*(n-1), totalPairs, `첫 빨강은 ${n}/${bag}, 두 번째 빨강은 ${n-1}/${bag-1}입니다. 두 확률을 곱합니다.`,
      mathFigure(`<path d="M48 75 H80 L135 42 H182 L248 21 H307 M80 75 L135 113 H182 M182 42 L248 75 H307" fill="none" stroke="currentColor" stroke-width="2"/>
        <path d="M80 75 L135 42 H182 L248 21 H307" fill="none" stroke="#23805b" stroke-width="4"/><text x="10" y="80">시작</text>
        <text x="88" y="37">빨강 ${n}/${bag}</text><text x="211" y="17">빨강 ${n-1}/${bag-1}</text><text x="91" y="135">흰색</text><text x="252" y="98">흰색</text>`,
        '강조한 경로만 두 번 모두 빨강입니다. 두 번째 분모는 한 개 줄어듭니다.')),
  ];
  const hard = [
    integer('상', geometry, '사다리꼴 DBCE의 넓이는?', `삼각형 ABC에서 D와 E는 각각 AB와 AC 위에 있고 DE ∥ BC이다. AD : AB = 2 : ${scale+2}, △ADE의 넓이는 ${4*n}이다.`,
      ((scale+2)**2-4)*n, [(scale+2)**2*n, (scale+2)*2*n-4*n, (scale+2)**2*n+4*n, n*(scale+2)],
      `넓이 비는 4 : ${(scale+2)**2}입니다. 큰 삼각형 넓이 ${(scale+2)**2*n}에서 ${4*n}을 빼세요.`,
      mathFigure('<path d="M172 17 L50 129 H313 Z M115 69 H238 L313 129 H50 Z" fill="#eaf4ec" stroke="currentColor" stroke-width="2"/><path d="M115 69 L172 17 L238 69" fill="none" stroke="currentColor" stroke-width="2"/><text x="154" y="57">ADE</text><text x="141" y="106">DBCE</text>', '사다리꼴의 넓이는 큰 삼각형 ABC에서 작은 삼각형 ADE를 뺀 값입니다.')),
    integer('상', pythagoras, '직육면체에서 마주 보는 꼭짓점 사이의 거리는?', `밑면 가로·세로가 ${n}, ${2*n}이고 높이가 ${2*n}이다.`,
      3*n, [2*n,4*n,5*n,6*n], `밑면 대각선의 제곱은 5 × ${n}²입니다. 높이의 제곱을 더하면 9 × ${n}²이므로 공간 대각선은 ${3*n}입니다.`,
      mathFigure('<path d="M59 126 H232 L299 89 H125 Z M59 126 V49 H232 V126 M232 49 L299 12 V89 M59 49 L125 12 H299 M125 12 V89" fill="none" stroke="#769387" stroke-width="2"/><path d="M59 126 L299 89" stroke="#257653" stroke-dasharray="5 4" stroke-width="3"/><path d="M59 126 L299 12" stroke="#a55321" stroke-width="3"/>', '점선은 밑면 대각선, 실선은 공간 대각선입니다. 두 대각선과 높이는 직각삼각형을 이룹니다.')),
    integer('상', geometry, '직각 꼭짓점에서 빗변에 내린 수선의 길이는?', `직각삼각형 ABC에서 ∠A = 90°, D는 A에서 BC에 내린 수선의 발이다. BD = ${4*n}, DC = ${9*n}이다.`,
      6*n, [4*n,5*n,9*n,13*n], `두 작은 삼각형이 AA 닮음이므로 AD² = BD × DC = ${36*n*n}입니다. AD = ${6*n}입니다.`,
      mathFigure('<path d="M45 130 H305 L125 10 Z M125 10 V130 H137 V118 H125" fill="none" stroke="currentColor" stroke-width="2"/><text x="101" y="18">A</text><text x="33" y="149">B</text><text x="120" y="149">D</text><text x="299" y="149">C</text>', '수선 AD로 만들어진 두 직각삼각형 △ABD와 △CAD가 서로 닮습니다.')),
    probability('상', '두 공 중 적어도 한 개가 빨강일 확률은?', `빨간 공 ${n}개와 흰 공 5개 중 공을 두 번 뽑는다. 매번 남은 공의 가능성은 같고 뽑은 공은 다시 넣지 않는다.`,
      atLeast, totalPairs, `두 공이 모두 흰색일 확률은 (5/${bag}) × (4/${bag-1})입니다. 이것을 1에서 뺍니다.`),
    integer('상', cases, '대표 세 명을 고르는 경우의 수는?', `같은 역할의 대표 3명을 후보 ${count}명 중 뽑는다. 친구 A와 B를 함께 뽑을 수 없다.`,
      count*(count-1)*(count-2)/6-(count-2), [count*(count-1)*(count-2)/6,count*(count-1)/2,count*(count-1)*(count-2)/6-1,count*(count-1)*(count-2)/3],
      `전체는 ${count} × ${count-1} × ${count-2} ÷ 6입니다. A·B와 나머지 1명이 함께인 ${count-2}가지를 빼세요.`),
    probability('상', '두 수의 합이 홀수인 확률은?', `상자 A에는 1부터 ${count}까지, B에는 1부터 ${count+1}까지 번호가 하나씩 있다. 상자별로 카드를 독립적으로 한 장씩 같은 가능성으로 뽑는다.`,
      Math.ceil(count/2)*Math.floor((count+1)/2)+Math.floor(count/2)*Math.ceil((count+1)/2), count*(count+1),
      '홀수 합은 홀수+짝수 또는 짝수+홀수일 때만 나옵니다. 두 경우의 수를 더해 전체 쌍의 수로 나눕니다.'),
  ];
  addMathStimuli(easy, medium, hard, n, scale, colors, count);
  return [...shuffled(easy), ...shuffled(medium), ...shuffled(hard)];
}

function addMathStimuli(easy, medium, hard, n, scale, colors, count) {
  const t = diagramText;
  const p = diagramPath;
  const set = (group, i, clue, drawing, description, prompt) => {
    group[i] = visualQuestion(group[i], clue, drawing, description, prompt);
  };
  const similar = p('M25 112 L49 64 L105 112 Z M151 112 L198 18 L308 112 Z');
  const parallel = p('M175 17 L53 122 H297 Z M135 52 H215') +
    t(175,14,'A') + t(42,138,'B') + t(306,138,'C') + t(124,55,'D') + t(226,55,'E');
  const triangle = p('M82 25 V120 H272 Z M82 106 H96 V120');
  set(easy, 0, '아래 두 삼각형은 서로 닮았습니다.', similar +
    t(66,135,`${n} cm`) + t(232,135,'x cm') + t(266,32,`닮음비 1 : ${scale}`),
    `작은 밑변 ${n} cm, 큰 밑변 x cm, 작은 도형과 큰 도형의 닮음비 1 : ${scale}.`, 'x의 값은?');
  set(easy, 1, '좌표평면에서 원점 O와 점 P를 연결했습니다.',
    p('M43 122 H321 M57 135 V14 M57 122 L249 33 M249 33 V122 H57 M236 122 V110 H249') +
    t(53,141,'O') + t(287,30,`P(${4*n}, ${3*n})`) + t(321,142,'x') + t(40,19,'y'),
    `O는 (0, 0), P는 (${4*n}, ${3*n})입니다.`, '선분 OP의 길이는?');
  set(easy, 2, '작은 삼각형과 큰 삼각형은 서로 닮았습니다.', similar +
    t(67,135,'넓이 1') + t(225,135,'넓이 k') + t(266,32,`닮음비 1 : ${n}`),
    `작은 도형과 큰 도형의 닮음비는 1 : ${n}, 넓이의 비는 1 : k입니다.`, 'k의 값은?');
  const dots = (number, y, color) => Array.from({length:number}, (_, i) =>
    `<circle cx="${104 + i*15}" cy="${y}" r="5" fill="${color}"/>`).join('');
  set(easy, 5, '주머니의 공 중 하나를 같은 가능성으로 뽑습니다.',
    t(54,54,'파랑') + t(54,92,'노랑') + dots(3,49,'#2863a3') + dots(colors,87,'#a66c0b'),
    `파란 공 3개, 노란 공 ${colors}개.`);
  set(medium, 0, 'DE ∥ BC입니다. 그림의 선분 길이를 이용하세요.', parallel +
    t(106,32,`AD=${n}`) + t(73,80,`DB=${2*n}`) + t(280,81,`AC=${6*n}`),
    `D는 AB 위, E는 AC 위이고 AD=${n}, DB=${2*n}, AC=${6*n}입니다.`);
  set(medium, 2, 'G는 삼각형 ABC의 무게중심입니다.',
    p('M100 20 L35 122 H319 Z M100 20 L177 122') + '<circle cx="151" cy="88" r="4"/>' +
    t(100,16,'A') + t(24,139,'B') + t(329,139,'C') + t(177,140,'M') + t(167,89,'G') + t(154,46,`AG=${2*n}`),
    `M은 BC의 중점이고 G는 중선 AM 위에 있습니다. AG=${2*n}.`);
  set(medium, 3, '사다리를 수직 벽에 기대었습니다.', triangle +
    t(173,141,5*n) + t(199,63,13*n) + t(64,77,'?'),
    `수평 거리 ${5*n}, 사다리 길이 ${13*n}, 벽에 닿는 높이 미지수.`);
  set(medium, 5, '이 회전판을 독립적으로 두 번 돌립니다.',
    '<circle cx="151" cy="75" r="60" fill="none" stroke="currentColor" stroke-width="2"/>' +
    Array.from({length:count},(_,i)=>{const a=2*Math.PI*i/count;return p(`M151 75 L${151+60*Math.cos(a)} ${75+60*Math.sin(a)}`);}).join('') +
    t(193,75+42*Math.sin(Math.PI/count),'★') + t(273,80,`같은 칸 ${count}개`),
    `같은 가능성인 ${count}칸 중 별 칸은 하나입니다.`);
  set(medium, 6, '아래 카드 중 하나를 같은 가능성으로 뽑습니다.',
    Array.from({length:count+6},(_,i)=>{const x=26+(i%10)*34,y=25+Math.floor(i/10)*57;
      return `<rect x="${x-12}" y="${y}" width="24" height="34" rx="3"/>`+t(x,y+22,i+1);}).join(''),
    `1부터 ${count+6}까지 번호별로 카드가 한 장씩 있습니다.`);
  set(medium, 7, '공을 한 개 뽑고 돌려놓지 않은 채 한 개 더 뽑습니다. 남은 각 공의 가능성은 같습니다.',
    p('M44 75 H82 L145 34 H257 M82 75 L145 113 H257') +
    t(36,71,'시작') + t(201,26,`빨강 ${n}개`) + t(201,106,'흰색 5개'),
    `처음에는 빨간 공 ${n}개, 흰 공 5개입니다. 매번 남은 각 공의 가능성은 같습니다.`);
  set(hard, 0, 'DE ∥ BC입니다. 색으로 표시한 사다리꼴을 보세요.',
    '<path d="M135 52 H215 L297 122 H53 Z" fill="#cfe8d8"/>' + parallel +
    t(175,41,`넓이 ${4*n}`) + t(180,96,`AD : AB = 2 : ${scale+2}`),
    `작은 삼각형 ADE의 넓이 ${4*n}, AD : AB = 2 : ${scale+2}. 사다리꼴 DBCE가 표시되어 있습니다.`);
  set(hard, 1, '직육면체에서 선분 PR의 길이를 구하세요.',
    p('M53 122 H214 L292 81 H131 Z M53 122 V54 H214 V122 M214 54 L292 13 V81 M53 54 L131 13 H292 M131 13 V81') +
    '<path d="M53 122 L292 13" stroke="#a55321" stroke-width="2" stroke-dasharray="5 4"/>' +
    t(42,140,'P') + t(306,18,'R') + t(138,142,n) + t(263,116,2*n) + t(311,59,2*n),
    `가로 ${n}, 세로 ${2*n}, 높이 ${2*n}. P와 R은 공간 대각선의 양 끝입니다.`, '공간 대각선 PR의 길이는?');
  set(hard, 2, '∠A = 90°이고 AD는 빗변에 내린 수선입니다.',
    p('M45 130 H305 L125 10 Z M125 10 V130 H137 V118 H125') +
    t(107,17,'A') + t(32,146,'B') + t(125,146,'D') + t(310,146,'C') + t(80,124,4*n) + t(215,124,9*n),
    `수선의 발 D가 빗변을 BD=${4*n}, DC=${9*n}으로 나눕니다.`, '수선 AD의 길이는?');
  const aOdd=Math.ceil(count/2), aEven=Math.floor(count/2);
  const bOdd=Math.ceil((count+1)/2), bEven=Math.floor((count+1)/2);
  set(hard, 5, '두 상자에서 카드를 독립적으로 하나씩 뽑습니다. 각 상자의 카드는 같은 가능성으로 뽑힙니다.',
    p('M40 71 H322 M40 109 H322 M121 35 V138 M213 35 V138') +
    t(167,54,'홀수') + t(263,54,'짝수') + t(79,95,'상자 A') + t(79,131,'상자 B') +
    t(168,95,aOdd) + t(264,95,aEven) + t(168,131,bOdd) + t(264,131,bEven),
    `A는 홀수 ${aOdd}장, 짝수 ${aEven}장이고 B는 홀수 ${bOdd}장, 짝수 ${bEven}장입니다. 각 상자의 카드는 같은 가능성으로 뽑힙니다.`);
}
