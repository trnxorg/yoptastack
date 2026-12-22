"""Сборка Ёптастека. Запуск из любого каталога, Python 3.10+, Node.js 18+."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from io import BytesIO
import re
import subprocess
from hashlib import sha256

корень = Path(__file__).resolve().parent
выход = корень / 'dist'
библиотеки = ['ХУЯМЛ/братан.js', 'ЗБСС/ровный.js', 'ЙоптаСкрипт/yopta.js', 'ЙоптаСкрипт/район.js', 'ЙоптаСкрипт/запуск.js']
разделы = ['ХУЯМЛ', 'ЗБСС', 'ЙоптаСкрипт']
сайт = {}

def прочитать(имя):
    return (корень / имя).read_text(encoding='utf-8-sig')

def код(строка):
    return строка.encode('utf-8')

def архив(файлы):
    данные = BytesIO()
    with ZipFile(данные, 'w', ZIP_DEFLATED, compresslevel=9) as результат:
        for путь, байты in sorted(файлы.items()):
            результат.writestr(ZipInfo(путь), байты, compress_type=ZIP_DEFLATED, compresslevel=9)
    return данные.getvalue()

ядро = {'ядро/' + Path(путь).name: (корень / путь).read_bytes() for путь in библиотеки}
ядро['ядро/LICENSE.txt'] = (корень / 'ЙоптаСкрипт/LICENSE.txt').read_bytes()
ядро['ядро/LICENSE-Ёптастек.txt'] = (корень / 'LICENSE').read_bytes()
сайт.update(ядро)
# Один исходник для просмотра кода, главной и общей оболочки песочниц.
стили = прочитать('главная/стиль.збсс')
css = subprocess.check_output(['node', '-e', """
require('./ХУЯМЛ/братан.js');
require('./ЗБСС/ровный.js');
process.stdout.write(ЗБСС.перевести(require('fs').readFileSync(0, 'utf8')));
"""], cwd=корень, input=код(стили))
сайт['стиль.css'] = css
for файл in (корень / 'главная').iterdir():
    if файл.name in {'знак.svg', 'стек.svg', 'исходники.css', 'исходники.js', 'мастерская.js', 'справочник.js', 'среда.css'}:
        сайт[файл.name] = файл.read_bytes()

# Образец в ZIP и на сайте использует те же код и стили, что интерактивный блок.
главная = прочитать('главная/index.html')
разметка = re.search(r'<script type="text/plain">\s*(.*?)\s*</script>', главная, re.S)[1]
логика = re.search(r'<script type="text/x-zbss">.*?</script>\s*<script type="text/yopta">.*?</script>', главная, re.S)[0]
подключение = '\n'.join(re.findall(r'<script defer src="ядро/[^"]+"></script>', главная))
assert len(подключение.splitlines()) == len(библиотеки)
for блок, исходник in [('прикид-страницы', стили), ('движ-страницы', прочитать('главная/страница.yopta'))]:
    assert '</script' not in исходник.lower()
    метка = f'id="{блок}">'
    assert главная.count(метка) == 1
    главная = главная.replace(метка, метка + '\n' + исходник.strip() + '\n')
сайт['index.html'] = код(главная)
пример = прочитать('примеры/счётчик.html')
for имя, фрагмент in [('подключение', подключение), ('разметка', разметка), ('логика', логика)]:
    метка = f'<!-- {имя} -->'
    assert пример.count(метка) == 1
    пример = пример.replace(метка, фрагмент)
сайт['пример.html'] = код(пример)
сайт['yoptastack.zip'] = архив({'index.html':код(пример), **ядро})

# Песочницы получают общее ядро со своего домена.
for раздел in разделы:
    папка = раздел.lower() + '/'
    for страница in ['index.html', 'словарь.html']:
        текст = прочитать(раздел + '/' + страница).replace('../главная/', '../')
        for файл in библиотеки:
            путь = файл.split('/')[1] if файл.startswith(раздел + '/') else '../' + файл
            текст = текст.replace(f'src="{путь}"', f'src="../ядро/{Path(файл).name}"')
        for имя in разделы:
            текст = текст.replace('../' + имя + '/', '../' + имя.lower() + '/')
        сайт[папка + страница] = код(текст)
    for файл in (корень / раздел).iterdir():
        if файл.name in {'песочница.js','словарь.js','шмотки.css'} or файл.suffix == '.svg':
            сайт[папка + файл.name] = файл.read_bytes()

# Обновляем URL только тех ресурсов, содержимое которых изменилось.
def версия(путь):
    return sha256(сайт[путь]).hexdigest()[:12]

def пометить(совпадение, страница):
    адрес = совпадение[2]
    путь = адрес[3:] if адрес.startswith('../') else (Path(страница).parent / адрес).as_posix()
    if путь not in сайт:
        raise FileNotFoundError(путь)
    return f'{совпадение[1]}"{адрес}?v={версия(путь)}"'

for имя in сайт:
    if имя.endswith('.html'):
        html = сайт[имя].decode()
        сайт[имя] = код(re.sub(r'(href=|src=)"((?:\.\./)?(?:ядро/)?[^"/]+\.(?:css|js))"', lambda m: пометить(m, имя), html))

for имя, данные in сайт.items():
    файл = выход / 'site' / имя
    файл.parent.mkdir(parents=True, exist_ok=True)
    файл.write_bytes(данные)
архивный = выход / 'ёптастек.рф.zip'
архивный.write_bytes(архив(сайт))
with ZipFile(архивный) as проверка:
    assert проверка.testzip() is None
    assert set(проверка.namelist()) == set(сайт)
    assert all(проверка.read(имя) == (выход / 'site' / имя).read_bytes() for имя in сайт)
print(f'Ёптастек · {len(сайт)} файлов · {архивный.stat().st_size} байт')
