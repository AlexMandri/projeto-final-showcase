
const carrosselTrack = document.querySelector("div#carrossel-track");
const carrosselItems = carrosselTrack.children;
const totalItems = carrosselItems.length;
let currentIndex = 0;

function moverCarrossel() {
  const larguraItem = carrosselItems[0].getBoundingClientRect().width;
  currentIndex++;
  if (currentIndex >= totalItems) {
    currentIndex = 0;
  }
  carrosselTrack.style.transform = `translateX(${
    -larguraItem * currentIndex
  }px)`;
}

// Troca automática a cada 3 segundos
setInterval(moverCarrossel, 2000);