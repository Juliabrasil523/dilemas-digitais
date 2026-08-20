// ==============================
// MENU MOBILE
// ==============================

function toggleMenu() {
    const menu = document.querySelector(".nav-links");

    menu.classList.toggle("active");
}


// Fecha o menu quando um link é clicado

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        document
            .querySelector(".nav-links")
            .classList.remove("active");

    });

});


// ==============================
// PERGUNTAS PARA REFLEXÃO
// ==============================

const questions = [

    "Se uma tecnologia pode prejudicar algumas pessoas, ela deveria ser utilizada mesmo assim?",

    "Quem deve ser responsabilizado quando uma inteligência artificial toma uma decisão errada?",

    "Até onde uma empresa deveria poder utilizar os dados pessoais dos seus usuários?",

    "A tecnologia deve ter limites definidos por governos?",

    "É possível desenvolver tecnologia completamente livre de preconceitos?",

    "Você aceitaria abrir mão de parte da sua privacidade em troca de mais segurança?",

    "Quem deve decidir quais tecnologias são éticas: empresas, governos ou a sociedade?",

    "Se algo é tecnicamente possível, isso significa que devemos fazer?",

    "A inteligência artificial deveria tomar decisões importantes sozinha?",

    "Como podemos garantir que novas tecnologias beneficiem toda a sociedade?"
];


// ==============================
// GERAR PERGUNTA
// ==============================

function generateQuestion() {

    const questionBox =
        document.getElementById("question");

    const random =
        Math.floor(Math.random() * questions.length);

    questionBox.style.opacity = "0";

    setTimeout(() => {

        questionBox.textContent =
            questions[random];

        questionBox.style.opacity = "1";

    }, 250);
}


// ==============================
// ANIMAÇÃO AO ROLAR A PÁGINA
// ==============================

const elements =
    document.querySelectorAll(
        ".principle, .example, .dilema-main"
    );


const observer = new IntersectionObserver(