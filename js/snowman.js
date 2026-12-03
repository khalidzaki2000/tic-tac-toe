const snowman = document.getElementById("snowman");
const snowTrail = document.getElementById("snow-trail");

let x = window.innerWidth - 90;
let lastTrailX = x;
let walkSpeed = 0.7;
let isBusy = false;
let nextEventAt = Date.now() + randomBetween(2500, 5000);

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getTrailSpacing() {
  return window.innerWidth <= 1024 ? 18 : 28;
}

function dropSnowPuff() {
  const puff = document.createElement("span");
  puff.className = "snow-puff";

  const rect = snowman.getBoundingClientRect();
  puff.style.left = `${rect.right - 10}px`;
  snowTrail.appendChild(puff);

  setTimeout(() => puff.remove(), 6000);
}

async function doLookAround() {
  const looks = [
    "snowman--look-left",
    "snowman--look-right",
    "snowman--look-up",
  ];
  const first = looks[Math.floor(Math.random() * looks.length)];
  const second = looks[Math.floor(Math.random() * looks.length)];

  snowman.classList.add(first);
  await wait(750);
  snowman.classList.remove(first);

  if (second !== first) {
    snowman.classList.add(second);
    await wait(750);
    snowman.classList.remove(second);
  }
}

async function doDropAndFix(fallenClass) {
  const fixClass =
    fallenClass === "snowman--nose-fallen"
      ? "snowman--fix-nose"
      : "snowman--fix-arm";

  snowman.classList.add(fallenClass);
  await wait(700);

  snowman.classList.add("snowman--bend");
  await wait(500);

  snowman.classList.remove("snowman--bend");
  snowman.classList.remove(fallenClass);
  snowman.classList.add(fixClass);
  await wait(450);

  snowman.classList.remove(fixClass);
  await wait(300);
}

async function triggerRandomAction() {
  isBusy = true;
  snowman.classList.remove("snowman--walking");

  const roll = Math.random();

  if (roll < 0.55) {
    await doLookAround();
  } else if (roll < 0.78) {
    await doDropAndFix("snowman--nose-fallen");
  } else {
    await doDropAndFix("snowman--arm-fallen");
  }

  walkSpeed = randomBetween(0.45, 0.95);
  nextEventAt = Date.now() + randomBetween(2500, 6000);
  isBusy = false;
}

function step() {
  if (!isBusy) {
    snowman.classList.add("snowman--walking");
    x -= walkSpeed;

    if (lastTrailX - x >= getTrailSpacing()) {
      dropSnowPuff();
      lastTrailX = x;
    }

    if (x < -90) {
      x = window.innerWidth + 40;
      lastTrailX = x;
    }

    snowman.style.transform = `translateX(${x}px)`;

    if (Date.now() >= nextEventAt && x > 80 && x < window.innerWidth - 110) {
      triggerRandomAction();
    }
  }

  requestAnimationFrame(step);
}

export function initSnowman() {
  if (!snowman || !snowTrail) return;
  snowman.style.transform = `translateX(${x}px)`;
  requestAnimationFrame(step);
}
