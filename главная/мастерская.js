(() => {
  const взять = id => document.getElementById(id);
  if (decodeURIComponent(location.hash) === "#словарь") {
    location.replace("словарь.html");
    return;
  }
  const поле = взять("код");
  взять("скачать").onclick = () => {
    const ссылка = document.createElement("a");
    ссылка.href = URL.createObjectURL(new Blob([поле.value], {type:"text/plain;charset=utf-8"}));
    ссылка.download = document.querySelector(".редактор h2").textContent;
    ссылка.click();
    setTimeout(() => URL.revokeObjectURL(ссылка.href), 10000);
  };
  const окно = взять("исходник");
  взять("открыть").onclick = () => {
    const исходники = [поле.value, ...document.querySelectorAll('script[type="text/x-huyaml"], #форма')];
    взять("текст").textContent = исходники.map(часть => (часть.textContent ?? часть).trim()).join("\n\n");
    окно.showModal();
    взять("текст").scrollTop = 0;
  };
  взять("закрыть").onclick = () => окно.close();
})();
