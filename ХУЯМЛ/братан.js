// Один словарь для переводчика и шпаргалки.
(() => {
  "use strict";
  const теги = Object.freeze({
    хата: "html", башка: "head", кликуха: "title", прикид: "link", тушка: "body",
    кепка: "header", вывеска: "strong", "куда-гоним": "nav", движуха: "main",
    район: "section", мутка: "article", днище: "footer", обочина: "aside",
    хуйня: "div", хуйнюшка: "span", "главный-базар": "h1", "базар-поменьше": "h2",
    "базар-ещё-поменьше": "h3", базар: "p", жиробас: "strong", перекос: "em",
    обрыв: "br", черта: "hr", стрелка: "a", фотка: "img", кнопарь: "button",
    "список-братвы": "ul", очередь: "ol", кент: "li", расклад: "table",
    ряд: "tr", главарь: "th", ячейка: "td", анкета: "form", подпись: "label",
    "впиши-сюда": "input", простыня: "textarea", секрет: "details", спойлер: "summary",
    исходник: "code", дословно: "pre", окошко: "dialog"
  });
  const примочки = Object.freeze({
    порода: "class", погоняло: "id", куда: "href", откуда: "src",
    "если-проебалось": "alt", сломано: "disabled", "вынь-да-положь": "required",
    "на-шухере": "hidden", язык: "lang", тип: "type", намёк: "placeholder",
    имя: "name", значение: "value", кому: "for", подсказка: "title",
    ширина: "width", вышина: "height", "как-звать": "aria-label",
    "только-читать": "readonly", "без-грамотеев": "spellcheck", строк: "rows",
    "куда-слать": "action", способ: "method", раскрыто: "open"
  });

  // Оставляем русские обёртки в инспекторе, сохраняя семантику HTML.
  const районы = new Set(["header", "nav", "main", "section", "article", "footer", "aside", "div", "span"]);
  const пустые = new Set(["br", "hr", "img", "input", "link"]);
  function косяк(сообщение) { throw new SyntaxError("Косяк! " + сообщение); }

  function разобрать(текст) {
    if (/<!DOCTYPE|<\?/i.test(текст)) косяк("Объявления и инструкции здесь лишние.");
    const дерево = new DOMParser().parseFromString("<корень>" + текст + "</корень>", "application/xml");
    const ошибка = дерево.querySelector("parsererror");
    if (ошибка) {
      // Некоторые версии Chromium отдают байты UTF-8 в сообщениях XML как Latin-1.
      const детали = ошибка.textContent.trim().replace(/[\xC2-\xDF][\x80-\xBF]/g,
        пара => new TextDecoder().decode(Uint8Array.from(пара, знак => знак.charCodeAt(0))));
      const пара = детали.match(/mismatch: (\S+)(?: line \d+)? and (\S+)/i);
      const где = детали.match(/line (\d+)/i);
      if (пара?.[2] === "корень") косяк("Забыл закрыть <" + пара[1] + ">.");
      if (пара) косяк("Строка " + (где?.[1] ?? "?") + ". Открыл <" + пара[1] +
        ">, а закрыл </" + пара[2] + ">. Определись, братан.");
      косяк((где ? "Строка " + где[1] + ". " : "") + "Проверь кавычки и закрывающие теги.");
    }
    return дерево.documentElement;
  }

  function проверитьАдрес(адрес, ключ) {
    let ссылка;
    try { ссылка = new URL(адрес, document.baseURI); }
    catch { косяк("Кривой адрес «" + адрес + "»."); }
    if (["https:", "http:"].includes(ссылка.protocol)) return;
    if (ключ === "href" && ["mailto:", "tel:"].includes(ссылка.protocol)) return;
    if (location.protocol === "file:" && ссылка.protocol === "file:") return;
    косяк("Схема " + ссылка.protocol + " не по понятиям.");
  }

  function перевести(узел, пример) {
    if (узел.nodeType === Node.COMMENT_NODE) return document.createComment(узел.data);
    if (узел.nodeType !== Node.ELEMENT_NODE) return document.createTextNode(узел.data);
    const имя = узел.tagName;
    if (!Object.hasOwn(теги, имя)) косяк("За тег <" + имя + "> не шарю. Загляни в словарь.");
    const тег = теги[имя];
    if (пример && ["html", "head", "title", "body", "link"].includes(тег))
      косяк("В песочнице пиши только содержимое <тушка>.");
    if (пустые.has(тег) && узел.hasChildNodes()) косяк("Внутрь <" + имя + "/> ничего не пихай.");

    const элемент = document.createElement(тег);
    if (тег === "link") элемент.rel = "stylesheet";
    for (const { name, value } of узел.attributes) {
      if (!Object.hasOwn(примочки, name)) косяк("Не знаю примочку «" + name + "» у <" + имя + ">.");
      let ключ = примочки[name];
      if (тег === "link" && ключ === "src") ключ = "href";
      if (["src", "href", "action"].includes(ключ)) {
        проверитьАдрес(value, ключ);
        if (пример && (ключ !== "href" || !value.startsWith("#")))
          косяк("В демке работают только ссылки внутри страницы, например #словарь.");
      }
      элемент.setAttribute(ключ, value);
    }
    if (тег === "link" && /\.збсс(?:[?#]|$)/i.test(элемент.getAttribute("href")))
      элемент.rel = "zbss";
    for (const дитё of узел.childNodes) элемент.append(перевести(дитё, пример));
    if (!районы.has(тег)) return элемент;
    const обёртка = document.createElement(имя);
    обёртка.style.display = "contents";
    обёртка.append(элемент);
    return обёртка;
  }

  function собрать(текст, { пример = false } = {}) {
    const корень = разобрать(текст);
    const кусок = document.createDocumentFragment();
    for (const узел of корень.childNodes) кусок.append(перевести(узел, пример));
    return кусок;
  }

  function показать(текст, место = document.body) {
    const кусок = собрать(текст);
    const хата = кусок.querySelector("html");
    if (!хата) return место.replaceChildren(кусок);
    const башка = хата.querySelector("head");
    const тушка = хата.querySelector("body");
    if (!тушка) косяк("У <хата> должна быть <тушка>.");
    if (хата.lang) document.documentElement.lang = хата.lang;
    if (башка) {
      for (const вещь of [...башка.children]) {
        if (вещь.localName === "title") document.title = вещь.textContent;
        else if (вещь.localName === "link") document.head.append(вещь);
      }
    }
    for (const { name, value } of тушка.attributes) document.body.setAttribute(name, value);
    document.body.replaceChildren(...тушка.childNodes);
  }

  globalThis.ХУЯМЛ = Object.freeze({ теги, примочки, собрать, показать });
  if (typeof document === "undefined") return;
  const рукопись = document.querySelector('script[type="text/x-huyaml"]');
  if (рукопись) {
    try { показать(рукопись.textContent); }
    catch (ошибка) {
      document.body.textContent = ошибка.message;
      throw ошибка;
    }
  }
})();
