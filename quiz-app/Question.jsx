export default function Quesion({question, correct_answer, incorrect_answers}) {
    function shuffleArray(array) {
        for (let i=array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]]
        }
        return array
    }
    function handleAnswerSelection(array) {

    }
    let answers = shuffleArray([correct_answer, ...incorrect_answers])
    console.log(answers)
    const answerButtons = answers.map((each) => {
            return <button>{each}</button>
        })
    return (
        <>
            <p>{question}</p>
            {answerButtons}
        </>
    )
}
