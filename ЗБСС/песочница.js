(() => {
  "use strict";
  const взять = имя => document.getElementById(имя);
  const поле = взять("код"), краска = взять("краска");
  const ошибка = взять("ошибка"), статус = взять("статус"), перевод = взять("перевод");
  const форма = взять("форма").textContent.trim();
  const вид = взять("образ");
  const рамка = document.createElement("iframe");
  рамка.title = "Пример применения ЗБСС";
  рамка.setAttribute("sandbox", "");
  вид.append(рамка);
  статус.setAttribute("role", "status");
  ошибка.setAttribute("role", "alert");
  краска.setAttribute("aria-hidden", "true");
  поле.wrap = "off";

  // При повторном разборе HTML браузер не узнает кириллические обёртки.
  const макет = document.createElement("div");
  макет.append(ХУЯМЛ.собрать(форма, {пример:true}));
  for (const блок of макет.querySelectorAll("*")) {
    if (Object.hasOwn(ХУЯМЛ.теги, блок.localName)) блок.replaceWith(...блок.childNodes);
  }
  const основа = `<!doctype html><html lang="ru"><meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'">
    <style>
      * { box-sizing:border-box }
      body { margin:0; min-height:100vh; padding:14px; display:grid; place-items:center; font:16px Arial; color:#f6f7fa;
        background:radial-gradient(#a2b3e226 1px,transparent 1px) center/18px 18px,#17191f }
      article { text-align:center; max-width:100%; overflow-wrap:anywhere }
      span { display:flex; align-items:center; gap:10px; font-size:32px; line-height:1 }
      span:before,span:after { content:""; flex:1; height:4px; border:solid; border-width:2px 0 }
      h1 { font:italic 900 clamp(15px,5.1vw,32px)/1.05 "Arial Black",Arial; text-transform:uppercase; margin:9px 0; letter-spacing:-.06em }
      p { font:bold clamp(9px,2.4vw,12px) Arial; text-transform:uppercase; letter-spacing:.19em; margin:0 }
    </style>`;

  function прокрутить() {
    краска.scrollTop = поле.scrollTop;
    краска.scrollLeft = поле.scrollLeft;
  }
  function подсветить() {
    краска.replaceChildren();
    const куски = поле.value.match(/\/\*[\s\S]*?\*\/|#[\da-f]+|[.#@!]?[а-яёa-z_-][а-яёa-z\d_-]*|-?[\d.]+[а-яёa-z%]*|\s+|./gi) || [];
    for (const [номер, кусок] of куски.entries()) {
      const часть = document.createElement("span");
      часть.textContent = кусок;
      if (/^[.#@]/.test(кусок)) часть.className = "селектор";
      else if (/^-?[\d.]/.test(кусок)) часть.className = "цифра";
      else if (/^[а-яёa-z]/i.test(кусок)) часть.className = куски[номер+1] === ":" ? "ключ" : "слово";
      краска.append(часть);
    }
    краска.append("\n");
    прокрутить();
  }

  let режим = "результат", css = "";
  function показать() {
    for (const кнопка of взять("виды").children)
      кнопка.setAttribute("aria-pressed", кнопка.id === режим);
    ошибка.hidden = !ошибка.textContent || режим === "разметка";
    вид.hidden = !ошибка.hidden || режим !== "результат";
    перевод.hidden = !ошибка.hidden || режим === "результат";
    перевод.textContent = режим === "разметка" ? форма : css;
  }
  function обновить() {
    подсветить();
    try {
      css = ЗБСС.перевести(поле.value);
      рамка.srcdoc = основа + "<style>" + css.replaceAll("<","\\3c ") + "</style><body>" + макет.innerHTML;
      ошибка.textContent = "";
      статус.textContent = "Всё ЗБСС";
    } catch (сбой) {
      ошибка.textContent = сбой.message;
      статус.textContent = "Поправь";
    }
    статус.classList.toggle("косяк", !!ошибка.textContent);
    показать();
  }
  for (const кнопка of взять("виды").children) кнопка.onclick = () => {
    режим = кнопка.id;
    показать();
  };
  поле.addEventListener("input", обновить);
  поле.addEventListener("scroll", прокрутить);
  function сбросить() {
    режим = "результат";
    поле.value = взять("пример").textContent.trim();
    поле.scrollLeft = поле.scrollTop = 0;
    обновить();
  }
  взять("сброс").onclick = сбросить;
  сбросить();
})();
