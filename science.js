const scienceRoundCount = 10;

const electricityConcepts = [
  ['대전', '물체가 전하를 띠게 되는 현상'],
  ['전자', '물체를 마찰할 때 한 물체에서 다른 물체로 옮겨 갈 수 있는 음전하를 띤 입자'],
  ['정전기 유도', '대전체를 접촉시키지 않고 가까이하여 도체 내부의 전하 분포가 달라지는 현상'],
  ['검전기', '금속박이 벌어지는 모습을 보고 물체의 대전 여부를 알아보는 장치'],
  ['전류', '전하의 흐름이며 세기를 A(암페어)로 나타내는 물리량'],
  ['전압', '전류를 흐르게 하는 두 지점 사이의 전기적 차이로, 단위는 V'],
  ['전기 저항', '전류가 흐르기 어려운 정도로, 단위는 Ω'],
  ['전류계', '전류를 재기 위해 측정할 부분과 직렬로 연결하는 기구'],
  ['전압계', '두 지점 사이의 전압을 재기 위해 측정할 부분과 병렬로 연결하는 기구'],
  ['도체', '구리처럼 전류가 잘 흐르는 물질'],
  ['부도체', '고무처럼 전류가 잘 흐르지 않는 물질'],
  ['반도체', '조건에 따라 전류가 흐르는 정도를 크게 바꿀 수 있는 물질'],
  ['소비 전력', '전기 기구가 1초 동안 사용하는 전기 에너지의 양'],
  ['전자석', '전류가 흐르는 코일에 철심을 넣어 자석처럼 이용하는 장치'],
  ['전동기', '자기장 속에서 전류가 흐르는 코일에 힘이 작용해 회전하는 장치'],
];

const spaceConcepts = [
  ['은하', '별, 기체, 먼지 등이 모인 거대한 천체 집단'],
  ['우리은하', '태양계가 속한 은하'],
  ['외부 은하', '우리은하 바깥에 있는 다른 은하'],
  ['은하수', '밤하늘에서 우리은하 원반의 많은 별이 이어져 보이는 밝은 띠'],
  ['은하 원반', '우리은하에서 나선팔들이 놓인 납작한 부분'],
  ['성단', '서로 가까이 모여 있는 별들의 집단'],
  ['산개 성단', '별들이 비교적 엉성하게 모여 있고 우리은하 원반에서 주로 발견되는 성단'],
  ['구상 성단', '별이 둥근 모양으로 빽빽하게 모여 있고 우리은하 원반 바깥에도 분포하는 성단'],
  ['우주 팽창', '큰 규모에서 시간이 지날수록 은하들 사이의 거리가 늘어나는 현상'],
  ['빅뱅 우주론', '우주가 매우 뜨겁고 밀도가 큰 초기 상태에서 팽창해 왔다는 설명'],
  ['인공위성', '사람이 만들어 지구 등 천체의 궤도를 돌도록 보낸 장치'],
  ['우주 탐사선', '천체의 환경이나 물질 등을 조사하려고 우주로 보내는 장치'],
  ['아폴로 11호', '사람을 처음으로 달 표면에 착륙시킨 임무'],
  ['국제우주정거장', '여러 나라가 협력해 운영하며 지구를 돌면서 실험을 수행하는 시설'],
  ['우주 망원경', '지구 대기 바깥에서 천체가 내거나 반사한 빛 등을 관측하는 기구'],
];

const nasaArtemis = 'https://www.nasa.gov/missions/artemis/nasa-shares-plans-to-accelerate-artemis-return-to-moon/';
const kasaLaunch = 'https://www.kasa.go.kr/prog/plcyBrf/brief/kor/sub01_01_04/view.do?plcyBrfNo=515';
const kasaContact = 'https://www.kasa.go.kr/prog/plcyBrf/brief/kor/sub01_01_04/view.do?plcyBrfNo=519';
const nasaWebb = 'https://science.nasa.gov/missions/webb/webb-measures-distance-to-farthest-fast-radio-burst-suggesting-origin/';
const nasaEarly = 'https://science.nasa.gov/missions/webb/nasa-webb-pushes-boundaries-of-observable-universe-closer-to-big-bang/';
const scienceNews = [
  ['우주항공청은 2026년 10월 누리호 5차 발사에서 여러 위성을 궤도에 넣었다고 발표했다.',
    '발사체와 위성의 역할을 바르게 설명한 것은?', '발사체는 위성을 목표 궤도로 운반한다.',
    ['위성이 발사체를 지상에서 들어 올린다.', '발사체는 별빛을 모으는 관측 기구다.', '위성은 궤도에 오르면 임무를 끝낸다.', '궤도에 오른 모든 위성은 달 탐사선이다.'],
    '발사체는 위성에 필요한 속도와 고도를 확보해 줍니다.', kasaLaunch],
  ['NASA는 2026년 11월 아르테미스 III에서 오리온과 달 착륙선 시험체의 도킹을 시험할 계획이라고 밝혔다.',
    '이 계획에서 도킹은 무엇을 뜻하는가?', '두 우주선이 가까이 접근해 서로 결합하는 것',
    ['두 우주선의 관측 사진을 합치는 것', '달 표면에서 암석을 채취하는 것', '지상에서 로켓 연료를 섞는 것', '우주선이 움직임을 멈추고 지상으로 떨어지는 것'],
    '도킹은 우주에서 두 기체를 서로 연결하는 기술입니다.', nasaArtemis],
  ['NASA는 2026년 10월 제임스 웹 우주 망원경의 근적외선 카메라로 빠른 전파 폭발이 일어난 은하를 관측했다고 발표했다.',
    '발표 내용을 바르게 해석한 것은?', '전파 폭발과 그 발생 은하는 각각 다른 종류의 신호로 연구할 수 있다.',
    ['웹은 전파를 직접 받아 적외선으로 바꿨다.', '발생 은하는 태양계 안에 있다.', '적외선은 전하의 흐름이다.', '망원경을 설치하면 은하 자체가 밝아진다.'],
    '전파 관측으로 폭발을 찾고 적외선 영상으로 발생 은하를 살필 수 있습니다.', nasaWebb],
  ['2026년 10월 우주항공청은 누리호가 실어 나른 큐브위성들과 지상에서 교신한 결과를 발표했다.',
    '이때 교신의 역할로 옳은 것은?', '위성 상태나 관측 자료를 지상과 주고받는다.',
    ['위성이 돌아가는 궤도를 전파가 물리적으로 붙잡는다.', '위성의 무게를 전파로 없앤다.', '수신 신호를 소리로 바꿀 때만 자료가 전달된다.', '위성이 지구 대기 안으로 내려온 뒤에만 교신한다.'],
    '위성과 지상국은 전파로 명령과 각종 자료를 주고받습니다.', kasaContact],
  ['NASA는 2026년 1월 웹 망원경이 초기 우주의 은하를 관측한 결과를 발표했다.',
    '멀리 있는 은하의 빛에서 과거 모습을 볼 수 있는 까닭은?', '빛이 은하에서 관측자에게 도착하는 데 시간이 걸려서',
    ['은하에 가까울수록 빛이 더 오래 걸려서', '빛이 우주 공간에서 움직이지 않아서', '망원경이 별의 나이를 되돌려서', '먼 은하는 모두 동시에 빛을 내기 때문에'],
    '오래전에 출발한 빛이 지금 도착하면 그때의 모습을 볼 수 있습니다.', nasaEarly],
  ['2026년 누리호 5차 발사 결과는 비행 중 받은 원격수신정보를 초기 분석해 확인했다.',
    '이 과정에 쓰인 정보에 가장 가까운 것은?', '발사체의 비행 상태를 지상에서 수신한 자료',
    ['발사 전 작성한 홍보 문구', '위성을 그린 설계도의 제목', '관람객이 고른 이름', '발사 날짜를 표시한 달력'],
    '원격수신정보로 비행 중인 발사체의 상태를 확인할 수 있습니다.', kasaLaunch],
  ['NASA의 2026년 아르테미스 발표는 달 착륙에 앞서 지구 궤도에서 장비와 절차를 시험한다는 계획을 담았다.',
    '이 단계의 과학·공학적 목적은?', '실제 임무에 앞서 장비와 절차가 제대로 작동하는지 확인한다.',
    ['지구의 자전 속도를 바꾼다.', '우주선 안에서 달 암석을 새로 만든다.', '달까지 거리의 단위를 바꾼다.', '관측 없이 성공을 확정한다.'],
    '시험으로 장비 기능과 절차를 검증하고 문제를 수정할 수 있습니다.', nasaArtemis],
  ['2026년 웹 망원경의 빠른 전파 폭발 연구에서는 폭발 신호가 온 방향과 은하 관측 자료가 필요했다.',
    '두 자료를 함께 살펴보는 이유는?', '폭발이 일어난 은하를 찾아 사건의 환경을 파악하기 위해',
    ['우리은하의 크기를 임의로 정하기 위해', '전파와 적외선의 이름을 맞바꾸기 위해', '은하의 이동 방향을 관측자가 바꾸기 위해', '망원경의 전원을 끄기 위해'],
    '폭발의 위치와 은하의 위치를 대조하면 발생 환경을 연구할 수 있습니다.', nasaWebb],
  ['우주항공청은 2026년 누리호 5차 발사에서 초소형군집위성 5기를 궤도에 넣었다고 발표했다.',
    '군집위성이라는 말에 가장 알맞은 설명은?', '여러 위성이 협력해 임무를 수행하도록 구성한 체계',
    ['별이 빽빽하게 모인 천체 집단', '위성 하나가 여러 나라의 이름을 쓰는 것', '달 주위를 도는 자연위성 무리', '태양계 원반을 이루는 별들의 모임'],
    '군집위성은 여러 인공위성이 함께 운용된다는 뜻입니다.', kasaLaunch],
  ['NASA는 2026년 웹 관측에서 매우 이른 시기의 은하가 보였다고 발표했다.',
    '초기 은하 연구가 우주 단원과 연결되는 질문은?', '우주가 팽창하면서 은하들이 어떻게 생기고 변했는가?',
    ['전압계는 몇 Ω의 저항을 가져야 하는가?', '지구 공전 궤도의 이름은 무엇인가?', '누리호의 이름은 누가 정했는가?', '건전지를 직렬 연결하면 전압이 어떻게 되는가?'],
    '초기 은하를 관측하면 우주의 변화와 은하의 형성을 연구할 수 있습니다.', nasaEarly],
];

function scienceQuestion(level, kind, prompt, clue, correct, wrong, explanation, source) {
  return { level, kind, prompt, clue, correct, options: shuffled([correct, ...wrong]), explanation, source };
}

function conceptQuestions(pool, index, kind) {
  const start = (index % 5) * 3;
  const reverse = index >= 5;
  return pool.slice(start, start + 3).map(term => {
    const clue = term[reverse ? 1 : 0];
    const answerIndex = reverse ? 0 : 1;
    const wrong = shuffled(pool.filter(other => other !== term)).slice(0, 4).map(other => other[answerIndex]);
    return scienceQuestion('하', kind, reverse ? '설명에 해당하는 용어는?' : '다음 용어의 뜻으로 가장 알맞은 것은?',
      clue, term[answerIndex], wrong, `${term[0]}의 뜻은 ‘${term[1]}’입니다.`);
  });
}

function numericQuestion(level, kind, prompt, clue, answer, unit, explanation) {
  const format = value => `${value} ${unit}`;
  const candidates = new Set([answer - 2, answer - 1, answer + 1, answer + 2, answer / 2, answer * 2, answer * 3]);
  const wrong = shuffled([...candidates].filter(value => value > 0 && value !== answer)).slice(0, 4);
  return scienceQuestion(level, kind, prompt, clue, format(answer), wrong.map(format), explanation);
}

function scienceApplications(index) {
  const n = index + 2;
  const r = 2 * n;
  const p = 10 * n;
  const current = 2 + index % 4;
  const duration = 3 + index % 5;
  const growth = 2 + index % 3;
  const medium = (kind, prompt, clue, answer, unit, explanation) =>
    numericQuestion('중', kind, prompt, clue, answer, unit, explanation);
  const [story, prompt, correct, wrong, explanation, source] = scienceNews[index];
  return [
    medium('옴의 법칙', '전류계의 측정값은?', `전원 ${current * r} V에 저항 ${r} Ω 하나를 연결했다. 전류계는 저항과 직렬이다.`,
      current, 'A', `전류는 전압 ÷ 저항이므로 ${current * r} ÷ ${r} = ${current} A입니다.`),
    medium('실험 자료 해석', '표에 나타난 저항의 크기는?', `전압(V)  ${n}  →  ${2 * n}  →  ${3 * n}\n전류(A)  0.5  →  1.0  →  1.5`,
      r, 'Ω', `같은 열의 전압을 전류로 나눕니다. ${n} ÷ 0.5 = ${r} Ω입니다.`),
    medium('저항의 연결', '두 저항의 합성 저항은?', `${r} Ω과 ${n} Ω의 저항을 한 줄로 이어 직렬 연결했다.`,
      r + n, 'Ω', `직렬에서는 각 저항을 더합니다. ${r} + ${n} = ${r + n} Ω입니다.`),
    medium('전기 에너지', '실험 장치가 사용한 전기 에너지는?', `소비 전력이 ${p} W인 장치를 ${duration}초 동안 사용했다.`,
      p * duration, 'J', `전기 에너지는 소비 전력 × 시간입니다. ${p} × ${duration} = ${p * duration} J입니다.`),
    medium('소비 전력', '이 기구의 소비 전력은?', `전압 ${n + 1} V가 걸린 소형 전기 기구에 2 A의 전류가 흐른다.`,
      2 * (n + 1), 'W', `소비 전력은 전압 × 전류입니다. ${n + 1} × 2 = ${2 * (n + 1)} W입니다.`),
    medium('우주 팽창 모형', '팽창 뒤 두 점 사이의 거리는?', `풍선 위의 두 점 P와 Q는 ${n + 1} cm 떨어져 있다. 풍선을 불었더니 표면을 따라 잰 모든 거리가 ${growth}배가 됐다.`,
      growth * (n + 1), 'cm', `${n + 1} cm에 ${growth}를 곱하면 ${growth * (n + 1)} cm입니다.`),
    scienceQuestion('중', '성단 자료 해석', '두 성단의 종류가 바르게 짝지어진 것은?',
      `A: 원반 안에서 ${n * 80}여 개의 별이 엉성하게 모여 있다.\nB: 원반 바깥에서 별이 둥글고 빽빽하게 모여 있다.`,
      'A 산개 성단 / B 구상 성단', ['A 구상 성단 / B 산개 성단', 'A 산개 성단 / B 산개 성단', 'A 구상 성단 / B 구상 성단', 'A 외부 은하 / B 산개 성단'],
      'A는 별이 성기게 모인 산개 성단이고, B는 둥글고 빽빽한 구상 성단입니다.'),
    scienceQuestion('중', '과학 뉴스', prompt, story, correct, wrong, explanation, source),
  ];
}

function scienceReasoning(index) {
  const n = index + 2;
  const r = n * 2;
  const series = n + index % 3;
  const total = n + series;
  const current = 3 + index % 4;
  const parallelFactor = 2 + index % 3;
  const parallelCurrent = (parallelFactor + 1) * 2;
  const ratio = 2 + index % 3;
  const hard = (kind, prompt, clue, answer, unit, explanation) =>
    numericQuestion('상', kind, prompt, clue, answer, unit, explanation);
  const signs = index % 2 ? ['양', '음'] : ['음', '양'];
  const approach = index % 4 < 2 ? '더 벌어졌다' : '조금 오므라들었다';
  const plate = [
    `처음과 같은 ${signs[0]}전하`,
    `가까이 댄 막대와 반대인 ${signs[1]}전하`,
  ];
  return [
    hard('복합 회로', '회로 전체에 흐르는 전류는?',
      `${r} Ω 저항 2개를 병렬 연결하고, 이 묶음에 ${series} Ω 저항을 직렬로 연결했다. 전원은 ${current * total} V이다.`,
      current, 'A', `병렬 묶음은 ${n} Ω, 전체는 ${total} Ω입니다. 전류는 ${current * total} ÷ ${total} = ${current} A입니다.`),
    hard('병렬 회로', '전원에서 나오는 전체 전류는?',
      `${r} Ω과 ${r * parallelFactor} Ω을 각각 병렬로 연결해 ${2 * r * parallelFactor} V를 걸었다. 전원과 전선은 이상적이다.`,
      parallelCurrent, 'A', `각 가지에 ${2 * parallelFactor} A와 2 A가 흐릅니다. 전체 전류는 두 전류의 합인 ${parallelCurrent} A입니다.`),
    hard('전력과 에너지', '두 장치가 사용한 전기 에너지의 합은?',
      `A는 ${2 * n} W로 6초 작동했다. B는 ${n} V에서 3 A가 흐르며 4초 작동했다.`,
      24 * n, 'J', `A는 ${12 * n} J, B도 ${12 * n} J를 써서 합은 ${24 * n} J입니다.`),
    scienceQuestion('상', '정전기 실험', '막대를 대기 전, 검전기의 상태는?',
      `실험 ${index + 1}. 이미 대전되어 금속박이 벌어진 검전기에 ${signs[0]}전하로 대전된 막대를 접촉 없이 조금 가까이 했다. 금속박이 ${approach}.`,
      plate[approach === '더 벌어졌다' ? 0 : 1],
      [plate[approach === '더 벌어졌다' ? 1 : 0], '전기적으로 중성', '금속박만 중성인 상태', '이 조건에서 전하의 종류를 판단할 수 없음'],
      '같은 종류의 대전체에 금속박은 더 벌어지고, 다른 종류에는 처음에 오므라듭니다.'),
    scienceQuestion('상', '전동기 실험', '조건을 바꾼 뒤, 처음과 비교한 코일이 받는 힘은?',
      `실험 ${index + 1}. 같은 자세의 코일에 대해 전류 방향과 자석의 N·S극을 각각 반대로 바꾼다. 다른 조건은 같고 전류 세기만 ${index % 2 ? '감소' : '증가'}시킨다.`,
      `방향은 같고 세기는 ${index % 2 ? '작아진다' : '커진다'}.`,
      [`방향은 반대이고 세기는 ${index % 2 ? '작아진다' : '커진다'}.`, '방향도 세기도 변하지 않는다.',
        `방향은 같고 세기는 ${index % 2 ? '커진다' : '작아진다'}.`, '두 방향이 모두 바뀌면 힘이 항상 0이다.'],
      `방향을 두 번 뒤집어 회전시키는 힘의 방향은 같습니다. 전류가 ${index % 2 ? '작아져 힘은 약해집니다' : '커져 힘은 강해집니다'}.`),
    hard('우주 팽창 자료', '팽창 뒤 Q와 R 사이의 거리는?',
      `세 은하를 나타내는 점 P·Q·R이 이 순서로 일직선에 있다. 팽창 전 PQ는 ${n} cm, PR은 ${3 * n} cm였다. 팽창 뒤 PQ가 ${ratio * n} cm가 됐고 모든 간격은 같은 배율로 늘었다.`,
      2 * n * ratio, 'cm', `처음 QR은 ${3 * n} − ${n} = ${2 * n} cm입니다. ${ratio}배 하면 ${2 * n * ratio} cm입니다.`),
  ];
}

function makeScienceSet(index) {
  return [
    ...shuffled([
      ...conceptQuestions(electricityConcepts, index, '전기와 자기'),
      ...conceptQuestions(spaceConcepts, index, '은하와 우주 탐사'),
    ]),
    ...shuffled(scienceApplications(index)),
    ...shuffled(scienceReasoning(index)),
  ];
}
