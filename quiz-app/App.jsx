import { useEffect, useState } from 'react'
import Question from './Question'
import {decode} from 'html-entities'

export default function App() {

    const [questions, setQuestions] = useState([])
    const [gameState, setGameState] = useState('start-screen');
    const [selectedAnswers, setSelectedAnswers] = useState(Array(5).fill(null));
    const [answers, setAsnswers] = useState((null))


    function shuffleArray(array) {
        for (let i=array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]]
        }
        return array.map(each=>decode(each))
    }


    function selectAnswer(questionIndex, selection) {
        setSelectedAnswers(prev=>{
            const next = [...prev]
            next[questionIndex] = selection
            return next
        })
    }


    async function startGame() {
        document.getElementsByClassName("start-button")[0].textContent = "loading..."
        try {
            const res = await fetch("https://opentdb.com/api.php?amount=5")
            if (!res.ok) throw new Error(`HTTP ${res.status}`)
            const data = await res.json()
            setQuestions([...data.results])
            setGameState("game-started")
            setSelectedAnswers(Array(5).fill(null))
            setAsnswers([...data.results].map(eachQuestion=>{
                return shuffleArray([eachQuestion.correct_answer, ...eachQuestion.incorrect_answers])
            }))
        } catch (e) {
            document.getElementsByClassName("start-button")[0].textContent = "Failed. Reload"
        }


    }
    console.log(gameState)

    function loadQuestions(questions) {
        return questions.map((eachQuestion, index) => {

            return (
                <Question
                    key={`q_${index})`}
                    question={eachQuestion.question}
                    correct_answer={eachQuestion.correct_answer}
                    answers={answers[index]}
                    gameState={gameState}
                    questionIndex={index}
                    selectAnswer={selectAnswer}
                    selected={selectedAnswers[index]}
                />
            )
        });
    }



    function getResults() {
        // 1 display correct answer
        // if wrong answer, paint it red
        // 2 display number of correct answer
        const correctAnswerArr = questions.map(each=>decode(each.correct_answer));
        console.log(correctAnswerArr)
        console.log(selectedAnswers)
        const correctAnswerNumber = correctAnswerArr.reduce((correctNum, curr, questionIndex)=>{
            if (curr === selectedAnswers[questionIndex]) {
                console.log(curr === selectedAnswers[questionIndex])
                return  correctNum + 1
            } else {
                return correctNum
            }
        }, 0)
        // show playagain button

        return correctAnswerNumber
    }




    return (
        <main>
            {gameState === "start-screen" && <div className='start-screen'>
                <h1>Quizzical</h1>
                <p>A silly game where you answer trivial (but funny!) questions</p>
                <button className="start-button" onClick={startGame}>Start Quiz</button>
            </div>}
            {
                gameState !== "start-screen" && <div className='game-screen'>
                    {loadQuestions(questions)}
                    {gameState === 'game-started' && <button className="check-button" onClick={()=>setGameState('show-results')}>Check answers</button>}
                    {gameState === 'show-results' && <div className='play-again-container'>
                        <p id="game-result">{`You scored ${getResults()}/5 correct answers`}</p>
                        <button className="start-button" onClick={startGame}>Play again</button>
                    </div>}
                </div>
            }
        </main>
    )
}
