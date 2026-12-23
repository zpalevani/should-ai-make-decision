const { examples, questions, types, checklist } = window.DECISION_CONTENT;
const HIGH_SCORE = 3; // Each side scores 0 to 6, so 3 is the midpoint.

const find = selector => document.querySelector(selector);
const screens = ['#start-screen', '#question-screen', '#result-screen'];

let task = '';
let currentQuestion = 0;
let chosenAnswers = [];
let currentResult = null;

function getResult(answerScores) {
  const totals = { ambiguity: 0, risk: 0 };
  let hasSeriousRisk = false;

  questions.forEach((question, index) => {
    totals[question.measures] += answerScores[index];
    if (question.seriousAnswerMeansHighRisk && answerScores[index] === 2) hasSeriousRisk = true;
  });

  const ambiguity = totals.ambiguity >= HIGH_SCORE ? 'high' : 'low';
  const risk = totals.risk >= HIGH_SCORE || hasSeriousRisk ? 'high' : 'low';
  const isNearMiddle = score => score === HIGH_SCORE || score === HIGH_SCORE - 1;

  return {
    type: types.find(type => type.ambiguity === ambiguity && type.risk === risk),
    closeOnAmbiguity: isNearMiddle(totals.ambiguity),
    // A serious worst case settles the risk level, so it is never a close call.
    closeOnRisk: isNearMiddle(totals.risk) && !hasSeriousRisk
  };
}

function showScreen(selector) {
  screens.forEach(screen => { find(screen).hidden = screen !== selector; });
  window.scrollTo(0, 0);
}

function showQuestion() {
  const question = questions[currentQuestion];
  find('#progress-label').textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  find('#progress-bar').value = currentQuestion + 1;
  find('#question-text').textContent = question.text;
  find('#question-error').textContent = '';
  find('#next-button').textContent = currentQuestion === questions.length - 1 ? 'See my result' : 'Next';

  find('#answers').replaceChildren(...question.answers.map((answer, score) => {
    const label = document.createElement('label');
    label.className = 'answer';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'answer';
    radio.value = score;
    radio.checked = chosenAnswers[currentQuestion] === score;
    const text = document.createElement('span');
    text.textContent = answer;
    label.append(radio, text);
    return label;
  }));

  showScreen('#question-screen');
  // Moving focus tells screen reader users that the question changed.
  find('#question-text').focus({ preventScroll: true });
}

function getCloseCallText(result) {
  if (result.closeOnAmbiguity && result.closeOnRisk) return 'This was a close call on both ambiguity and risk. If you’re unsure, choose more human oversight.';
  if (result.closeOnRisk) return 'This was a close call on risk. If you’re unsure, choose more human oversight.';
  if (result.closeOnAmbiguity) return 'This was a close call on ambiguity. Ask a colleague how they would answer.';
  return '';
}

function showResult() {
  currentResult = getResult(chosenAnswers);
  const { type } = currentResult;

  find('#result-title').textContent = type.title;
  find('#result-summary').textContent = type.summary;
  find('#close-call').textContent = getCloseCallText(currentResult);
  find('#result-ai').textContent = type.ai;
  find('#result-people').textContent = type.people;
  find('#result-next').textContent = type.next;
  find('#copy-status').textContent = '';

  find('#matrix').replaceChildren(...types.map(gridType => {
    const cell = document.createElement('div');
    const isMatch = gridType.id === type.id;
    cell.className = isMatch ? 'cell match' : 'cell';
    const name = document.createElement('strong');
    name.textContent = gridType.name;
    const short = document.createElement('span');
    short.textContent = gridType.short;
    cell.append(name, short);
    if (isMatch) {
      const marker = document.createElement('em');
      marker.textContent = 'Your task';
      cell.append(marker);
    }
    return cell;
  }));

  showScreen('#result-screen');
  find('#result-title').focus({ preventScroll: true });
}

async function copyResult() {
  const { type } = currentResult;
  const text = [
    `Task: ${task}`,
    `Decision type: ${type.name}`,
    type.title,
    `What AI can do: ${type.ai}`,
    `What people should do: ${type.people}`,
    `Next step: ${type.next}`
  ].join('\n');

  try {
    await navigator.clipboard.writeText(text);
    find('#copy-status').textContent = 'Result copied.';
  } catch {
    find('#copy-status').textContent = 'Your browser blocked copying. Select the text on the page and copy it instead.';
  }
}

find('#examples').replaceChildren(...examples.map(example => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = example;
  button.addEventListener('click', () => {
    find('#task-input').value = example;
    find('#task-error').textContent = '';
  });
  return button;
}));

find('#checklist').replaceChildren(...checklist.map(item => {
  const listItem = document.createElement('li');
  listItem.textContent = item;
  return listItem;
}));

find('#task-form').addEventListener('submit', event => {
  event.preventDefault();
  task = find('#task-input').value.trim();
  if (!task) {
    find('#task-error').textContent = 'Enter a task or choose an example to start.';
    find('#task-input').focus();
    return;
  }
  document.querySelectorAll('.task-text').forEach(element => { element.textContent = task; });
  currentQuestion = 0;
  chosenAnswers = [];
  showQuestion();
});

find('#answers').addEventListener('change', event => {
  chosenAnswers[currentQuestion] = Number(event.target.value);
  find('#question-error').textContent = '';
});

find('#question-form').addEventListener('submit', event => {
  event.preventDefault();
  if (chosenAnswers[currentQuestion] === undefined) {
    find('#question-error').textContent = 'Choose the closest answer to continue.';
    return;
  }
  if (currentQuestion === questions.length - 1) {
    showResult();
    return;
  }
  currentQuestion += 1;
  showQuestion();
});

find('#back-button').addEventListener('click', () => {
  if (currentQuestion === 0) {
    showScreen('#start-screen');
    find('#task-input').focus();
    return;
  }
  currentQuestion -= 1;
  showQuestion();
});

find('#restart-button').addEventListener('click', () => {
  find('#task-input').value = '';
  showScreen('#start-screen');
  find('#task-input').focus();
});

find('#copy-button').addEventListener('click', copyResult);
find('#year').textContent = new Date().getFullYear();
