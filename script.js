const quizz = document.getElementById("quiz-form");
const option = document.getElementById("alert");

quizz.addEventListener("submit", function(event) {
  
  event.preventDefault();
  const questions = document.querySelectorAll(".question-item");
  let nb_reponse = 0;  
  

  questions.forEach(function(question) {
  question.classList.remove("question-item-correct");
  question.classList.remove("question-item-incorrect");

  const reponse = question.querySelector(".answer:checked");

  if (reponse) {
    if (reponse.value === "true"){

      question.classList.add("question-item-correct");
      nb_reponse++;

    }
    else{
      question.classList.add("question-item-incorrect")
    }

  }


  });
    option.style.visibility = "hidden";
 
  if (nb_reponse === questions.length) { 
    option.style.visibility = "visible";

  }

});