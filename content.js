// All the wording lives here, so you can edit the text without touching how the page works.
// Answers are listed from lowest to highest: the first scores 0, the second 1, the third 2.
window.DECISION_CONTENT = {
  examples: ['Sort incoming support emails', 'Approve a customer refund', 'Draft social media posts', 'Choose a new supplier'],

  questions: [
    {
      measures: 'ambiguity',
      text: 'Are there clear rules for getting this right?',
      answers: ['Yes, I could write them down', 'Some rules, some judgment', 'It’s mostly judgment']
    },
    {
      measures: 'ambiguity',
      text: 'Would two experienced people reach the same answer?',
      answers: ['Almost always', 'Usually', 'They would often disagree']
    },
    {
      measures: 'ambiguity',
      text: 'Is the information you need complete and reliable?',
      answers: ['Yes, nearly always', 'Mostly, with some gaps', 'It’s often missing or unclear']
    },
    {
      measures: 'risk',
      // A serious worst case counts as high risk however the other risk questions are answered.
      seriousAnswerMeansHighRisk: true,
      text: 'What happens if the decision is wrong?',
      answers: ['A small annoyance', 'Lost time or money we could absorb', 'Serious harm to people, finances, legal standing or trust']
    },
    {
      measures: 'risk',
      text: 'How easily could you undo a mistake?',
      answers: ['Quickly and fully', 'With some effort', 'It would be hard or impossible']
    },
    {
      measures: 'risk',
      text: 'Would someone spot a mistake before it causes a problem?',
      answers: ['Yes, almost always', 'Sometimes', 'Probably not']
    }
  ],

  // The order matches the grid on screen: top row first, left to right.
  types: [
    {
      id: 'consequential', name: 'Consequential', ambiguity: 'low', risk: 'high', short: 'AI helps, people approve',
      title: 'Let AI prepare it. You approve it.',
      summary: 'The rules are clear, but getting this wrong would hurt. This is what approval matrices are for.',
      ai: 'Gather the facts, apply the rules and recommend an answer.',
      people: 'Approve the decisions that matter most, handle exceptions and check results regularly.',
      next: 'Write your approval matrix. Start with what AI must never decide alone, such as anything above a set amount.'
    },
    {
      id: 'strategic', name: 'Strategic', ambiguity: 'high', risk: 'high', short: 'People lead, AI supports',
      title: 'This one stays with you',
      summary: 'There’s no single right answer, and getting it wrong would hurt. AI can sit in the meeting. It doesn’t get a vote.',
      ai: 'Collect information, compare options and challenge your assumptions.',
      people: 'Define the problem, weigh the trade-offs, decide and own the outcome.',
      next: 'Ask AI for the strongest case against your preferred option before you decide.'
    },
    {
      id: 'routine', name: 'Routine', ambiguity: 'low', risk: 'low', short: 'AI does most of it',
      title: 'Hand this one to AI',
      summary: 'The rules are clear, and mistakes are small and fixable. If you can write the SOP, AI can follow it.',
      ai: 'Handle the task from start to finish once it has proved reliable.',
      people: 'Set the rules, watch closely during probation, then spot-check.',
      next: 'Run AI alongside your current process and compare the results before you switch over.'
    },
    {
      id: 'exploratory', name: 'Exploratory', ambiguity: 'high', risk: 'low', short: 'AI and people together',
      title: 'Brainstorm this one with AI',
      summary: 'There are plenty of good answers, and a miss won’t hurt much. Good place to experiment.',
      ai: 'Generate options, drafts and variations quickly.',
      people: 'Set the goal, choose what’s good and learn from how it performs.',
      next: 'Try three AI versions of one real piece of work and note what you changed.'
    }
  ],

  checklist: [
    'One named person owns the results',
    'AI can only reach the information and tools it needs',
    'You can see a record of what it did and when',
    'You know how to pause it and who can do that'
  ]
};
