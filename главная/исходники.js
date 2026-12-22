(() => {
  // Каждая группа задаёт цвет. Исходник попадает в DOM только как текст.
  const разметка = /(?<тег><\/?[\wа-яё-]+|\/?>)|(?<поле>[\wа-яё-]+(?==))|(?<текст>"[^"]*"|&[\w#]+;)/giu;
  const стили = /(?<заметка>\/\*.*?\*\/)|(?<текст>"[^"]*"|'[^']*')|(?<поле>[-\wа-яё]+(?=\s*:))|(?<число>#[\da-f]{3,8}\b|[-.]?\d[\d.]*(?:[%\wа-яё]+)?)|(?<тег>[@.#:]?[-\wа-яё]+(?=[^{;}]*\{))|(?<вызов>[-\wа-яё]+(?=\())/giu;
  const логика = /(?<заметка>\/\/.*)|(?<текст>"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(?<число>\b\d+(?:\.\d+)?\b)|(?<слово>[$\p{L}_][$\p{L}\d_]*)|(?<тег>=>|===?|!==?|[=+])/gu;
  const ключи = new Set(("йопта ясенХуй участковый отвечаю внатуре жЫ есть нах ксива " +
    "вилкойвглаз хапнуть гоп ассо сидетьНахуй блябуду чобля иличо ичо чётко пиздишь захуярить плюсуюНа " +
    "const let function return async await for of if else new try catch throw true false null").split(" "));

  function подсветить(поле, язык, код) {
    const правило = язык === "ХУЯМЛ" ? разметка : ["ЗБСС", "CSS"].includes(язык) ? стили : логика;
    const фрагмент = document.createDocumentFragment();
    for (const текст of код.split(/\r?\n/)) {
      const строка = document.createElement("span");
      let позиция = 0;
      for (const часть of текст.matchAll(правило)) {
        let цвет = Object.keys(часть.groups).find(имя => часть.groups[имя] !== undefined);
        const слово = часть[0];
        if (цвет === "слово") {
          if (ключи.has(слово)) цвет = "тег";
          else if (текст[часть.index + слово.length] === "(") цвет = "вызов";
          else if (текст[часть.index - 1] === ".") цвет = "поле";
          else continue;
        }
        const токен = document.createElement("em");
        токен.className = цвет;
        токен.textContent = слово;
        строка.append(текст.slice(позиция, часть.index), токен);
        позиция = часть.index + слово.length;
      }
      строка.append(текст.slice(позиция));
      фрагмент.append(строка);
    }
    поле.replaceChildren(фрагмент);
    поле.scrollTo(0, 0);
  }

  window.подсветитьКод = подсветить;
  window.показатьКод = файлы => {
    const окно = document.getElementById("исходники");
    const создать = (тег, текст = "") => {
      const узел = document.createElement(тег);
      узел.textContent = текст;
      return узел;
    };
    const шапка = создать("div"), вкладки = создать("div"), поле = создать("pre");
    const копия = создать("button", "Скопировать"), закрыть = создать("button", "×");
    копия.setAttribute("aria-live", "polite");
    закрыть.setAttribute("aria-label", "Закрыть");
    закрыть.onclick = () => окно.close();
    шапка.append(создать("strong", "Код страницы"), копия, закрыть);
    поле.tabIndex = 0;
    окно.replaceChildren(шапка, вкладки, поле);
    окно.onclick = событие => {
      if (событие.target !== окно) return;
      const р = окно.getBoundingClientRect();
      if (событие.clientX < р.left || событие.clientX > р.right || событие.clientY < р.top || событие.clientY > р.bottom) окно.close();
    };

    let запрос = 0;
    for (const [язык, источник] of файлы) {
      const кнопка = создать("button", язык);
      вкладки.append(кнопка);
      кнопка.onclick = async () => {
        const номер = ++запрос;
        for (const таб of вкладки.children) таб.setAttribute("aria-pressed", таб === кнопка);
        копия.disabled = true;
        копия.textContent = "Скопировать";
        поле.textContent = "Загрузка…";
        let код;
        try {
          код = typeof источник === "function" ? await источник() : источник;
        } catch {
          if (номер === запрос) поле.textContent = "Файл недоступен. Откройте сайт по HTTP или HTTPS и повторите попытку.";
          return;
        }
        if (номер !== запрос) return;
        подсветить(поле, язык, код.trimEnd());
        копия.disabled = false;
        копия.onclick = async () => {
          try {
            await navigator.clipboard.writeText(код);
            if (номер === запрос) копия.textContent = "Скопировано";
          } catch {
            if (номер !== запрос) return;
            getSelection().selectAllChildren(поле);
            копия.textContent = document.execCommand("copy") ? "Скопировано" : "Выделено";
          }
        };
      };
    }
    вкладки.firstChild.click();
    окно.showModal();
  };
})();
