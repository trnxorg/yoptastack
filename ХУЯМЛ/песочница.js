(() => {
  "use strict";
  const найти = имя => document.getElementById(имя);
  const поле = найти("код");
  const краска = найти("краска");
  const статус = найти("статус");
  const ошибка = найти("ошибка");
  const демка = найти("превью").attachShadow({ mode: "open" });
  const стиль = document.createElement("style");
  стиль.textContent = `
    :host { display:block; overflow-wrap:anywhere }
    article { background:#12151b; border:1px solid #3a4050; border-radius:12px; padding:30px; max-width:360px; margin:auto }
    h1 { font:700 clamp(22px,3vw,30px)/1.15 Arial; letter-spacing:-1.2px; margin:0 }
    p { margin:10px 0 24px; line-height:1.4; color:#c7cbd4 }
    a { display:inline-block; color:#111317; text-decoration:none; padding:12px 18px; background:#f6f7fa; font:bold 15px Arial; border-radius:7px }
    a:hover { background:#d2e2ff }
    footer { color:#a3a7b0; font-size:13px; margin-top:24px }
    @media(max-width:500px) { article {padding:20px} }
  `;
  демка.addEventListener("submit", событие => событие.preventDefault());
  демка.addEventListener("click", событие => {
    if (событие.target.closest('a[href="#словарь"]')) {
      событие.preventDefault();
      location.href = "словарь.html";
    }
  });
  поле.wrap = "off";
  краска.setAttribute("aria-hidden", "true");
  статус.setAttribute("role", "status");
  ошибка.setAttribute("role", "alert");

  function прокрутить() {
    краска.scrollTop = поле.scrollTop;
    краска.scrollLeft = поле.scrollLeft;
  }

  function обновить() {
    // Красим только текст, разбором разметки занимается братан.js.
    краска.replaceChildren();
    for (const часть of поле.value.split(/(<\/?[\wа-яё-]+|\/?>|"[^"\n]*"|[а-яё-]+(?==))/gi)) {
      const токен = document.createElement("span");
      токен.textContent = часть;
      токен.className = часть.startsWith('"') ? "строка" :
        /^[<>/]/.test(часть) ? "тег" : /^[а-яё-]+$/i.test(часть) ? "атрибут" : "";
      краска.append(токен);
    }
    краска.append("\n");
    прокрутить();
    try {
      const кусок = ХУЯМЛ.собрать(поле.value, { пример: true });
      демка.replaceChildren(стиль, кусок);
      ошибка.hidden = true;
      статус.textContent = "Всё чётко";
    } catch (сбой) {
      ошибка.hidden = false;
      ошибка.textContent = сбой.message;
      статус.textContent = "Косяк";
    }
    найти("превью").hidden = !ошибка.hidden;
    статус.classList.toggle("косяк", !ошибка.hidden);
  }

  function сбросить() {
    поле.value = найти("образец").textContent.trim();
    поле.scrollLeft = поле.scrollTop = 0;
    обновить();
  }
  поле.addEventListener("input", обновить);
  поле.addEventListener("scroll", прокрутить);
  найти("сброс").onclick = сбросить;
  сбросить();
})();
