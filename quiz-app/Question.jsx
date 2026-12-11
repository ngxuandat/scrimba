import {decode} from 'html-entities'
import { useState} from 'react'

export default function Question({question, correct_answer, incorrect_answers}) {
    function shuffleArray(array) {
        for (let i=array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]]
        }
        return array.map(each=>decode(each))
    }

    const [answers, setAsnswers] = useState(shuffleArray([correct_answer, ...incorrect_answers]))

    const [selected, setSelected] = useState(null)

    function handleAnswerSelection(selectedAnswer) {
        console.log(answers.indexOf(selectedAnswer))

    }

    console.log(answers)
    console.log(selected)
    const answerButtons = answers.map((each) => {
            return <button
                        className={`answer-button ${each === selected ? "selected-answer" : ""}`}
                        key={each}
                        onClick={()=>setSelected(each)}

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
