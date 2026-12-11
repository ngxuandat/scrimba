import { useEffect, useState } from 'react'
import Question from './Question'
export default function App() {

    const [questions, setQuestions] = useState([])
    const [gameState, setGameState] = useState('start-screen');


    async function startGame() {
        document.getElementsByClassName("start-button")[0].textContent = "loading..."
        try {
            const res = await fetch("https://opentdb.com/api.php?amount=5")
            if (!res.ok) throw new Error(`HTTP ${res.status}`)
            const data = await res.json()
            setQuestions([...data.results])
            setGameState("game-started")
        } catch (e) {

        }


    }
    console.log(gameState)

    function loadQuestions(questions) {
        return questions.map((eachQuestion, id) => {
            return (
                <Question
                    key={id}
                    question={eachQuestion.question}
                    correct_answer={eachQuestion.correct_answer}
                    incorrect_answers={eachQuestion.incorrect_answers}
                    gameState={gameState}
                />
            )
        });
    }

    const loadedQuestions = loadQuestions(questions);


    function checkAnswer() {
        // 1 display correct answer
        setGameState('show-results')
        // if wrong answer, paint it red
        // 2 display number of correct answer
        const correctAnswerNumber = document.getElementsByClassName("wrong-answer")
        console.log(correctAnswerNumber)
        // show playagain button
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
                    {loadedQuestions}
                    <button className="check-button" onClick={checkAnswer}>Check answers</button>
                </div>
            }
        </main>
    )
}
