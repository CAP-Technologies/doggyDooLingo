"use client";

import { useEffect, useState } from "react";
import dutchLessons from "@/data/lessons/dutch.json";
import frenchLessons from "@/data/lessons/french.json";

type Language = "dutch" | "french";
type Exercise = {
  type: "sentence" | "choice" | "listening";
  prompt: string;
  answer: string;
  words?: string[];
  options?: string[];
  phrase?: string;
};
type Lesson = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  exercises: Exercise[];
};
type StreakData = { streak: number; lastCompletedDate: string; completedToday: boolean };

const lessonsByLanguage: Record<Language, Lesson[]> = {
  dutch: dutchLessons as Lesson[],
  french: frenchLessons as Lesson[],
};
const emptyStreak: StreakData = { streak: 0, lastCompletedDate: "", completedToday: false };
const dateKey = (date: Date) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

function readStreak(): StreakData {
  try {
    const saved = localStorage.getItem("doggy-streak");
    if (!saved) return emptyStreak;
    const parsed = JSON.parse(saved) as StreakData;
    return {
      ...parsed,
      completedToday: parsed.lastCompletedDate === dateKey(new Date()) && parsed.completedToday === true,
    };
  } catch {
    return emptyStreak;
  }
}

function Toby({ happy }: { happy: boolean }) {
  return (
    <svg className={`toby-art ${happy ? "toby-happy" : "toby-hungry"}`} viewBox="0 0 230 210" role="img" aria-label={happy ? "Happy Toby the dog" : "Hungry Toby the dog"}>
      <ellipse cx="119" cy="190" rx="82" ry="12" fill="#e8dfd3" />
      <path className="tail" d="M178 119 C210 112 215 83 201 76" fill="none" stroke="#a96837" strokeWidth="18" strokeLinecap="round" />
      <path d="M75 136 C66 161 67 177 71 181 L94 181 L97 148 M139 148 L143 180 L166 180 C171 176 166 151 157 136" fill="#d9945b" stroke="#7c4b2e" strokeWidth="4" strokeLinejoin="round" />
      <path d="M67 75 C44 62 31 81 43 112 C50 130 65 133 82 121 M157 77 C179 62 198 78 190 108 C185 127 168 135 151 122" fill="#b97543" stroke="#7c4b2e" strokeWidth="4" strokeLinejoin="round" />
      <path d="M68 73 C78 49 98 40 119 42 C145 43 162 60 166 86 L162 121 C155 146 139 158 117 159 C93 158 75 143 68 120 Z" fill="#e7a76e" stroke="#7c4b2e" strokeWidth="4" />
      <path d="M70 74 C63 51 72 31 93 38 C106 42 106 54 101 67 M155 67 C155 44 170 31 184 45 C193 54 184 72 170 84" fill="#a96837" stroke="#7c4b2e" strokeWidth="4" />
      <path d="M82 105 C90 96 99 98 104 105" fill="none" stroke="#70482f" strokeWidth="4" strokeLinecap="round" />
      <path d="M131 105 C139 97 148 99 153 106" fill="none" stroke="#70482f" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="95" cy="110" rx="4" ry="6" fill="#47342a" />
      <ellipse cx="141" cy="110" rx="4" ry="6" fill="#47342a" />
      {!happy && <><path d="M87 94 L102 98 M134 98 L149 94" stroke="#70482f" strokeWidth="3" strokeLinecap="round" /><path d="M93 117 C98 114 102 115 105 119 M132 119 C136 115 141 114 145 117" stroke="#78b9d1" strokeWidth="4" strokeLinecap="round" /></>}
      <ellipse cx="118" cy="126" rx="15" ry="10" fill="#f7d6b2" />
      <path d="M108 123 Q118 112 128 123 Q118 133 108 123" fill="#50362b" />
      <path d={happy ? "M108 133 Q118 144 129 132" : "M108 140 Q118 130 129 140"} fill="none" stroke="#70482f" strokeWidth="3" strokeLinecap="round" />
      {happy && <path d="M77 88 l-11 -7 M165 90 l11 -8" stroke="#f1c15a" strokeWidth="4" strokeLinecap="round" />}
      <ellipse cx="116" cy="182" rx="20" ry="7" fill="#f8eee2" stroke="#7c4b2e" strokeWidth="3" />
      <path d={happy ? "M96 180 Q116 185 136 180" : "M96 181 Q116 177 136 181"} fill="none" stroke="#7c4b2e" strokeWidth="3" />
      {happy && <><circle cx="91" cy="72" r="4" fill="#f0c24f" /><circle cx="171" cy="55" r="3" fill="#f0c24f" /></>}
    </svg>
  );
}

function Bowl({ full }: { full: boolean }) {
  return (
    <svg className="bowl-art" viewBox="0 0 80 60" role="img" aria-label={full ? "Full food bowl" : "Empty food bowl"}>
      {full && <><circle cx="25" cy="22" r="5" fill="#b9793d" /><circle cx="38" cy="17" r="5" fill="#d99a52" /><circle cx="51" cy="21" r="5" fill="#b9793d" /><circle cx="33" cy="28" r="5" fill="#d99a52" /><circle cx="47" cy="29" r="5" fill="#bd7d40" /></>}
      <path d="M12 31 Q40 37 68 31 L61 51 Q40 59 19 51 Z" fill={full ? "#e88460" : "#c7bdb1"} stroke="#70482f" strokeWidth="3" strokeLinejoin="round" />
      <path d="M12 31 Q40 37 68 31 Q40 24 12 31Z" fill={full ? "#faab7d" : "#ddd4c9"} stroke="#70482f" strokeWidth="3" />
      <path d="M26 49 Q40 53 54 49" fill="none" stroke="#70482f" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CameoDog({ name, coat, accessory }: { name: string; coat: string; accessory: string }) {
  return (
    <div className="cameo">
      <svg viewBox="0 0 62 62" role="img" aria-label={`${name} cheering`}>
        <ellipse cx="31" cy="32" rx="22" ry="21" fill={coat} stroke="#70482f" strokeWidth="2.5" />
        <path d="M16 18 Q4 8 9 30 Q11 39 20 34 M46 18 Q59 9 53 31 Q51 39 43 34" fill={accessory} stroke="#70482f" strokeWidth="2.5" />
        <circle cx="24" cy="30" r="2.5" fill="#43332a" /><circle cx="38" cy="30" r="2.5" fill="#43332a" />
        <ellipse cx="31" cy="38" rx="7" ry="5" fill="#f3d5b6" /><ellipse cx="31" cy="36" rx="3" ry="2" fill="#48352a" />
        <path d="M25 42 Q31 48 37 42" fill="none" stroke="#70482f" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span>{name}</span>
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("dutch");
  const [streak, setStreak] = useState<StreakData>(emptyStreak);
  const [simulatedMiss, setSimulatedMiss] = useState(false);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [lessonComplete, setLessonComplete] = useState(false);
  const lessons = lessonsByLanguage[language] as Lesson[];
  const fed = streak.completedToday && !simulatedMiss;
  const [progress, setProgress] = useState(0);

  useEffect(() => setStreak(readStreak()), []);
  useEffect(() => {
    setProgress(lessons.filter((lesson) => hasLessonDone(language, lesson.id)).length);
  }, [language, lessonComplete, lessons]);

  function completeLesson() {
    const today = dateKey(new Date());
    const previous = readStreak();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const nextStreak = previous.completedToday
      ? previous.streak
      : previous.lastCompletedDate === dateKey(yesterday) ? previous.streak + 1 : 1;
    const saved: StreakData = { streak: nextStreak, lastCompletedDate: today, completedToday: true };
    localStorage.setItem("doggy-streak", JSON.stringify(saved));
    const done: string[] = JSON.parse(localStorage.getItem("doggy-done") || "[]");
    const lessonKey = `${language}-${activeLesson?.id}`;
    if (!done.includes(lessonKey)) localStorage.setItem("doggy-done", JSON.stringify([...done, lessonKey]));
    setStreak(saved);
    setSimulatedMiss(false);
    setLessonComplete(true);
  }

  function simulateMiss() {
    const previous = readStreak();
    const saved: StreakData = { streak: 0, lastCompletedDate: previous.lastCompletedDate, completedToday: false };
    localStorage.setItem("doggy-streak", JSON.stringify(saved));
    setStreak(saved);
    setSimulatedMiss(true);
  }

  return (
    <main className="app-shell">
      <nav className="topbar">
        <a className="brand" href="#" aria-label="DoggyDooLingo home">
          <span className="brand-mark">🐾</span><span>doggy<span className="brand-accent">doo</span>lingo</span>
        </a>
        <div className="nav-right">
          <div className="language-switch" aria-label="Choose a language">
            <button className={language === "dutch" ? "selected" : ""} onClick={() => setLanguage("dutch")} aria-pressed={language === "dutch"}><span>🇳🇱</span> Dutch</button>
            <button className={language === "french" ? "selected" : ""} onClick={() => setLanguage("french")} aria-pressed={language === "french"}><span>🇫🇷</span> French</button>
          </div>
          <div className="profile-chip"><span className="profile-avatar">🧑🏻</span><span className="profile-name">Alex</span></div>
        </div>
      </nav>

      <div className="page-content">
        <header className="welcome-row">
          <div>
            <p className="eyebrow">YOUR COZY CORNER OF THE INTERNET</p>
            <h1>{language === "dutch" ? "Goedemorgen" : "Bonjour"}, Alex <span className="wave">✦</span></h1>
            <p className="welcome-copy">A little practice goes a long way. Toby saved you a spot.</p>
          </div>
          <div className="week-chip"><span>☀️</span> A lovely day to learn</div>
        </header>

        <section className={`toby-card ${fed ? "fed" : "hungry"}`} aria-label="Toby feeding status">
          <div className="toby-copy">
            <div className="status-pill"><span className="status-dot" /> {fed ? "FED & HAPPY" : "TUMMY RUMBLING"}</div>
            <h2>{fed ? "Toby is one happy pup!" : "Toby’s waiting for you"}</h2>
            <p>{fed ? "Your lesson made Toby’s day. Keep your streak wagging!" : "Finish a little lesson today to fill his bowl and make his tail wag."}</p>
            <div className="streak-row"><span className="streak-flame">🔥</span><strong>{streak.streak}</strong><span>day streak</span><span className="streak-divider" /> <span className="tiny-paw">🐾</span><span>Every day counts!</span></div>
          </div>
          <div className="toby-scene"><div className="sunburst" /><Toby happy={fed} /><div className="bowl-wrap"><Bowl full={fed} /><span>{fed ? "yum!" : "empty..."}</span></div></div>
          <label className="debug-toggle"><span>Simulate missed day</span><input type="checkbox" checked={simulatedMiss} onChange={(event) => event.target.checked ? simulateMiss() : setSimulatedMiss(false)} /><span className="toggle-track" /></label>
        </section>

        <div className="dashboard-grid">
          <section className="lesson-section">
            <div className="section-heading">
              <div><p className="eyebrow">YOUR LEARNING PATH</p><h2>Little steps, big woofs</h2></div>
              <span className="course-tag"><span>{language === "dutch" ? "🇳🇱" : "🇫🇷"}</span> {language === "dutch" ? "Dutch" : "French"} <span className="tag-level">· Beginner</span></span>
            </div>
            <p className="path-caption">Follow the path at your own pace — Toby’s cheering for every step.</p>
            <div className="lesson-path">
              <svg className="path-line" viewBox="0 0 500 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M245 0 C245 110 350 110 350 210 C350 300 170 310 170 410 C170 510 340 510 340 610 C340 710 190 720 190 820 C190 900 250 920 250 1000" fill="none" stroke="#dfd5ca" strokeWidth="5" strokeDasharray="4 12" strokeLinecap="round" /></svg>
              {lessons.map((lesson, index) => (
                <LessonNode key={lesson.id} lesson={lesson} index={index} done={hasLessonDone(language, lesson.id)} onStart={() => { setActiveLesson(lesson); setLessonComplete(false); }} />
              ))}
            </div>
          </section>
          <aside className="side-column">
            <section className="friends-card">
              <div className="friends-heading"><div><p className="eyebrow">YOUR LITTLE CREW</p><h3>Learning is better together</h3></div><span className="friends-icon">♡</span></div>
              <p>Your pals are saving a seat for you. Bring them along on your next lesson!</p>
              <div className="friend-row"><span className="friend-avatar friend-one">M</span><span className="friend-avatar friend-two">J</span><span className="friend-avatar friend-three">S</span><span className="friend-more">+2</span><span className="friends-online"><i /> 3 friends learning</span></div>
              <button className="invite-button" onClick={() => navigator.clipboard?.writeText(window.location.href)}>Invite a friend <span>↗</span></button>
            </section>
            <section className="progress-card">
              <div className="progress-heading"><span className="progress-icon">🌱</span><div><p className="eyebrow">YOUR PROGRESS</p><h3>Growing every day</h3></div></div>
              <div className="progress-count"><strong>{progress}</strong><span>of {lessons.length} lessons finished</span></div>
              <div className="progress-track"><span style={{ width: `${(progress / lessons.length) * 100}%` }} /></div>
              <p className="progress-note">You’re doing paws-itively great.</p>
            </section>
            <div className="kind-note"><span>💌</span><p><strong>A gentle reminder</strong><br />No rush, no pressure. Learning is a journey, not a race.</p></div>
          </aside>
        </div>
      </div>

      {activeLesson && !lessonComplete && <LessonPlayer lesson={activeLesson} language={language} onClose={() => setActiveLesson(null)} onComplete={completeLesson} />}
      {lessonComplete && <CompletionScreen lesson={activeLesson} onClose={() => { setLessonComplete(false); setActiveLesson(null); }} />}
      <footer className="footer"><span>Made with <span className="heart">♥</span> and a little dog hair</span><span>Ad-free, always. Just you and your pack. 🐕</span></footer>
    </main>
  );
}

function hasLessonDone(language: Language, id: string) {
  if (typeof window === "undefined") return false;
  try {
    return (JSON.parse(localStorage.getItem("doggy-done") || "[]") as string[]).includes(`${language}-${id}`);
  } catch {
    return false;
  }
}

function LessonNode({ lesson, index, done, onStart }: { lesson: Lesson; index: number; done: boolean; onStart: () => void }) {
  return (
    <div className={`lesson-node node-${index % 2} ${done ? "completed" : ""}`}>
      <button className={`lesson-bubble ${lesson.color}`} onClick={onStart} aria-label={`${done ? "Review" : "Start"} ${lesson.title} lesson`}>
        <span className="node-icon">{done ? "✓" : lesson.icon}</span>
        {index === 0 && <span className="node-sparkle">✦</span>}
      </button>
      <div className="node-text"><span className="node-number">LESSON {String(index + 1).padStart(2, "0")} {done && "· DONE"}</span><h3>{lesson.title}</h3><p>{lesson.subtitle}</p><button className="start-link" onClick={onStart}>{done ? "Review lesson" : "Start learning"} <span>→</span></button></div>
    </div>
  );
}

function LessonPlayer({ lesson, language, onClose, onComplete }: { lesson: Lesson; language: Language; onClose: () => void; onComplete: () => void }) {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [choice, setChoice] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "wrong" | "">("");
  const [slow, setSlow] = useState(false);
  const [speechUnavailable, setSpeechUnavailable] = useState(false);
  const exercise = lesson.exercises[exerciseIndex];
  const isCorrect = feedback === "correct";
  const speechLang = language === "dutch" ? "nl-NL" : "fr-FR";

  useEffect(() => {
    setPicked([]);
    setChoice("");
    setFeedback("");
    setSpeechUnavailable(false);
  }, [exerciseIndex]);

  function checkAnswer(value: string) {
    const normalized = value.trim().toLocaleLowerCase();
    const expected = exercise.answer.trim().toLocaleLowerCase();
    const accepted = normalized === expected || normalized.replace(/[.!?]/g, "") === expected.replace(/[.!?]/g, "");
    setFeedback(accepted ? "correct" : "wrong");
  }

  function speak() {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setSpeechUnavailable(true);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(exercise.phrase || "");
    utterance.lang = speechLang;
    utterance.rate = slow ? 0.68 : 1;
    window.speechSynthesis.speak(utterance);
  }

  function advance() {
    if (exerciseIndex + 1 < lesson.exercises.length) setExerciseIndex(exerciseIndex + 1);
    else onComplete();
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="lesson-modal" role="dialog" aria-modal="true" aria-labelledby="player-title">
        <header className="player-header"><a className="mini-brand"><span>🐾</span> doggy<span>doo</span>lingo</a><button className="close-button" onClick={onClose} aria-label="Close lesson">×</button></header>
        <div className="player-progress"><span style={{ width: `${((exerciseIndex + 1) / lesson.exercises.length) * 100}%` }} /></div>
        <div className="exercise-meta"><span>{lesson.icon} &nbsp;{lesson.title.toUpperCase()}</span><span>{exerciseIndex + 1} / {lesson.exercises.length}</span></div>
        <div className="exercise-content">
          <p className="exercise-kicker">{exercise.type === "sentence" ? "BUILD THE SENTENCE" : exercise.type === "listening" ? "LISTEN & CHOOSE" : "PICK THE RIGHT ANSWER"}</p>
          <h2 id="player-title">{exercise.prompt}</h2>
          <div className="reacting-toby"><Toby happy={feedback === "correct"} /><span>{feedback === "correct" ? "You got it! *wag wag*" : feedback === "wrong" ? "Almost! Toby believes in you." : "Toby’s got this!"}</span></div>
          {exercise.type === "sentence" && <SentenceExercise exercise={exercise} picked={picked} setPicked={setPicked} feedback={feedback} />}
          {exercise.type === "choice" && <ChoiceExercise exercise={exercise} choice={choice} setChoice={setChoice} feedback={feedback} onCheck={checkAnswer} />}
          {exercise.type === "listening" && <ListeningExercise exercise={exercise} choice={choice} setChoice={setChoice} feedback={feedback} slow={slow} setSlow={setSlow} speechLang={speechLang} onSpeak={speak} />}
          {speechUnavailable && <p className="feedback-message wrong-message">Speech playback isn’t available in this browser. You can still choose an answer.</p>}
          {feedback === "wrong" && <p className="feedback-message wrong-message">Not quite — give it another try! 🐶</p>}
          {feedback === "correct" && <p className="feedback-message correct-message">Brilliant! Toby’s tail is doing the thing. ✨</p>}
          <div className="exercise-actions">
            {feedback === "correct" ? <button className="primary-button" onClick={advance}>{exerciseIndex + 1 === lesson.exercises.length ? "Finish lesson" : "Continue"} <span>→</span></button>
              : <button className="primary-button" onClick={() => { if (!feedback) { if (exercise.type === "sentence") checkAnswer(picked.join(" ")); else if (choice) checkAnswer(choice); } else setFeedback(""); }} disabled={exercise.type === "sentence" ? picked.length === 0 : !choice}>{feedback === "wrong" ? "Try again" : "Check answer"} <span>→</span></button>}
          </div>
        </div>
        <div className="player-footnote">A little practice is a big win <span>🐾</span></div>
      </section>
    </div>
  );
}

function SentenceExercise({ exercise, picked, setPicked, feedback }: { exercise: Exercise; picked: string[]; setPicked: (items: string[]) => void; feedback: string }) {
  const [order] = useState(() => [...(exercise.words || [])].sort(() => Math.random() - 0.5));
  return (
    <>
      <div className="answer-slots" aria-label="Your translation">{picked.length ? picked.map((word, index) => <button key={`${word}-${index}`} className="word-tile chosen" onClick={() => !feedback && setPicked(picked.filter((_, i) => i !== index))}>{word}</button>) : <span className="slot-hint">Tap words to build your answer</span>}</div>
      <div className="word-bank">{order.map((word, index) => <button key={`${word}-${index}`} className={`word-tile ${picked.includes(word) ? "used" : ""}`} onClick={() => !picked.includes(word) && !feedback && setPicked([...picked, word])} disabled={picked.includes(word) || Boolean(feedback)}>{word}</button>)}</div>
    </>
  );
}

function ChoiceExercise({ exercise, choice, setChoice, feedback, onCheck }: { exercise: Exercise; choice: string; setChoice: (value: string) => void; feedback: string; onCheck: (value: string) => void }) {
  return <div className="choice-grid">{exercise.options?.map((option, index) => <button key={option} className={`choice-option ${choice === option ? "chosen-option" : ""} ${feedback && choice === option ? feedback === "correct" ? "right-option" : "wrong-option" : ""}`} onClick={() => { if (!feedback) { setChoice(option); onCheck(option); } }}><span className="choice-letter">{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>;
}

function ListeningExercise({ exercise, choice, setChoice, feedback, slow, setSlow, speechLang, onSpeak }: { exercise: Exercise; choice: string; setChoice: (value: string) => void; feedback: string; slow: boolean; setSlow: (value: boolean) => void; speechLang: string; onSpeak: () => void }) {
  return (
    <>
      <div className="listen-panel"><button className="listen-button" onClick={onSpeak} aria-label="Play spoken phrase">▶</button><div><strong>Tap to listen</strong><span>Spoken in {speechLang} · Toby’s voice</span></div><button className={`slow-toggle ${slow ? "slow-on" : ""}`} onClick={() => setSlow(!slow)} aria-pressed={slow}>0.7× {slow ? "ON" : "SLOW"}</button></div>
      <div className="choice-grid">{exercise.options?.map((option, index) => <button key={option} className={`choice-option ${choice === option ? "chosen-option" : ""} ${feedback && choice === option ? feedback === "correct" ? "right-option" : "wrong-option" : ""}`} onClick={() => !feedback && setChoice(option)}><span className="choice-letter">{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>
    </>
  );
}

function CompletionScreen({ lesson, onClose }: { lesson: Lesson | null; onClose: () => void }) {
  return (
    <div className="modal-backdrop completion-backdrop">
      <section className="completion-modal" role="dialog" aria-modal="true" aria-labelledby="completion-title">
        <div className="confetti confetti-one">✦</div><div className="confetti confetti-two">✳</div><div className="confetti confetti-three">✦</div>
        <p className="eyebrow">ANOTHER LITTLE WIN</p><h2 id="completion-title">You did it! <span>🎉</span></h2><p className="completion-copy">Toby’s bowl is full and the whole pack is proud of you.</p>
        <div className="cheering-pack"><div className="crowd-dogs" aria-label="A pack of dogs cheering">{Array.from({ length: 7 }, (_, index) => <span key={index} style={{ animationDelay: `${index * 0.12}s` }}>{["🐕", "🐶", "🐩", "🦮", "🐕‍🦺", "🐶", "🐕"][index]}</span>)}</div><div className="cameo-row"><CameoDog name="Winston" coat="#d8a46f" accessory="#f1cb69" /><CameoDog name="Choco" coat="#9a6545" accessory="#e98771" /><CameoDog name="Toby" coat="#e7a76e" accessory="#f2c64f" /></div><p>Winston, Choco & the whole pack say <strong>woof yeah!</strong></p></div>
        <div className="completed-lesson-chip">{lesson?.icon} &nbsp; {lesson?.title} complete <span>✓</span></div>
        <button className="primary-button completion-button" onClick={onClose}>Back to my path <span>→</span></button>
        <p className="completion-foot">A little progress is still progress. See you next time! 🐾</p>
      </section>
    </div>
  );
}
