document.addEventListener("DOMContentLoaded", () => {

  const startBtn =   document.getElementById("start-btn")
  const nextBtn = document.getElementById("next-btn")
  const restartBtn = document.getElementById("restart-btn")
  const quizContainer = document.getElementById("quiz-container")
  const questionText = document.getElementById("question-text")
  const choicesList = document.getElementById("choices-list")
  const resultContent = document.getElementById("result-content")
  const scoreDisplay = document.getElementById("score")



    const questions = [
        {
            Question: "What is the capital of India",
            Choices: ["Paris", "Delhi", "Berlin", "New York"],
            Answer: "Delhi",


        },

        {
            Question: "What is the third planets in our solar system ",
            Choices: ["Earth", "Venus", "Saturn", "Uranus"],
            Answer: "Earth",
        },

        {
            Question: "Where is Namakkal located",
            Choices: ["Bihar", "Gujarat", "Tamilnadu", "Mumbai"],
            Answer: "Tamilnadu"

        }
    ]

    let currentQuestion = 0
    let score = 0

    startBtn.addEventListener("click", startQuiz)

    nextBtn.addEventListener("click", () => {
        currentQuestion++
        if(currentQuestion <questions.length){
            showQuestion()
        } else {
            showResult()
        }
    })

    restartBtn.addEventListener('click', () => {
        currentQuestion = 0
        score = 0
        resultContent.classList.add('hidden')
        startQuiz()
    })

    function startQuiz() {
        startBtn.classList.add('hidden')
        resultContent.classList.add('hidden')
        quizContainer.classList.remove('hidden')
        showQuestion()
    }

    function showQuestion() {
        nextBtn.classList.add('hidden')
        questionText.textContent = questions[currentQuestion].Question
        choicesList.innerHTML = "" // clear previous choices
        questions[currentQuestion].Choices.forEach(Choices => {
            const li = document.createElement('li')
            li.textContent = Choices
            li.addEventListener("click", () => selectAnswer(Choices)) // Call back is used to use parameter within the index...
            choicesList.appendChild(li)
        })
    }

    function selectAnswer(Choices) {
        const correctAnswer = questions[currentQuestion].Answer
        if(Choices === correctAnswer){
            score++
        }
        nextBtn.classList.remove('hidden')

    }
    function showResult() {
        quizContainer.classList.add('hidden')
        resultContent.classList.remove('hidden')
        scoreDisplay.textContent = `${score} out of ${questions.length}`
    }
})