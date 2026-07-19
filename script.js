const quiz = [

{
question:"What is the capital of India?",
options:["Mumbai","Delhi","Pune","Chennai"],
answer:1
},

{
question:"Which language is used for Web Development?",
options:["Python","HTML","Java","C++"],
answer:1
},

{
question:"Who developed Java?",
options:["Google","Sun Microsystems","Microsoft","Apple"],
answer:1
},

{
question:"Which tag creates a hyperlink?",
options:["img","a","div","table"],
answer:1
},

{
question:"Which company developed JavaScript?",
options:["Microsoft","Netscape","Google","Oracle"],
answer:1
}

];

let currentQuestion = 0;
let score = 0;
let selected = -1;

const question = document.getElementById("question");
const buttons = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");

loadQuestion();

function loadQuestion(){

selected = -1;

buttons.forEach(btn=>{
btn.classList.remove("selected");
});

question.innerHTML=quiz[currentQuestion].question;

buttons.forEach((btn,index)=>{

btn.innerHTML=quiz[currentQuestion].options[index];

btn.onclick=function(){

buttons.forEach(b=>b.classList.remove("selected"));

btn.classList.add("selected");

selected=index;

};

});

}

nextBtn.onclick=function(){

if(selected==-1){

alert("Please select an option.");

return;

}

if(selected===quiz[currentQuestion].answer){

score++;

}

currentQuestion++;

if(currentQuestion<quiz.length){

loadQuestion();

}

else{

document.getElementById("quiz-box").classList.add("hidden");

document.getElementById("result").classList.remove("hidden");

document.getElementById("score").innerHTML=
`Your Score: ${score} / ${quiz.length}`;

}

};