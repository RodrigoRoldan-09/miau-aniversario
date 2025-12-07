// Scroll suave a la carta al hacer clic en el botón principal
const btnVerCarta = document.getElementById("btnVerCarta");
const cartaSection = document.getElementById("carta");
const btnVolverArriba = document.getElementById("btnVolverArriba");

if (btnVerCarta && cartaSection) {
  btnVerCarta.addEventListener("click", () => {
    cartaSection.scrollIntoView({ behavior: "smooth" });
  });
}

if (btnVolverArriba) {
  btnVolverArriba.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Efecto simple de aparición por scroll (carta, timeline y frases)
const observerOptions = {
  threshold: 0.2
};

const revealOnScroll = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
};

const observer = new IntersectionObserver(revealOnScroll, observerOptions);

document
  .querySelectorAll(".carta-parrafo, .frase-card, .timeline-item")
  .forEach(el => {
    observer.observe(el);
  });

// Efecto de máquina de escribir en el título principal
const heroTitle = document.getElementById("heroTitle");

if (heroTitle) {
  const originalText = heroTitle.textContent.trim();
  heroTitle.textContent = "";

  let index = 0;

  const typeWriter = () => {
    if (index < originalText.length) {
      heroTitle.textContent += originalText.charAt(index);
      index++;
      setTimeout(typeWriter, 80); // velocidad
    }
  };

  // pequeño delay para que se vea más bonito
  setTimeout(typeWriter, 600);
}

// Lógica de miau pistas
const miauIcons = document.querySelectorAll(".miau-icon");
const miauOutput = document.getElementById("miauOutput");

if (miauIcons.length > 0 && miauOutput) {
  miauIcons.forEach(icon => {
    icon.addEventListener("click", () => {
      const message = icon.dataset.message || "";

      // Actualizar texto
      miauOutput.innerHTML = message;

      // Animación simple
      miauOutput.classList.add("show");

      // Marcar icono activo
      miauIcons.forEach(i => i.classList.remove("active"));
      icon.classList.add("active");
    });
  });
}
