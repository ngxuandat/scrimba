import {decode} from 'html-entities'
import { useState} from 'react'

export default function Question({question, correct_answer, answers, gameState, questionIndex, selectAnswer, selected}) {
    // function shuffleArray(array) {
    //     for (let i=array.length - 1; i > 0; i--) {
    //         const j = Math.floor(Math.random() * (i + 1));
    //         [array[i], array[j]] = [array[j], array[i]]
    //     }
    //     return array.map(each=>decode(each))
    // }

    // const [answers, setAsnswers] = useState(shuffleArray([correct_answer, ...incorrect_answers]))



    const answerButtons = answers.map((each) => {
            let buttonClasses;
            if (gameState === 'show-results') {
                if (each === correct_answer) {
                    buttonClasses = "correct-answer"
                } else if (selected === each) {
                    buttonClasses = "wrong-answer"
                }
            } else if (gameState === 'game-started') {
                buttonClasses = each === selected ? "selected-answer" : ""
            }
            return <button
                        className={`answer-button ${buttonClasses}`}
                        key={each}
                        onClick={()=>selectAnswer(questionIndex, each)}
                        disabled={ gameState==='show-results' ? true : false}
                    >{each}</button>
        })
    return (
        <div className="question-container">
            <p className="question">{decode(question)}</p>
                {answerButtons}
            <hr></hr>
        </div>
    )
}
