/* =========================================
   MENU MOBILE
========================================= */

const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", () => {

    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        menuButton.textContent = "✕";
        menuButton.setAttribute("aria-label", "Fechar menu");
    } else {
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-label", "Abrir menu");
    }

});


/* =========================================
   FECHAR MENU AO CLICAR EM UM LINK
========================================= */

const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

        menuButton.textContent = "☰";

        menuButton.setAttribute("aria-label", "Abrir menu");

    });

});


/* =========================================
   VOTAÇÃO
========================================= */

const voteButtons = document.querySelectorAll(".vote");
const voteResult = document.getElementById("voteResult");

voteButtons.forEach(button => {

    button.addEventListener("click", () => {

        voteButtons.forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

        const answer = button.dataset.answer;

        if (answer === "Sim") {

            voteResult.textContent =
                "Sua resposta: sim. Uma conexão virtual pode ser verdadeira quando existe confiança, respeito e reciprocidade.";

        } else if (answer === "Depende") {

            voteResult.textContent =
                "Sua resposta: depende. O meio digital não determina a profundidade de uma relação — as pessoas e suas atitudes fazem isso.";

        } else {

            voteResult.textContent =
                "Sua resposta: mais superficiais. Algumas relações digitais podem realmente se limitar a interações rápidas e passageiras.";

        }

    });

});


/* =========================================
   BOTÃO DE REFLEXÃO
========================================= */

const reflectionButton =
    document.getElementById("reflectionButton");

const reflectionMessage =
    document.getElementById("reflectionMessage");

const reflections = [

    "Talvez a pergunta não seja quantas pessoas estão conectadas a você, mas quantas realmente estão presentes.",

    "Uma tela pode aproximar duas pessoas, mas uma relação profunda precisa de confiança, tempo e reciprocidade.",

    "Ter milhares de contatos não significa ter milhares de conexões.",

    "A tecnologia pode criar a ponte. Quem decide atravessá-la somos nós.",

    "Conectar-se é fácil. Construir uma relação verdadeira exige muito mais."
];

reflectionButton.addEventListener("click", () => {

    const randomIndex =
        Math.floor(Math.random() * reflections.length);

    reflectionMessage.textContent =
        reflections[randomIndex];

    reflectionMessage.classList.add("show");

});


/* =========================================
   ANIMAÇÃO AO ROLAR A PÁGINA
========================================= */

const animatedElements = document.querySelectorAll(
    ".card, .solution, .question, .section-heading"
);

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


animatedElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

    observer.observe(element);

});
