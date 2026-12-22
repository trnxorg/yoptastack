// ЗБСС. Этот же словарь читает песочница.
(() => {
  "use strict";
  const свойства = {
    фон:"background", окрас:"color", "цвет-фона":"background-color", обои:"background-image",
    "размер-обоев":"background-size", "где-обои":"background-position", "повтор-обоев":"background-repeat",
    ширина:"width", вышина:"height", "ширина-максимум":"max-width", "ширина-минимум":"min-width",
    "вышина-максимум":"max-height", "вышина-минимум":"min-height", "считать-размер":"box-sizing",
    набивка:"padding", "отступ-снаружи":"margin", рамки:"border", "скруглить-углы":"border-radius",
    обводка:"outline", тень:"box-shadow", палевность:"opacity", лишнее:"overflow",
    расклад:"display", положение:"position", авторитет:"z-index", сверху:"top", снизу:"bottom",
    слева:"left", справа:"right", зазор:"gap", направление:"flex-direction", перенос:"flex-wrap",
    "по-горизонту":"justify-content", "ровняй-ряд":"align-items", "в-строй":"place-items",
    колонки:"grid-template-columns", ряды:"grid-template-rows", размах:"flex", порядок:"order",
    шрифт:"font", почерк:"font-family", кегль:"font-size", жирность:"font-weight", наклон:"font-style",
    "между-строк":"line-height", "между-букв":"letter-spacing", "ровняй-базар":"text-align",
    подчёркивание:"text-decoration", регистр:"text-transform", "тень-базара":"text-shadow",
    пробелы:"white-space", надпись:"content", курсор:"cursor", плавненько:"transition",
    преобразить:"transform", движ:"animation", фильтр:"filter", "как-влезть":"object-fit",
    пропорции:"aspect-ratio", "видно-ли":"visibility", "стиль-списка":"list-style",
    "отступ-черты":"text-underline-offset", "толщина-черты":"text-decoration-thickness",
    "окрас-черты":"text-decoration-color", "перенос-слов":"overflow-wrap", "ломать-слова":"word-break",
    "между-слов":"word-spacing", "красная-строка":"text-indent", "за-краем-строки":"text-overflow",
    "хватать-текст":"user-select", "сгладить-шрифт":"-webkit-font-smoothing", "тема":"color-scheme",
    "окрас-рамок":"border-color", "толщина-рамок":"border-width", "вид-рамок":"border-style",
    "рамки-по-бокам":"border-inline", "рамки-по-высоте":"border-block", "отступ-обводки":"outline-offset",
    "набивка-по-бокам":"padding-inline", "набивка-по-высоте":"padding-block",
    "отступ-по-бокам":"margin-inline", "отступ-по-высоте":"margin-block",
    "со-всех-сторон":"inset", "ловить-нажатия":"pointer-events", обрезка:"clip-path",
    маска:"mask-image", обособить:"isolation", "лишнее-сбоку":"overflow-x", "лишнее-снизу":"overflow-y",
    "прокрутка":"scroll-behavior", "запас-прокрутки":"scroll-margin", "за-краем":"overscroll-behavior",
    "между-колонок":"column-gap", "между-рядов":"row-gap", колонка:"grid-column", ряд:"grid-row",
    участок:"grid-area", "сам-по-горизонту":"justify-self", "сам-в-ряду":"align-self",
    "ровняй-колонки":"justify-items", "ровняй-ряды":"align-content", "сам-в-строй":"place-self",
    "на-выраст":"flex-grow", "ужаться":"flex-shrink", "база":"flex-basis",
    "откуда-крутить":"transform-origin", "задержка-движа":"animation-delay", "длина-движа":"animation-duration",
    "имя-движа":"animation-name", "сколько-раз":"animation-iteration-count", "ритм-движа":"animation-timing-function",
    "что-менять":"transition-property", "как-долго":"transition-duration", "подождать":"transition-delay",
    "обнулить-счётчик":"counter-reset", "накрутить-счётчик":"counter-increment"
  };
  for (const [край, edge] of Object.entries({сверху:"top", снизу:"bottom", слева:"left", справа:"right"})) {
    for (const ключ of ["набивка", "отступ-снаружи", "рамки"])
      свойства[ключ+"-"+край] = свойства[ключ]+"-"+edge;
  }
  const значения = {
    блок:"block", строчка:"inline", "строчный-блок":"inline-block", флекс:"flex",
    "строчный-флекс":"inline-flex", сетка:"grid", "строчная-сетка":"inline-grid",
    столбиком:"column", "в-ряд":"row", "с-переносом":"wrap", "без-переноса":"nowrap",
    посередине:"center", "по-краям":"space-between", поровну:"space-evenly", вокруг:"space-around",
    "к-началу":"flex-start", "к-концу":"flex-end", растянуть:"stretch", налево:"left", направо:"right",
    "по-ширине":"justify", "по-рамке":"border-box", прибит:"fixed", "сам-по-себе":"absolute",
    "на-месте":"relative", прилип:"sticky", спрятать:"hidden", видно:"visible", авто:"auto",
    отсутствуют:"none", нет:"none", съебался:"none", нахуй:"hidden", сплошняком:"solid",
    пунктир:"dashed", точки:"dotted", палец:"pointer", крест:"crosshair", обычный:"normal", жирный:"bold",
    курсив:"italic", подчеркнуть:"underline", заглавные:"uppercase", "без-засечек":"sans-serif",
    моно:"monospace", всё:"all", ровно:"linear", мягко:"ease", бесконечно:"infinite",
    "на-всю":"cover", вписать:"contain", "без-повтора":"no-repeat", наследуй:"inherit",
    прозрачный:"transparent", текущий:"currentColor", белый:"white", чёрный:"black", красный:"red",
    синий:"blue", зелёный:"green", жёлтый:"yellow", серый:"gray", "свой-синий":"#1649db",
    "свой-красный":"#ef4035", асфальт:"#17191f", молочный:"#f8f7f2",
    ариал:"Arial", "ариал-жирный":'"Arial Black"', гельветика:"Helvetica", консоль:"Consolas",
    "либерейшн-моно":'"Liberation Mono"', системный:"system-ui", "с-засечками":"serif",
    "как-есть-с-переносом":"pre-wrap", "как-есть":"pre", "где-угодно":"anywhere", троеточие:"ellipsis",
    "тёмная":"dark", светлая:"light", сглаженный:"antialiased", отдельно:"isolate", внутрь:"inset",
    начало:"start", конец:"end", "наоборот-в-ряд":"row-reverse", "наоборот-столбиком":"column-reverse",
    занять:"span", "авто-впихнуть":"auto-fit", "авто-заполнить":"auto-fill", плавно:"smooth",
    "плавный-старт":"ease-in", "плавный-финиш":"ease-out", "плавно-с-двух-сторон":"ease-in-out",
    "до-старта":"backwards", "после-финиша":"forwards", "туда-сюда":"alternate"
  };
  const градиенты = {овал:"ellipse", круг:"circle", у:"at", в:"in", сргб:"srgb", к:"to", вниз:"bottom", вверх:"top"};
  const меры = {пикселей:"px", пикселя:"px", пиксель:"px", пкс:"px", пх:"px", секунд:"s", сек:"s",
    мс:"ms", экранов:"vh", "ширины-экрана":"vw", градусов:"deg", гр:"deg", доля:"fr", рем:"rem", эм:"em",
    вэ:"vh", шэ:"vw", "живых-экранов":"dvh", "малых-экранов":"svh", "больших-экранов":"lvh",
    "макс-экрана":"vmax", "мин-экрана":"vmin", знаков:"ch", оборота:"turn"};
  const состояния = {навёлся:"hover", нажал:"active", фокус:"focus", "видимый-фокус":"focus-visible",
    сломано:"disabled", отмечено:"checked", первый:"first-child", последний:"last-child", "по-счёту":"nth-child",
    корень:"root", до:"before", после:"after", кроме:"not", любой:"is", "за-окном":"backdrop",
    "есть-внутри":"has", "внутри-фокус":"focus-within", пустой:"empty", намёк:"placeholder",
    выделение:"selection", "первый-своих":"first-of-type", "последний-своих":"last-of-type"};
  const функции = {повернуть:"rotate", сдвинуть:"translate", "сдвинуть-по-иксу":"translateX",
    "сдвинуть-по-игреку":"translateY", "сдвинуть-вверх":"translateY", масштаб:"scale", посчитать:"calc",
    переменная:"var", повторить:"repeat", перелив:"linear-gradient", круги:"radial-gradient",
    минимум:"min", максимум:"max", рамки:"clamp", размыть:"blur", наклонить:"skew",
    "от-и-до":"minmax", многоугольник:"polygon", "вырезать":"inset", смешать:"color-mix",
    обесцветить:"grayscale", "отбросить-тень":"drop-shadow", яркость:"brightness",
    контраст:"contrast", счётчик:"counter", ргб:"rgb", ргба:"rgba", шагами:"steps", кривая:"cubic-bezier"};
  const экран = {"меньше-движа":"prefers-reduced-motion", "без-разницы":"no-preference", убавить:"reduce",
    "любимая-тема":"prefers-color-scheme", ориентация:"orientation", книжная:"portrait", альбомная:"landscape",
    экран:"screen", печать:"print", и:"and", или:"or", не:"not"};
  const правила = {"@если-экран":"@media", "@кадры":"@keyframes", "!зубдаю":"!important"};
  const словарь = {"Свойства":свойства, "Значения":значения, "Единицы":меры, "Состояния":состояния,
    "Функции":функции, "Правила":правила, "Медиазапросы":экран, "Градиенты":градиенты};
  for (const группа of Object.values(словарь)) Object.freeze(группа);

  const указатели = new WeakMap();
  function найти(список, слово) {
    if (!список || !/[а-яё]/i.test(слово)) return слово;
    if (!указатели.has(список))
      указатели.set(список, new Map(Object.entries(список).map(([к,з]) => [к.replaceAll("ё","е"),з])));
    return указатели.get(список).get(слово.replaceAll("ё","е")) ?? слово;
  }

  // Строки, комментарии и адреса — цельные токены. Имена классов и переменных не переводим.
  const лексемы = /\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|url\((?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\\.|[^)"'\\])*\)|-?(?:\d*\.)?\d+(?:[а-яёa-z]+(?:-[а-яё]+)*|%)?|[@!]?-?[а-яёa-z_-][а-яёa-z_\d-]*|\s+|[\s\S]/gi;
  function перевести(текст) {
    const слова = текст.match(лексемы) || [];
    let шаг = 0;
    function ошибка(что, индекс = шаг) {
      const номер = слова.slice(0, индекс).join("").split("\n").length;
      throw new SyntaxError("Строка " + номер + ". " + что);
    }
    function значение(слово, индекс, ключ, вызов) {
      if (слово === "!зубдаю") return "!important";
      if (/^-?[\d.]/.test(слово)) {
        const размер = слово.replace(/[а-яё-]+$/i, мера => найти(меры, мера));
        if (слова[индекс-2] === "сдвинуть-вверх" && слова[индекс-1] === "(")
          return размер.startsWith("-") ? размер.slice(1) : "-" + размер;
        return размер;
      }
      if (слово === "сдвинуть-вверх" && (!/^-?[\d.]/.test(слова[индекс+2]) || слова[индекс+3] !== ")"))
        ошибка("Для сдвига вверх укажи размер без пробелов, например 5пкс.", индекс);
      if (слова[индекс+1] === "(") return найти(функции, слово);
      if (!вызов && (ключ === "transition" || ключ === "transition-property") && найти(свойства, слово) !== слово)
        return найти(свойства, слово);
      if (["linear-gradient","radial-gradient","color-mix"].includes(вызов))
        слово = найти(градиенты, слово);
      return найти(значения, слово);
    }
    function кусок(режим, внутри = false) {
      let итог = "";
      while (шаг < слова.length) {
        const начало = шаг;
        if (/^(\s|\/\*)/.test(слова[шаг])) { итог += слова[шаг++]; continue; }
        if (слова[шаг] === "}") {
          if (!внутри) ошибка("Лишняя закрывающая скобка.");
          шаг++;
          return итог + "}";
        }
        let скобки = 0;
        while (шаг < слова.length) {
          const с = слова[шаг];
          if (с === "/" && слова[шаг+1] === "*") ошибка("Закрой комментарий через */.");
          if (с === "'" || с === '"') ошибка("Закрой кавычки.");
          if (с === "(") скобки++;
          if (с === ")" && --скобки < 0) ошибка("Лишняя круглая скобка.");
          if (!скобки && ["{","}",";"].includes(с)) break;
          шаг++;
        }
        if (скобки) ошибка("Проверь круглые скобки.", начало);
        const часть = слова.slice(начало, шаг);
        const знак = слова[шаг];
        if (режим === "стили") {
          if (знак === "{") ошибка("Вложенные стили пока не поддерживаю.", начало);
          if (часть.length) {
            const где = часть.indexOf(":");
            if (где < 1) ошибка("После свойства поставь двоеточие.", начало);
            const ключ = найти(свойства, часть[0]);
            if (часть.slice(1, где).some(с => !/^(\s|\/\*)/.test(с))) ошибка("Проверь имя свойства.", начало);
            const вызовы = [];
            let ответ = часть.slice(где+1).map((с,i) => {
              const индекс = начало+где+1+i;
              if (с === "(") вызовы.push(найти(функции, слова[индекс-1]));
              if (с === ")") вызовы.pop();
              return значение(с,индекс,ключ,вызовы.at(-1));
            }).join("");
            ответ = ответ.replace(/!\s*зубдаю\s*$/, "!important");
            const чисто = ответ.replace(/!important\s*$/i,"").trim();
            if (typeof CSS !== "undefined" && !ключ.startsWith("--") && !CSS.supports(ключ, чисто)) {
              if (!CSS.supports(ключ, "inherit")) ошибка("Не знаю свойство «"+часть[0]+"». Глянь словарь.", начало);
              ошибка("Для «"+часть[0]+"» не подходит «"+чисто+"». Проверь значение и точку с запятой.", начало);
            }
            итог += ключ + часть.slice(1,где+1).join("") + ответ;
          }
          if (знак === ";") { итог += ";"; шаг++; }
        } else {
          if (знак !== "{") ошибка("После селектора нужна фигурная скобка.", начало);
          const правило = найти(правила, часть[0]);
          let дальше = "стили";
          if (правило === "@media") {
            дальше = "правила";
            итог += правило + часть.slice(1).map((с,i) => найти(экран, найти(свойства, значение(с,начало+i+1)))).join("");
          } else if (правило === "@keyframes") {
            дальше = "кадры";
            итог += правило + часть.slice(1).join("");
          } else if (режим === "кадры") {
            итог += часть.map(с => найти({от:"from", до:"to"},с)).join("");
          } else {
            let атрибут = false;
            const селектор = часть.map((с,i) => {
              const до = часть[i-1];
              if (с === "[") атрибут = true;
              if (с === "]") атрибут = false;
              if (атрибут) return до === "[" ? найти(globalThis.ХУЯМЛ?.примочки,с) : с;
              if (до === ":") return найти(состояния, с);
              if (до === "." || до === "#") return с;
              return найти(globalThis.ХУЯМЛ?.теги, с);
            }).join("");
            try { if (typeof document !== "undefined") document.createDocumentFragment().querySelector(селектор); }
            catch { ошибка("Проверь селектор «"+селектор.trim()+"».", начало); }
            итог += селектор;
          }
          шаг++;
          итог += "{" + кусок(дальше, true);
        }
      }
      if (внутри) ошибка("Закрой блок фигурной скобкой }.");
      return итог;
    }
    return кусок("правила");
  }

  function применить(текст, место = document.head) {
    const стиль = document.createElement("style");
    стиль.textContent = перевести(текст);
    место.append(стиль);
    return стиль;
  }
  globalThis.ЗБСС = Object.freeze({ словарь:Object.freeze(словарь), перевести, применить });
  if (typeof document === "undefined") return;
  for (const файл of document.querySelectorAll('link[rel="zbss"]')) {
    // Заполняем стили на месте, чтобы скорость сети не меняла порядок правил.
    const стиль = document.createElement("style");
    файл.after(стиль);
    fetch(файл.href).then(ответ => {
      if (!ответ.ok) throw Error("HTTP " + ответ.status);
      return ответ.text();
    }).then(текст => { стиль.textContent = перевести(текст); })
      .catch(ошибка => document.body.prepend("ЗБСС — " + файл.getAttribute("href") + ". " +
        (location.protocol === "file:" ? "Внешний файл открывай через локальный сервер." : ошибка.message)));
  }
  for (const блок of document.querySelectorAll('script[type="text/x-zbss"]')) {
    try { применить(блок.textContent); }
    catch (ошибка) { document.body.prepend(ошибка.message); throw ошибка; }
  }
})();
