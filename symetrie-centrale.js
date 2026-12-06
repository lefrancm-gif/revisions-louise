const questions = [
  {
    prompt: "Quelle transformation correspond à la symétrie centrale de centre O ?",
    options: ["Un quart de tour autour de O", "Un demi-tour autour de O", "Un pliage le long d’une droite"],
    correct: 1,
    explanation: "La symétrie centrale est un demi-tour (180°). Le pliage correspond à la symétrie axiale."
  },
  {
    prompt: "A′ est le symétrique de A par rapport à O. Que représente O pour [AA′] ?",
    options: ["Son milieu", "Une extrémité", "Un point en dehors du segment"],
    correct: 0,
    explanation: "A, O et A′ sont alignés. O se trouve entre les deux points, avec OA = OA′."
  },
  {
    prompt: "P a pour coordonnées (−2 ; 5). Quelles sont celles de P′, son image par rapport à l’origine du repère ?",
    options: ["(−5 ; 2)", "(−2 ; −5)", "(2 ; −5)"],
    correct: 2,
    explanation: "On prend l’opposé des deux coordonnées. L’abscisse devient 2 et l’ordonnée devient −5."
  },
  {
    prompt: "Le segment [AB] mesure 6,4 cm. Quelle est la longueur du segment symétrique [A′B′] ?",
    options: ["3,2 cm", "6,4 cm", "12,8 cm"],
    correct: 1,
    explanation: "La symétrie centrale conserve les longueurs."
  },
  {
    prompt: "Une droite ne passe pas par O. Comment est sa droite image par symétrie de centre O ?",
    options: ["Parallèle à la droite initiale", "Perpendiculaire à la droite initiale", "Confondue avec la droite initiale"],
    correct: 0,
    explanation: "Les droites sont parallèles. Elles sont distinctes puisque la première ne passe pas par O."
  },
  {
    prompt: "Un cercle a pour centre I et pour rayon 2 cm. Quel est son cercle image par symétrie de centre O ?",
    options: ["Centre O, rayon 2 cm", "Centre I′, rayon 4 cm", "Centre I′, rayon 2 cm"],
    correct: 2,
    explanation: "Le centre du cercle se transforme en I′, image de I. Le rayon reste égal à 2 cm."
  },
  {
    prompt: "Combien de centres de symétrie possède un triangle équilatéral ?",
    options: ["Aucun", "Un seul", "Trois"],
    correct: 0,
    explanation: "Il a trois axes de symétrie. Aucun demi-tour ne superpose le triangle à lui-même."
  },
  {
    prompt: "Combien un carré a-t-il d’axes et de centres de symétrie ?",
    options: ["Deux axes et un centre", "Quatre axes et un centre", "Quatre axes et quatre centres"],
    correct: 1,
    explanation: "Les quatre axes sont les deux diagonales et les deux médiatrices de côtés. Le centre unique est l’intersection des diagonales."
  }
];

const progress = document.querySelector("#avancement");
const title = document.querySelector("#question");
const choices = document.querySelector("#reponses");
const feedback = document.querySelector("#explication");
const next = document.querySelector("#suivante");
const restart = document.querySelector("#rejouer");
let index = 0;
let score = 0;

function showQuestion(moveFocus = false) {
  feedback.textContent = "";
  choices.replaceChildren();
  next.hidden = true;
  restart.hidden = true;

  if (index === questions.length) {
    progress.textContent = "Quiz terminé";
    title.textContent = `Ton score est de ${score} sur ${questions.length}.`;
    restart.hidden = false;
  } else {
    const question = questions[index];
    progress.textContent = `Question ${index + 1} sur ${questions.length}`;
    title.textContent = question.prompt;
    for (const [optionIndex, option] of question.options.entries()) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer";
      button.textContent = option;
      button.addEventListener("click", () => {
        const isCorrect = optionIndex === question.correct;
        if (isCorrect) score += 1;
        for (const [i, choice] of Array.from(choices.children).entries()) {
          choice.disabled = true;
          if (i === question.correct) choice.classList.add("correct");
          else if (i === optionIndex) choice.classList.add("incorrect");
        }
        const result = isCorrect ? "Bonne réponse." : `Réponse attendue — ${question.options[question.correct]}.`;
        feedback.textContent = `${result} ${question.explanation}`;
        next.textContent = index === questions.length - 1 ? "Voir mon score" : "Question suivante";
        next.hidden = false;
        feedback.focus();
      });
      choices.append(button);
    }
  }

  if (moveFocus) title.focus();
}

next.addEventListener("click", () => {
  index += 1;
  showQuestion(true);
});
restart.addEventListener("click", () => {
  index = 0;
  score = 0;
  showQuestion(true);
});
showQuestion();
