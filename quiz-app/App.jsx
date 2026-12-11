import { useEffect, useState } from 'react'
import Question from './Question'
export default function App() {

    const [questions, setQuestions] = useState([])
    const [gameState, setGameState] = useState('start-screen');

    useEffect( ()=>{
        async function fetchData() {
            const res = await fetch("https://opentdb.com/api.php?amount=5")
            const data = await res.json()

            setQuestions([...data.results])
            console.log(questions)
        }
        fetchData()
    }, [])

    function startGame() {
        setGameState("game-started")
        console.log(gameState)
    }

    function loadQuestions(questions) {
        return questions.map((eachQuestion, id) => {
            return (
                <Question
                    key={id}
                    question={eachQuestion.question}
                    correct_answer={eachQuestion.correct_answer}
                    incorrect_answers={eachQuestion.incorrect_answers}
                />
            )
        });
    }



    return (
        <main>
            {gameState === "start-screen" && <div className='start-screen'>
                <h1>Quizzical</h1>
                <p>A silly game where you answer trivial (but funny!) questions</p>
                <button className="start-button" onClick={startGame}>Start Quiz</button>
            </div>}
            {
                gameState === "game-started" && <>
                    {loadQuestions(questions)}
                    <button className="check-button">Check answers</button>
                </>
            }
        </main>
    )
}
