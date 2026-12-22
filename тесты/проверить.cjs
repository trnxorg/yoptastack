const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

const корень = path.join(__dirname, "..");
const сайт = path.join(корень, "dist", "site");
const адрес = файл => pathToFileURL(path.join(сайт, файл)).href;
const читать = файл => fs.readFileSync(path.join(корень, файл), "utf8");
const языки = ["ХУЯМЛ", "ЗБСС", "ЙоптаСкрипт"];

async function проверить() {
  const браузер = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || undefined });
  try {
    const страница = await браузер.newPage();
    const ошибки = [];
    страница.setDefaultTimeout(6000);
    страница.on("pageerror", ошибка => ошибки.push(ошибка.message));
    страница.on("requestfailed", запрос => ошибки.push(запрос.url()));
    const узел = селектор => страница.locator(селектор);

    for (const язык of языки) {
      await страница.goto(pathToFileURL(path.join(корень, язык, "проверка.html")).href);
      const итог = await узел("#отчёт").innerText();
      assert.match(итог, /^Всё (чётко|ЗБСС)/);
      console.log(язык, итог);
    }
    const пары = await страница.evaluate(() => СловарьЙопты.Ёптастек.map(([рус, англ]) => [англ, рус]));
    assert.deepEqual(пары, JSON.parse(читать("ЙоптаСкрипт/для-форка.json")));

    for (const width of [360, 1280]) {
      await страница.setViewportSize({ width, height: 780 });
      await страница.goto(адрес("index.html"));
      assert(await страница.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await узел("#код-страницы").click();
      for (const язык of языки) {
        await узел("#исходники").getByRole("button", {name: язык, exact: true}).click();
        await узел("#исходники em").first().waitFor();
        if (язык !== "ХУЯМЛ") {
          const файл = язык === "ЗБСС" ? "стиль.збсс" : "страница.yopta";
          const строки = await узел("#исходники pre span").allTextContents();
          assert.equal(строки.join("\n"), читать("главная/" + файл).trim().replaceAll("\r\n", "\n"));
        }
      }
      await страница.keyboard.press("Escape");
      for (let н = 0; н < языки.length; н++) {
        await узел("#выбор-языка button").nth(н).click();
        assert.equal(await узел("#пары a").count(), 4);
        await узел(".вкладки button").nth(н).click();
        assert(await узел("#код em").count() > 0);
      }
      await узел("#подключить").click();
      assert.equal((await узел("#ссылки").innerText()).split("\n").length, 5);
      await узел("#закрыть").click();
      await проверитьСчётчик();
    }

    async function проверитьСчётчик() {
      await узел("#счёт").click();
      assert.equal(await узел("#счёт").innerText(), "Нажатий — 1");
    }
    await страница.goto(адрес("пример.html"));
    await проверитьСчётчик();

    // Пример из README проверяем с локальными копиями файлов CDN.
    const пример = читать("README.md").split("\x60\x60\x60html")[1].split("\x60\x60\x60")[0];
    await страница.goto("about:blank");
    await страница.route("https://**/*", запрос => {
      const url = new URL(запрос.request().url());
      if (url.hostname !== new URL("https://ёптастек.рф").hostname) return запрос.abort();
      const файл = decodeURIComponent(url.pathname);
      if (!/^\/ядро\/[^/]+\.js$/.test(файл)) return запрос.abort();
      return запрос.fulfill({path: path.join(сайт, файл), contentType: "text/javascript"});
    });
    await страница.setContent(пример);
    await проверитьСчётчик();

    for (const [язык, слово] of [["хуямл", "днище"], ["збсс", "отступ-черты"], ["йоптаскрипт", "заныкать"]]) {
      await страница.goto(адрес(язык + "/словарь.html"));
      await узел("#запрос").fill(слово);
      assert((await узел("#термины").innerText()).includes(слово));
      await страница.goto(адрес(язык + "/index.html"));
      assert((await узел("#код").inputValue()).length > 0);
      if (язык === "йоптаскрипт") {
        await узел("#код").fill("красноглазое.чмо([1,2,3].поНомеру(-1)) нах");
        await узел("#пуск").click();
        await узел("#вывод").getByText("3", {exact: true}).waitFor();
      }
      if (язык === "збсс") {
        await узел("#код").fill(".нашивка{плавненько:окрас .2сек}");
        assert.match(await узел("#перевод").textContent(), /transition:color/);
      }
    }
    assert.deepEqual(ошибки, []);
    console.log("Главная, пример, README, словари и песочницы прошли проверку.");
  } finally {
    await браузер.close();
  }
}
проверить().catch(ошибка => {
  console.error(ошибка);
  process.exitCode = 1;
});
