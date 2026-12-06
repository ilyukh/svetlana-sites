// Стопка фотографий в карточке работы: клик по снимку или стрелки листают
// все фото объекта, не уходя со страницы.

const GALLERY = {
  1: [{f:"1/01.jpg",c:"До и после"},{f:"1/02.jpg",c:"После ремонта"},{f:"1/03.jpg",c:"До и после"},{f:"1/04.jpg",c:"После ремонта"},{f:"1/05.jpg",c:"До и после"},{f:"1/06.jpg",c:"До и после"},{f:"1/07.jpg",c:"До и после"},{f:"1/08.jpg",c:"До и после"},{f:"1/09.jpg",c:"До и после"}],
  2: [{f:"2/01.jpg",c:"После ремонта"},{f:"2/02.jpg",c:"До и после"},{f:"2/03.jpg",c:"После ремонта"},{f:"2/04.jpg",c:"До и после"},{f:"2/05.jpg",c:"До и после"},{f:"2/06.jpg",c:"До и после"},{f:"2/07.jpg",c:"До и после"},{f:"2/08.jpg",c:"До и после"},{f:"2/09.jpg",c:"До и после"},{f:"2/10.jpg",c:"До и после"}],
  3: [{f:"3/01.jpg",c:"До и после"},{f:"3/02.jpg",c:"После ремонта"},{f:"3/03.jpg",c:"До и после"},{f:"3/04.jpg",c:"После ремонта"},{f:"3/05.jpg",c:"До и после"},{f:"3/06.jpg",c:"После ремонта"},{f:"3/07.jpg",c:"После ремонта"},{f:"3/08.jpg",c:"После ремонта"},{f:"3/09.jpg",c:"После ремонта"},{f:"3/10.jpg",c:"Дизайн-проект"}],
  4: [{f:"4/01.jpg",c:"До и после"},{f:"4/02.jpg",c:"После ремонта"},{f:"4/03.jpg",c:"До и после"},{f:"4/04.jpg",c:"После ремонта"},{f:"4/05.jpg",c:"До и после"},{f:"4/06.jpg",c:"После ремонта"},{f:"4/07.jpg",c:"До и после"},{f:"4/08.jpg",c:"После ремонта"},{f:"4/09.jpg",c:"После ремонта"},{f:"4/10.jpg",c:"После ремонта"}],
  5: [{f:"5/01.jpg",c:"До и после"},{f:"5/02.jpg",c:"После ремонта"},{f:"5/03.jpg",c:"До и после"},{f:"5/04.jpg",c:"После ремонта"},{f:"5/05.jpg",c:"До и после"},{f:"5/06.jpg",c:"До и после"},{f:"5/07.jpg",c:"До и после"}],
  6: [{f:"6/01.jpg",c:"До и после"},{f:"6/02.jpg",c:"После ремонта"},{f:"6/03.jpg",c:"До и после"},{f:"6/04.jpg",c:"После ремонта"},{f:"6/05.jpg",c:"До и после"},{f:"6/06.jpg",c:"Дом снаружи"}]
};

// какой снимок уже стоит в разметке — с него и продолжаем листать
const START = { 1: 2, 2: 5, 3: 0, 4: 4, 5: 0, 6: 0 };

const NAMES = {
  1: "Однокомнатная квартира старого фонда",
  2: "Четырёхкомнатная квартира старого фонда",
  3: "Однушка в новостройке",
  4: "Студия йоги",
  5: "Двушка старого фонда",
  6: "Коттедж в Михайловске"
};

const PATH = "assets/img/gallery/";

document.querySelectorAll(".obj-fan").forEach(function (fan) {
  const id = fan.dataset.obj;
  const items = GALLERY[id];
  if (!items || items.length < 2) return;

  const img = fan.querySelector(".fan-img");
  const count = fan.querySelector(".fan-count");
  const cap = fan.querySelector(".fan-cap");
  const stage = fan.querySelector(".fan-btn-img");
  let i = START[id] || 0;

  function label() {
    count.textContent = (i + 1) + " из " + items.length;
    cap.textContent = items[i].c;
  }

  function preload(n) {
    const it = items[(n + items.length) % items.length];
    new Image().src = PATH + it.f;
  }

  function go(n) {
    i = (n + items.length) % items.length;
    img.src = PATH + items[i].f;
    img.alt = NAMES[id] + ", " + items[i].c.toLowerCase();
    label();
    preload(i + 1);
    preload(i - 1);
  }

  stage.addEventListener("click", function () { go(i + 1); });

  fan.querySelectorAll(".fan-btn").forEach(function (b) {
    b.addEventListener("click", function () { go(i + Number(b.dataset.dir)); });
  });

  // свайп на телефоне
  let x0 = null;
  stage.addEventListener("touchstart", function (e) {
    x0 = e.changedTouches[0].clientX;
  }, { passive: true });

  stage.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); }
    x0 = null;
  }, { passive: true });

  label();
  preload(i + 1);
});

// Заявка: отправлять некуда (статичный сайт, без сервера), поэтому форма
// собирает текст и открывает Telegram с готовым сообщением - отправляет
// сам человек, нажав «Отправить» уже в Telegram.
const requestForm = document.getElementById("requestForm");
if (requestForm) {
  requestForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!requestForm.reportValidity()) return;

    const name = requestForm.name.value.trim();
    const phone = requestForm.phone.value.trim();
    const comment = requestForm.comment.value.trim();

    let text = "Заявка с сайта.\nИмя: " + name + "\nТелефон: " + phone;
    if (comment) text += "\nОбъект: " + comment;

    window.open("https://t.me/r909rr?text=" + encodeURIComponent(text), "_blank", "noopener");
  });
}

// Меню на телефоне: кнопка «Меню» раскрывает список разделов, закрывается
// по выбору пункта, по Escape и по касанию вне шапки.
const head = document.querySelector(".head");
const menuBtn = document.querySelector(".menu-btn");
if (head && menuBtn) {
  const label = menuBtn.querySelector("span");

  function setMenu(open) {
    head.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Закрыть" : "Меню";
  }

  menuBtn.addEventListener("click", function () {
    setMenu(!head.classList.contains("menu-open"));
  });

  head.querySelectorAll(".head-nav a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  document.addEventListener("click", function (e) {
    if (!head.contains(e.target)) setMenu(false);
  });
}
