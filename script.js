gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

// =====================
// FUNÇÕES
// =====================
function criarSmoother() {
  ScrollSmoother.create({
    smooth: 1.5,
    effects: true
  });
}

function animarPg() {
  gsap.from(".hero", { opacity: 0, duration: 1 });

  gsap.from("picture:nth-child(2)", { y: 60, duration: 1.3 });
  gsap.from("picture:nth-child(1)", { y: -60, duration: 1.3 });

  gsap.from(".card", {
    opacity: 0,
    y: -60,
    filter: "blur(10px)",
    stagger: 0.3,
    scrollTrigger: {
      trigger: ".cards",
      start: "0% 80%",
      end: "100% 70%",
      scrub: true
    }
  });

  gsap.from(".secaoObrigado ul li", {
    opacity: 0,
    x: 40,
    filter: "blur(10px)",
    stagger: 0.1,
    scrollTrigger: {
      trigger: ".secaoObrigado ul",
      start: "0% 80%",
      end: "100% 50%",
      scrub: true
    }
  });

  gsap.from("footer", {
    y: "-40%",
    immediateRender: false,
    scrollTrigger: {
      trigger: "footer",
      scrub: true,
      invalidateOnRefresh: true,
      end: "100% 100%"
    }
  });

  document.querySelectorAll(".textoSplit").forEach((el) => {
    const split = SplitText.create(el, { type: "lines, words, chars", mask: "lines" });
    gsap.from(split.chars, {
      y: 40,
      opacity: 0,
      duration: 0.3,
      stagger: 0.04,
      scrollTrigger: { trigger: el }
    });
  });
}

function rodarPreloader(onDone) {
  // mostra preloader
  gsap.set("#preloader", { display: "flex", opacity: 1 });

  const tl = gsap.timeline({
    onComplete() {
      gsap.to("#preloader", {
        opacity: 0,
        duration: 0.4,
        onComplete() {
          gsap.set("#preloader", { display: "none" });
          onDone?.();
        }
      });
      animarPg()
    }
  });

  tl.to("#preloader path", {
    strokeDashoffset: 0,
    duration: 2
  });

  tl.to("#preloader path", {
    fill: "rgb(168, 19, 19)",
    duration: 2,
    strokeDashoffset: 0
  });

  return tl;
}

// =====================
// CONTROLE DE LOAD + OVERLAY
// =====================
const overlay = document.getElementById("startOverlay");
const startTitle = document.getElementById("startTitle");
const startSub = document.getElementById("startSub");
const audio = document.getElementById("bgSound");

// trava scroll até começar
document.documentElement.style.overflow = "hidden";
document.body.style.overflow = "hidden";

let sitePronto = false;

// Só libera o “começar” quando o site carregou TUDO (inclui imagens)
window.addEventListener("load", () => {
  sitePronto = true;
  startSub.textContent = "Pronto. Clique para iniciar com som.";
});

// clique no overlay
overlay.addEventListener("click", () => {
  // se ainda não carregou, não começa
  if (!sitePronto) {
    startTitle.textContent = "AGUARDE...";
    startSub.textContent = "Ainda carregando o site.";
    return;
  }

  // esconde overlay
  overlay.style.pointerEvents = "none";
  overlay.style.transition = "opacity .35s ease";
  overlay.style.opacity = "0";
  setTimeout(() => overlay.remove(), 350);

  // começa áudio (agora vai funcionar pq teve clique)
audio.volume = 0.5;
audio.loop = false;   // GARANTE
audio.play().catch(() => {});


  // roda preloader e quando terminar: libera site e anima
  rodarPreloader(() => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";

    criarSmoother();
    ScrollTrigger.refresh();
  });
});

audio.addEventListener("ended", () => {
  // aqui o áudio já acabou naturalmente
  audio.currentTime = 0; // opcional
});

