(() => {
  "use strict";
  const взять = имя => document.getElementById(имя);
  const поле = взять("код"), краска = взять("краска"), вывод = взять("вывод");
  const перевод = взять("перевод"), статус = взять("статус");
  const слова = new Set(Object.values(СловарьЙопты).flat().map(([команда]) => команда.trim()));
  краска.setAttribute("aria-hidden", "true");
  статус.setAttribute("role", "status");
  поле.wrap = "off";

  function прокрутить() {
    краска.scrollTop = поле.scrollTop;
    краска.scrollLeft = поле.scrollLeft;
  }
  function подсветить() {
    краска.replaceChildren();
    const части = поле.value.match(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[а-яёa-z_][а-яёa-z_\d]*|\d+|\s+|./gi) || [];
    for (const текст of части) {
      const кусок = document.createElement("span");
      кусок.textContent = текст;
      if (слова.has(текст)) кусок.className = "ключ";
      else if (/^["'\/]/.test(текст)) кусок.className = "строка";
      else if (/^[а-яёa-z_]/i.test(текст)) кусок.className = "имя";
      краска.append(кусок);
    }
    краска.append("\n");
    прокрутить();
  }

  function вкладка(имя) {
    for (const кнопка of взять("виды").children)
      кнопка.setAttribute("aria-pressed", кнопка.id === имя);
    взять("образ").hidden = имя !== "результат";
    перевод.hidden = имя !== "таблица";
  }
  for (const кнопка of взять("виды").children) кнопка.onclick = () => вкладка(кнопка.id);

  // Редактор запускает только отдельный Worker. Код посетителя не попадает в DOM страницы.
  function подключитьКонсоль() {
    let строк = 0;
    function показать(значение) {
      if (typeof значение !== "object") return String(значение);
      try { return JSON.stringify(значение); } catch { return String(значение); }
    }
    function печать(...значения) {
      if (++строк > 100) return;
      postMessage({строка:значения.map(показать).join(" ").slice(0, 2000)});
      if (строк === 100) postMessage({строка:"Показаны первые 100 строк."});
    }
    for (const метод of ["log", "info", "warn", "error", "debug", "table", "dir"]) console[метод] = печать;
    self.alert = печать;
  }
  let процесс, адрес, таймер;
  function остановить() {
    clearTimeout(таймер);
    if (процесс) процесс.terminate();
    if (адрес) URL.revokeObjectURL(адрес);
    процесс = адрес = null;
  }
  function состояние(текст, ошибка = false) {
    статус.textContent = текст;
    статус.classList.toggle("косяк", ошибка);
    вывод.classList.toggle("косяк", ошибка);
  }
  function строка(текст) {
    const ряд = document.createElement("div");
    ряд.textContent = текст;
    вывод.append(ряд);
  }
  function сбой(текст) {
    остановить();
    состояние("Ошибка", true);
    строка(текст);
  }
  function обновить() {
    остановить();
    подсветить();
    вывод.replaceChildren();
    try {
      перевод.textContent = window.yopta(поле.value, "ys");
      состояние("Готово");
      строка("Нажми «Запустить» или Ctrl + Enter.");
      return true;
    } catch (ошибка) {
      перевод.textContent = ошибка.message;
      сбой(ошибка.message);
      return false;
    }
  }
  function запустить() {
    вкладка("результат");
    if (!обновить()) return;
    состояние("Запуск…");
    вывод.replaceChildren();
    const начало = "(" + подключитьКонсоль.toString() + ")();\n(async () => {\n";
    const конец = "\n})().then(() => postMessage({готово:true}), e => postMessage({ошибка:String(e)}));";
    const сдвиг = начало.split("\n").length - 1;
    try {
      адрес = URL.createObjectURL(new Blob([начало, перевод.textContent, конец], {type:"text/javascript"}));
      const запуск = процесс = new Worker(адрес);
      запуск.onmessage = ({data}) => {
        if (запуск !== процесс || !data) return;
        if (typeof data.ошибка === "string") {
          сбой(data.ошибка + (/document|window/.test(data.ошибка) ? "\nСтраница недоступна в консоли. Используй красноглазое.чмо()." : ""));
        } else if (data.готово) {
          остановить();
          состояние("Чётко");
          if (!вывод.children.length) строка("Готово. Вывода в консоль нет.");
        } else if (typeof data.строка === "string" && вывод.children.length < 101) {
          строка(data.строка.slice(0,2000));
        }
      };
      запуск.onerror = событие => {
        событие.preventDefault();
        if (запуск !== процесс) return;
        const номер = Math.min(поле.value.split("\n").length, событие.lineno - сдвиг);
        сбой((номер > 0 ? "Строка " + номер + ". " : "") + событие.message);
      };
      таймер = setTimeout(() => сбой("Прошло 2 секунды. Остановил выполнение. Проверь циклы."), 2000);
    } catch (ошибка) { сбой(ошибка.message); }
  }
  function сбросить() {
    поле.value = взять("пример").textContent.trim();
    поле.scrollTop = поле.scrollLeft = 0;
    запустить();
  }
  поле.addEventListener("scroll", прокрутить);
  поле.addEventListener("input", обновить);
  поле.addEventListener("keydown", событие => {
    if ((событие.ctrlKey || событие.metaKey) && событие.key === "Enter") {
      событие.preventDefault();
      запустить();
    }
  });
  взять("пуск").onclick = запустить;
  взять("сброс").onclick = сбросить;
  сбросить();
})();
