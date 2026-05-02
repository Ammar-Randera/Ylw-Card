/* ─────────────────────────────────────────
   Envelope & Letter
───────────────────────────────────────── */
const {
  gsap: { to }
} = window;

const letters          = document.querySelectorAll(".letter");
const lettersContainer = document.querySelector(".letters");
let letterReady        = false;

const shuffleArray = array => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
};

const shuffledLetters = Array.from(letters);
shuffleArray(shuffledLetters);

shuffledLetters.forEach(letter => {
  lettersContainer.appendChild(letter);

  const center =
    document.querySelector(".cssletter").offsetWidth / 2 -
    letter.offsetWidth / 2;
  letter.style.left = `${center}px`;

  const isOverflown = el =>
    el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth;

  if (!isOverflown(letter)) {
    letter.classList.add("center");
  }

  letter.addEventListener("click", e => {
    if (e.target.tagName === "BUTTON") return;
    if (letter.dataset.out === "true") return;
    if (!letterReady) return;

    letter.dataset.out = "true";

    const envelope = document.querySelector(".envelope");
    const riseBy   = -(envelope.offsetHeight * 0.10);

    to(letter, {
      y: riseBy,
      scale: 1.02,
      zIndex: 20,
      duration: 0.45,
      ease: "back.out(1.4)"
    });
  });
});

document.querySelector("#openEnvelope").addEventListener("click", e => {
  e.stopPropagation();
  document.querySelector(".envelope").classList.add("active");
  setTimeout(() => {
    const envelope = document.querySelector(".envelope");
    const peekY = -(envelope.offsetHeight * 0.05);
    letters.forEach(letter => {
      to(letter, { y: peekY, duration: 0.55, ease: "back.out(1.5)" });
    });
    letterReady = true;
  }, 700);
});

document.querySelectorAll(".closeLetter").forEach(button => {
  button.addEventListener("click", e => {
    e.preventDefault();
    const letter = e.target.closest(".letter");
    if (letter) {
      letter.dataset.out = "false";
      to(letter, {
        y: 0,
        scale: 1,
        zIndex: 1,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => { letter.style.display = "none"; }
      });
    }
  });
});

/* ─── Auto-fit font to fill card ─── */
function fitLetterFont(el) {
  let size = 60;
  el.style.fontSize = size + "px";
  while (el.scrollHeight > el.clientHeight && size > 8) {
    size -= 0.5;
    el.style.fontSize = size + "px";
  }
}

window.addEventListener("load", () => {
  document.querySelectorAll(".letter").forEach(fitLetterFont);
});

window.addEventListener("resize", () => {
  document.querySelectorAll(".letter").forEach(fitLetterFont);
});
