// Дополнения Ёптастека к YoptaScript 2.0.6. Сам yopta.js остаётся оригинальным.
(() => {
  const район = {
    заначка:"localStorage", достатьИзЗаначки:"getItem", заныкать:"setItem", вычеркнуть:"removeItem",
    прицепить:"append", отцепить:"remove", подменитьВсех:"replaceChildren", подменитьСобой:"replaceWith",
    повеситьБирку:"setAttribute", глянутьБирку:"getAttribute", снятьБирку:"removeAttribute",
    естьБирка:"hasAttribute", ближайший:"closest", списокКличек:"classList", вписать:"add",
    перекинуть:"toggle", вСписке:"contains", погонялоКласса:"className",
    прикид:"style", задатьПрикид:"setProperty", данные:"dataset", адресок:"href",
    прокруткаСверху:"scrollTop", прокруткаСлева:"scrollLeft", открытьОкошко:"showModal",
    габариты:"getBoundingClientRect", кудаТкнули:"target", гдеИкс:"clientX", гдеИгрек:"clientY",
    левыйКрай:"left", правыйКрай:"right", нижнийКрай:"bottom",
    смотрящийЗаБлоком:"IntersectionObserver", наШухер:"observe", снятьШухер:"disconnect",
    попалВКадр:"isIntersecting", порог:"threshold", подходит:"matches",
    буфер:"clipboard", закинутьТекст:"writeText", забратьТекст:"readText",
    выделитьВсех:"selectAllChildren", упаковатьАдрес:"encodeURIComponent",
    поПолкам:"fromEntries", разнести:"flat", заменитьВсе:"replaceAll", безПовторов:"Set",
    наМесте:"has", поНомеру:"at"
  };
  if (globalThis.СловарьЙопты) СловарьЙопты["Ёптастек"] = Object.entries(район);
  const оригинал = globalThis.yopta;
  if (!оригинал) return;
  // Подменяем целые имена. Строки, шаблоны и комментарии оставляем автору.
  const части = /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\x60(?:\\[\s\S]|[^\x60\\])*\x60|\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|[$_\p{ID_Start}][$\p{ID_Continue}]*/gu;
  globalThis.yopta = (код, язык = "ys") => {
    if (язык !== "ys") return оригинал(код, язык);
    return оригинал(код.replace(части, слово => Object.hasOwn(район, слово) ? район[слово] : слово), язык);
  };
})();
