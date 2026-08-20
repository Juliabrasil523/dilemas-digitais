// ==============================
// MENU MOBILE
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});


// Fecha o menu ao clicar em um link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// ==============================
// REFLEXÕES
// ==============================

const reflections = [
    "Uma tecnologia eficiente não é necessariamente uma tecnologia justa. Devemos pensar em quem pode ser beneficiado e quem pode ser prejudicado.",

    "Antes de perguntar 'podemos criar?', também precisamos perguntar 'devemos criar?'.",

    "Privacidade não é um obstáculo para a inovação. É um direito que deve fazer parte dela.",

    "Algoritmos podem tomar decisões, mas a responsabilidade pelas escolhas tecnológicas continua sendo humana.",

    "Uma tecnologia verdadeiramente inovadora é aquela que melhora a vida das pessoas sem comprometer seus direitos.",

    "O futuro da tecnologia depende das decisões que tomamos hoje. Por isso, ética e inovação precisam caminhar juntas.",

    "Nem todo avanço tecnológico representa progresso social. O verdadeiro progresso também considera dignidade, igualdade e justiça."
];

const reflectionButton = document.getElementById("reflectionButton");
const reflectionResult = document.getElementById("reflectionResult");

reflectionButton.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * reflections.length);

    reflectionResult.style.opacity = "0";

    setTimeout(() => {
        reflectionResult.textContent = reflections[randomIndex];
        reflectionResult.style.opacity = "1";
    }, 200);
});


// ==============================
// ANIMAÇÃO AO APARECER NA TELA
// ==============================

const cards = document.querySelectorAll(".principle-card, .question");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

cards.forEach(card => {
    observer.observe(card);
});


// ==============================
// EFEITO SUAVE NO RESULTADO
// ==============================

reflectionResult.style.transition = "opacity 0.2s ease";
