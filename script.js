const state = { animal: "cat" };

const dogFacts = [
  "Нюх собаки приблизно у 40 разів гостріший за людський.",
  "Відбиток носа собаки унікальний для кожної тварини.",
  "Собаки розуміють до 250 слів і жестів.",
  "Собаки бачать кольори, але гірше за людей розрізняють червоний і зелений.",
];

const catFallback = [
  "Коти сплять близько 13–16 годин на добу.",
  "Кіт може видавати понад 100 різних звуків.",
  "Ніс кожного кота унікальний, як відбиток пальця.",
];

const els = {
  fact: document.getElementById("fact"),
  photo: document.getElementById("photo"),
  refresh: document.getElementById("refresh"),
  cat: document.getElementById("catBtn"),
  dog: document.getElementById("dogBtn"),
};

function setAnimal(animal) {
  state.animal = animal;
  els.cat.classList.toggle("active", animal === "cat");
  els.dog.classList.toggle("active", animal === "dog");
  document.documentElement.style.setProperty(
    "--accent",
    animal === "cat" ? "var(--cat)" : "var(--dog)"
  );
  loadFact();
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function getCatFact() {
  const res = await fetch("https://catfact.ninja/fact");
  const data = await res.json();
  return data.fact;
}

async function getDogImage() {
  const res = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await res.json();
  return data.message;
}

async function loadFact() {
  els.refresh.disabled = true;
  els.fact.classList.add("loading");
  els.fact.textContent = "Завантаження…";

  const isCat = state.animal === "cat";

  els.photo.src = isCat
    ? "https://cataas.com/cat?ts=" + Date.now()
    : await getDogImage().catch(() => "https://cataas.com/cat?ts=" + Date.now());

  if (isCat) {
    try {
      els.fact.textContent = await getCatFact();
    } catch (e) {
      els.fact.textContent = pick(catFallback);
    }
  } else {
    els.fact.textContent = pick(dogFacts);
  }

  els.fact.classList.remove("loading");
  els.refresh.disabled = false;
}

els.cat.addEventListener("click", () => setAnimal("cat"));
els.dog.addEventListener("click", () => setAnimal("dog"));
els.refresh.addEventListener("click", loadFact);

loadFact();