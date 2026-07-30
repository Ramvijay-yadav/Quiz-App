const questions = [
    {
        question: 'How do you declare a variable in JavaScript?',
        answer: [
            {text:"variable x = 5;",correct: false},
            {text:"x = 5;",correct: false},
            {text:"x == 5",correct: false},
            {text:" let x = 5;",correct: true},
        ]
    },
    {
        question: 'Which JavaScript function is used to select an HTML element by its id?',
        answer: [
            {text:"getElementByTag()",correct: false},
            {text:" getElementById()",correct: true},
            {text:"getElementByName()",correct: false},
            {text:"getElementByClass()",correct: false},
        ]
    },
    {
        question: 'What is the result of the following expression in JavaScript: 5 + "5"? ',
        answer: [
            {text:"10",correct: false},
            {text:' "55" ',correct: true},
            {text:'55',correct: false},
            {text:"Error",correct: false},
        ]
    },
    {
        question: 'Which method is used to convert a string to an integer in JavaScript?',
        answer: [
            {text:"toInt()",correct: false},
            {text:" convertInt()",correct: false},
            {text:"parseInt()",correct: true},
            {text:" stringToInt()",correct: false},
        ]
    }
];

const questionElement = document.getElementById("question") ;
const answerButtons = document.getElementById("answer-buttons") ;
const nextButton = document.getElementById("next-btn") ;

let currentQuestionIndex = 0;
let score = 0 ;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0 ;
    nextButton.innerHTML = "Next" ;
    showQuestion() ;
}

function showQuestion(){
    resetState() ;
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1 ;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answer.forEach(answer => {
        const button = document.createElement("button") ;
        button.innerHTML = answer.text;
        button.classList.add("btn") ;
        answerButtons.appendChild(button) ;
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer) ;
    });
}

function resetState(){
    nextButton.style.display ="none" ;
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true" ;
    if(isCorrect){
        selectedBtn.classList.add("correct") ;
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true ;
    });
    nextButton.style.display = "block" ;
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "🔄 Play Again" ;
    nextButton.style.display = "block" ;
}
function handleNextButton(){
    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore() ;
    }
}
nextButton.addEventListener("click",() => {
    if(currentQuestionIndex<questions.length){
        handleNextButton() ;
    }
    else{
        startQuiz() ;
    }
});
startQuiz() ;