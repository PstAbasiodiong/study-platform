import { useEffect, useMemo, useState } from 'react';
import { getSubjectName, lessons, questions, subjects } from '@study/content';

const navItems = ['Overview', 'Lessons', 'Practice', 'My notes'];
const readSavedNotes = () => {
  try { return JSON.parse(localStorage.getItem('study-notes') || '{}'); }
  catch { return {}; }
};

function App() {
  const [page, setPage] = useState('Overview');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [notes, setNotes] = useState(readSavedNotes);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [testActive, setTestActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);
  const [testAnswers, setTestAnswers] = useState({});
  const visibleQuestions = useMemo(() => subjectFilter === 'all'
    ? questions : questions.filter((question) => question.subjectId === subjectFilter), [subjectFilter]);
  const question = visibleQuestions[questionIndex % Math.max(visibleQuestions.length, 1)];
  const studiedCount = Number(localStorage.getItem('study-lessons-done') || 0);

  useEffect(() => { localStorage.setItem('study-notes', JSON.stringify(notes)); }, [notes]);
  useEffect(() => {
    if (!testActive) return undefined;
    const timer = window.setInterval(() => setSecondsLeft((remaining) => {
      if (remaining <= 1) { window.clearInterval(timer); setTestActive(false); return 0; }
      return remaining - 1;
    }), 1000);
    return () => window.clearInterval(timer);
  }, [testActive]);
  useEffect(() => { setQuestionIndex(0); setAnswer(null); setShowAnswer(false); }, [subjectFilter]);

  const startTest = () => { setSecondsLeft(10 * 60); setTestAnswers({}); setTestActive(true); setPage('Practice'); };
  const nextQuestion = () => {
    setQuestionIndex((index) => (index + 1) % visibleQuestions.length);
    setAnswer(null);
    setShowAnswer(false);
  };
  const choosePage = (item) => { setPage(item); setTestActive(false); };
  const markLessonDone = (id) => {
    const done = JSON.parse(localStorage.getItem('study-lessons-done-ids') || '[]');
    if (!done.includes(id)) {
      localStorage.setItem('study-lessons-done-ids', JSON.stringify([...done, id]));
      localStorage.setItem('study-lessons-done', String(done.length + 1));
    }
  };
  const doneIds = JSON.parse(localStorage.getItem('study-lessons-done-ids') || '[]');

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#overview" onClick={() => choosePage('Overview')}><span className="brand-mark">s.</span><span>studywell</span></a>
      <div className="side-label">YOUR SPACE</div>
      <nav>{navItems.map((item, index) => <button key={item} className={`nav-item ${page === item ? 'active' : ''}`} onClick={() => choosePage(item)}><span className="nav-icon">{['⌂', '▤', '◉', '✎'][index]}</span>{item}</button>)}</nav>
      <div className="sidebar-bottom"><div className="streak-icon">✦</div><strong>Small steps add up.</strong><p>A little practice today makes tomorrow easier.</p></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="mobile-brand"><span className="brand-mark">s.</span> studywell</div><span className="eyebrow">YOUR LEARNING SPACE</span><div className="avatar">S</div></header>
      {page === 'Overview' && <section className="page-content">
        <div className="welcome-row"><div><p className="eyebrow">MONDAY, LET'S MAKE IT COUNT</p><h1>A little progress<br /><em>goes a long way.</em></h1><p className="muted lead">Pick up where you left off, or try something new.</p></div><div className="welcome-art" aria-hidden="true"><div className="sun"/><div className="art-book">✦</div><div className="art-leaf">〰</div></div></div>
        <div className="stat-row"><div className="stat-card"><span className="stat-icon green">↗</span><div><strong>{studiedCount}</strong><span>lessons completed</span></div></div><div className="stat-card"><span className="stat-icon peach">◎</span><div><strong>{questions.length}</strong><span>practice questions</span></div></div><div className="stat-card"><span className="stat-icon yellow">◷</span><div><strong>10 min</strong><span>quick mock test</span></div></div></div>
        <div className="section-heading"><div><p className="eyebrow">YOUR SUBJECTS</p><h2>Choose what to focus on</h2></div><button className="text-button" onClick={() => choosePage('Lessons')}>Browse lessons <span>→</span></button></div>
        <div className="subject-grid">{subjects.map((subject, index) => <button key={subject.id} className={`subject-card subject-${index}`} onClick={() => { setSubjectFilter(subject.id); choosePage('Lessons'); }}><div className="subject-top"><span className="subject-symbol">{['∑', 'Aa', '✳'][index]}</span><span className="arrow">↗</span></div><h3>{subject.name}</h3><p>{subject.detail}</p><div className="subject-progress"><span><i style={{ width: `${[42, 24, 16][index]}%` }}/></span><small>{[3, 2, 1][index]} topics</small></div></button>)}</div>
        <div className="bottom-grid"><div className="continue-card"><div><p className="eyebrow">PICK UP WHERE YOU LEFT OFF</p><h3>Solving linear equations</h3><p className="muted">A quick lesson in keeping equations balanced.</p><button className="button primary" onClick={() => { setSubjectFilter('all'); choosePage('Lessons'); }}>Continue learning <span>→</span></button></div><div className="continue-art">x + 3<br /><span>= 8</span></div></div><div className="test-card"><div className="test-icon">◷</div><p className="eyebrow">READY WHEN YOU ARE</p><h3>Test what you know</h3><p>Take a short, timed practice set.</p><button className="button dark" onClick={startTest}>Start a 10-min test <span>→</span></button></div></div>
      </section>}
      {page === 'Lessons' && <section className="page-content inner-page"><p className="eyebrow">LEARN AT YOUR PACE</p><h1>Your lessons</h1><p className="muted lead">Short, focused guides to help ideas stick.</p><div className="filter-row"><button className={subjectFilter === 'all' ? 'filter active-filter' : 'filter'} onClick={() => setSubjectFilter('all')}>All subjects</button>{subjects.map((subject) => <button key={subject.id} className={subjectFilter === subject.id ? 'filter active-filter' : 'filter'} onClick={() => setSubjectFilter(subject.id)}>{subject.name}</button>)}</div><div className="lesson-list">{lessons.filter((lesson) => subjectFilter === 'all' || lesson.subjectId === subjectFilter).map((lesson, index) => <article className="lesson-card" key={lesson.id}><div className={`lesson-num tone-${index % 3}`}>{String(index + 1).padStart(2, '0')}</div><div className="lesson-main"><span className="eyebrow">{getSubjectName(lesson.subjectId)} · {lesson.duration}</span><h3>{lesson.title}</h3><p>{lesson.summary}</p><details className="lesson-detail"><summary>Open lesson notes</summary><p className="lesson-notes">{lesson.notes}</p></details></div><button className={`button ${doneIds.includes(lesson.id) ? 'done-button' : 'outline'}`} onClick={() => markLessonDone(lesson.id)}>{doneIds.includes(lesson.id) ? '✓ Completed' : 'Mark complete'}</button></article>)}</div></section>}
      {page === 'Practice' && <section className="page-content inner-page"><p className="eyebrow">PRACTICE MAKES PROGRESS</p><h1>{testActive ? 'Timed practice' : 'Practice questions'}</h1><p className="muted lead">Try a question, then review the explanation.</p><div className="practice-toolbar"><select aria-label="Filter by subject" value={subjectFilter} onChange={(event) => setSubjectFilter(event.target.value)}><option value="all">All subjects</option>{subjects.map((subject) => <option value={subject.id} key={subject.id}>{subject.name}</option>)}</select>{testActive ? <div className="timer">◷ {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')} left</div> : <button className="button outline" onClick={startTest}>Start 10-min mock test</button>}</div>{question ? <article className="question-card"><div className="question-meta"><span className="eyebrow">QUESTION {questionIndex + 1} OF {visibleQuestions.length}</span><span className="difficulty">{getSubjectName(question.subjectId)} · {question.difficulty}</span></div><h2>{question.prompt}</h2><div className="answer-list">{question.options.map((option, index) => <button key={option} disabled={showAnswer} className={`answer-option ${answer === index ? 'selected' : ''} ${showAnswer && index === question.answerIndex ? 'correct' : ''} ${showAnswer && answer === index && index !== question.answerIndex ? 'incorrect' : ''}`} onClick={() => setAnswer(index)}><span className="option-letter">{String.fromCharCode(65 + index)}</span>{option}</button>)}</div><div className="question-footer">{showAnswer ? <p className="explanation"><strong>{answer === question.answerIndex ? 'That’s right!' : 'Let’s learn from it.'}</strong> {question.explanation}</p> : <span className="muted">Choose one answer</span>}{!showAnswer ? <button className="button primary" disabled={answer === null} onClick={() => { setShowAnswer(true); if (testActive) setTestAnswers({ ...testAnswers, [question.id]: answer }); }}>Check answer</button> : <button className="button primary" onClick={nextQuestion}>Next question <span>→</span></button>}</div>{testActive && <button className="finish-test" onClick={() => setTestActive(false)}>Finish test</button>}</article> : <p>No questions available for this subject yet.</p>}</section>}
      {page === 'My notes' && <section className="page-content inner-page"><p className="eyebrow">YOUR PERSONAL STUDY SPACE</p><h1>My notes</h1><p className="muted lead">Keep the ideas you want to come back to. Notes save on this device.</p><div className="notes-grid">{lessons.map((lesson) => <article className="note-card" key={lesson.id}><span className="eyebrow">{getSubjectName(lesson.subjectId)}</span><h3>{lesson.title}</h3><textarea aria-label={`Notes for ${lesson.title}`} placeholder="Write a note or reminder…" value={notes[lesson.id] ?? ''} onChange={(event) => setNotes({ ...notes, [lesson.id]: event.target.value })}/><span className="save-label">Saved on this device</span></article>)}</div></section>}
      <footer className="footer">A calm place to learn, one step at a time <span>✦</span></footer>
    </main>
  </div>;
}

export default App;
