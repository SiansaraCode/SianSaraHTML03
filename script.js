// Texto romántico
const texto = [
  "Eres como la luna, siempre iluminando mis noches oscuras.",
  "Aunque estemos lejos, tu luz siempre me alcanza.",
  "Cada palabra tuya es un destello en mi cielo.",
  "En el universo, tú eres mi satélite favorito.",
  "Tus ojos brillan como estrellas reflejadas en la luna.",
  "Tu amor me guía como la luz lunar en el mar.",
  "A tu lado el infinito es más hermoso.",
  "Eres la magia de mis constelaciones.",
  "La luna me recuerda a ti cada noche.",
  "Te amo más allá del cielo y sus misterios."
];

let indexLinea = 0;
let indexLetra = 0;
const speed = 50;
const typewriter = document.getElementById("typewriter");

function escribir() {
  if (indexLinea < texto.length) {
    if (indexLetra < texto[indexLinea].length) {
      typewriter.textContent += texto[indexLinea].charAt(indexLetra);
      indexLetra++;
      setTimeout(escribir, speed);
    } else {
      typewriter.textContent += "\n";
      indexLinea++;
      indexLetra = 0;
      setTimeout(escribir, speed * 10);
    }
  }
}
window.onload = escribir;

// Música
const music = document.getElementById("bg-music");
const btn = document.getElementById("music-btn");
let playing = false;

btn.addEventListener("click", () => {
  if (!playing) {
    music.play();
    btn.textContent = "⏸️ Pausar música";
    playing = true;
  } else {
    music.pause();
    btn.textContent = "🎵 Reproducir música";
    playing = false;
  }
});
