export const subjects = [
  { id: 'math', name: 'Mathematics', detail: 'Build confidence one problem at a time.', color: '#315f54' },
  { id: 'english', name: 'English', detail: 'Reading, language, and clear communication.', color: '#a65e3b' },
  { id: 'biology', name: 'Biology', detail: 'Explore the systems that make life work.', color: '#66764a' }
];

export const lessons = [
  {
    id: 'linear-equations', subjectId: 'math', title: 'Solving linear equations', duration: '8 min',
    summary: 'Use inverse operations to isolate a variable while keeping both sides balanced.',
    notes: 'A linear equation has a variable raised to the first power.\n\nTo solve it, use inverse operations on both sides. For 3x + 5 = 20, subtract 5 from both sides, then divide by 3. So x = 5.\n\nCheck your answer by substituting it into the original equation.'
  },
  {
    id: 'reading-for-evidence', subjectId: 'english', title: 'Reading for evidence', duration: '6 min',
    summary: 'Support an interpretation with specific details from a passage.',
    notes: 'A strong reading response makes a claim, gives a relevant detail from the text, and explains how that detail supports the claim.\n\nDistinguish what the text states directly from what you infer. An inference should be supported by more than a guess.'
  },
  {
    id: 'cell-structure', subjectId: 'biology', title: 'Cell structure and function', duration: '9 min',
    summary: 'Connect the roles of the nucleus, membrane, and mitochondria.',
    notes: 'The cell membrane regulates what enters and leaves a cell. The nucleus stores genetic information and helps direct cell activity. Mitochondria release usable energy from nutrients.\n\nStructure and function are connected: each part has features suited to its role.'
  }
];

export const questions = [
  {
    id: 'math-001', subjectId: 'math', difficulty: 'Easy',
    prompt: 'Solve for x: 3x + 5 = 20.',
    options: ['3', '5', '7', '15'], answerIndex: 1,
    explanation: 'Subtract 5 from both sides to get 3x = 15, then divide by 3. Therefore, x = 5.'
  },
  {
    id: 'math-002', subjectId: 'math', difficulty: 'Easy',
    prompt: 'What is the area of a rectangle that is 8 cm long and 3 cm wide?',
    options: ['11 cm²', '22 cm²', '24 cm²', '48 cm²'], answerIndex: 2,
    explanation: 'Area is length multiplied by width: 8 × 3 = 24 cm².'
  },
  {
    id: 'english-001', subjectId: 'english', difficulty: 'Easy',
    prompt: 'Which sentence uses a semicolon correctly?',
    options: ['The rain stopped; we went outside.', 'The rain; stopped we went outside.', 'The rain stopped; because we went outside.', 'The rain; and we went outside.'], answerIndex: 0,
    explanation: 'A semicolon can join two closely related independent clauses. Both parts can stand as complete sentences.'
  },
  {
    id: 'biology-001', subjectId: 'biology', difficulty: 'Easy',
    prompt: 'Which cell structure controls what enters and leaves the cell?',
    options: ['Nucleus', 'Cell membrane', 'Mitochondrion', 'Ribosome'], answerIndex: 1,
    explanation: 'The cell membrane is a selective barrier that regulates movement into and out of the cell.'
  }
];

export const getSubjectName = (subjectId) => subjects.find((subject) => subject.id === subjectId)?.name ?? 'General';
