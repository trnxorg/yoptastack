(() => {
  const взять = имя => document.getElementById(имя);
  const запрос = взять("запрос"), термины = взять("термины"), группы = взять("группы");
  const словарь = window.СловарьЙопты ?? (window.ЗБСС
    ? {...ЗБСС.словарь, "Теги":ХУЯМЛ.теги}
    : {"Теги":ХУЯМЛ.теги,"Атрибуты":ХУЯМЛ.примочки});
  const ключ = слово => слово.toLowerCase().replaceAll("ё","е").trim();
  const разделы = Object.entries(словарь).map(([имя, пары]) => {
    const список = Array.isArray(пары) ? пары : Object.entries(пары);
    return [имя, список.map(([наш, их]) => {
      const начало = имя === "Состояния" ? (["до","после","за-окном","намёк","выделение"].includes(наш) ? "::" : ":") : имя === "Теги" ? "<" : "";
      const конец = имя === "Функции" ? "()" : имя === "Теги" ? ">" : "";
      return [начало+наш+конец, начало+их+конец];
    })];
  });
  let фильтр = "Все";
  const создать = (тег, текст) => {
    const узел = document.createElement(тег);
    узел.textContent = текст;
    return узел;
  };
  function показать() {
    const поиск = ключ(запрос.value);
    let всего = 0;
    const фрагмент = document.createDocumentFragment();
    for (const кнопка of группы.children) кнопка.setAttribute("aria-pressed", кнопка.textContent === фильтр);
    for (const [имя, пары] of разделы) {
      if (фильтр !== "Все" && фильтр !== имя) continue;
      const список = document.createElement("dl");
      for (const [наш, их] of пары) {
        if (поиск && !ключ(наш).includes(поиск) && !ключ(их).includes(поиск)) continue;
        const пара = document.createElement("div");
        пара.append(создать("dt", их), создать("dd", наш));
        список.append(пара);
        всего++;
      }
      if (список.children.length) фрагмент.append(создать("h2", имя),список);
    }
    взять("количество").textContent = всего;
    if (!всего) {
      const сброс = создать("button","Сбросить поиск");
      сброс.onclick = () => { запрос.value = ""; фильтр = "Все"; обновить(); запрос.focus(); };
      фрагмент.append(создать("p","Совпадений нет."),сброс);
    }
    термины.replaceChildren(фрагмент);
  }
  function обновить() {
    показать();
    const адрес = new URL(location.href);
    for (const [имя, значение] of [["q",запрос.value.trim()],["group",фильтр === "Все" ? "" : фильтр]]) {
      if (значение) адрес.searchParams.set(имя, значение);
      else адрес.searchParams.delete(имя);
    }
    if (location.protocol !== "file:") history.replaceState(null,"",адрес);
  }
  const параметры = new URLSearchParams(location.search);
  запрос.value = параметры.get("q") || "";
  if (Object.hasOwn(словарь, параметры.get("group"))) фильтр = параметры.get("group");
  for (const имя of ["Все",...Object.keys(словарь)]) {
    const кнопка = создать("button",имя);
    кнопка.onclick = () => {
      фильтр = имя;
      обновить();
      if (группы.getBoundingClientRect().top > термины.getBoundingClientRect().top + 40)
        запрос.scrollIntoView({block:"start"});
    };
    группы.append(кнопка);
  }
  запрос.oninput = обновить;
  взять("количество").setAttribute("role","status");
  показать();
})();
