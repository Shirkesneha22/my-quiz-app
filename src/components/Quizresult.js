import React from 'react'

function Quizresult(props) {
  return (
    <>
    <div className='show-score'>
      Your Score: {props.score} <br/>
      Total Score: {props.totalScore}
    </div>
    <button id="Next-button" onClick={props.Tryagain}>Try Again </button>
    </>
  )
}

export default Quizresult