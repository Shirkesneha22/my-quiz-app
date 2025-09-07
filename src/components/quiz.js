import React, { useState } from "react";
import { Quizdata } from "../Data/Quizdata";

function Quiz() {
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState(""); // ✅ difficulty level
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [clickedOption, setClickedOption] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const startQuiz = (chosenTopic, chosenLevel) => {
    setTopic(chosenTopic);
    setLevel(chosenLevel);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setClickedOption(0);
  };

  const changeQuestion = () => {
    updateScore();
    if (currentQuestion < Quizdata[topic][level].length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setClickedOption(0);
    } else {
      setShowResult(true);
    }
  };

  const updateScore = () => {
    if (clickedOption === Quizdata[topic][level][currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const resetQuiz = () => {
    setTopic("");
    setLevel("");
  };

  // ✅ Step 1: Topic Selection
  if (!topic) {
    return (
      <div className="container">
        <h2>Take A Quiz Now 🚀</h2><br/>
        <h2>Select a Topic</h2>
        <div className="topics">
          <button onClick={() => setTopic("python")}>Python</button>
          <button onClick={() => setTopic("java")}>Java</button>
          <button onClick={() => setTopic("javascript")}>JavaScript</button>
          <button onClick={() => setTopic("react")}>React</button>
        </div>
      </div>
    );
  }

  // ✅ Step 2: Difficulty Selection
  if (topic && !level) {
    return (
      <div className="container">
        <h2>Choose Difficulty Level</h2>
        <div className="levels">
          <button onClick={() => startQuiz(topic, "beginner")}>Beginner</button>
          <button onClick={() => startQuiz(topic, "intermediate")}>Intermediate</button>
          <button onClick={() => startQuiz(topic, "advanced")}>Advanced</button>
        </div>
      </div>
    );
  }

  // ✅ Step 3: Result Page
  if (showResult) {
    const percentage = (score / Quizdata[topic][level].length) * 100;
    let message = "";
    if (percentage >= 70) {
      message = "🚀 Great job! You did really well!";
    } else if (percentage >= 40) {
      message = "👍 Good effort! Keep practicing!";
    } else {
      message = "💪 Don’t give up! Try again and improve!";
    }

    return (
      <div className="container result">
        <h1 className="celebration">🎉</h1>
        <h2>Your Score: {score} / {Quizdata[topic][level].length}</h2>
        <p className="motivation">{message}</p>
        <button className="restart-btn" onClick={() => startQuiz(topic, level)}>Restart Quiz</button>
        <button className="topic-btn" onClick={resetQuiz}>Choose Another Topic</button>
      </div>
    );
  }

  // ✅ Step 4: Quiz Page
  return (
    <div className="container">
      <div className="questions">
        <span id="question-number">{currentQuestion + 1}</span>
        <span id="question-txt">
          {Quizdata[topic][level][currentQuestion].question}
        </span>
      </div>

      <div className="option-container">
        {Quizdata[topic][level][currentQuestion].options.map((option, i) => (
          <button
            className={`option-btn ${clickedOption === i + 1 ? "checked" : ""}`}
            key={i}
            onClick={() => setClickedOption(i + 1)}
          >
            {option}
          </button>
        ))}
      </div>

      <input
        type="button"
        value="Next"
        id="next-button"
        onClick={changeQuestion}
      />
    </div>
  );
}

export default Quiz;
