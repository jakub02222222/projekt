const container =
  document.querySelector(".flowers-container");

const flowers = [
  "🌸",
  "🌺",
  "🌷",
  "🌹",
  "💮"
];

function createFlower(){

  const flower =
    document.createElement("div");

  flower.classList.add("flower");

  flower.innerHTML =
    flowers[Math.floor(Math.random() * flowers.length)];

  flower.style.left =
    Math.random() * 100 + "vw";

  flower.style.fontSize =
    20 + Math.random() * 40 + "px";

  flower.style.animationDuration =
    5 + Math.random() * 10 + "s";

  container.appendChild(flower);

  setTimeout(() => {
    flower.remove();
  }, 15000);
}

setInterval(createFlower, 300);