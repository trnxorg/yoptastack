// Штатный автозапуск удаляет исходный блок. Сохраняем его для инспектора и «Кода страницы».
for (const блок of document.querySelectorAll('script[type="text/yopta"]')) {
  const скрипт = document.createElement("script");
  скрипт.textContent = window.yopta(блок.textContent, "ys");
  document.body.append(скрипт);
}
