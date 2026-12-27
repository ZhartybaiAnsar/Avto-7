# Safar — автокөлік жалдау

Зертханалық жұмыс №3, 7-нұсқа. Орындаған — Жартыбай Аңсар.

Басты бетте Астанадағы үш таңдаулы көлік көрсетілген. Автопаркте тоғыз көлік бар. Астана, Көкшетау және Қарағанды қалаларының әрқайсысында Toyota RAV4, Kia Sportage және Toyota Camry ұсынылған. Әр көліктің жылы мен тәуліктік бағасы жеке берілген.

## Іске қосу

Windows жүйесінде Python 3.10 немесе одан кейінгі нұсқасы орнатылған компьютерде архивті шығарып, `run.bat` файлын ашыңыз. Алғашқы іске қосқанда Django интернет арқылы орнатылады. Терминал ашық тұрғанда браузерден [басты бетті](http://127.0.0.1:8000/) немесе [автопаркті](http://127.0.0.1:8000/cars/) ашуға болады.

VS Code терминалында жоба қалтасынан іске қосу командалары:

```sh
python -m pip install -r requirements.txt
python manage.py runserver
```

## Макет және шаблондар

- Беттердің негізі — №2 жұмыстағы Safar макеті. Басты беттің суреттері, көлік фотолары және Inter қарпі сол макеттен алынды. Figma айнымалыларының [экспортындағы](docs/tokens.json) Light және Dark мәндері `static/src/input.css` ішіндегі `@theme` және `.dark` блоктарына көшірілді.
- `templates/base.html` екі бетке ортақ. `partials/` қалтасында навигация, төменгі бөлік және қала мен күндерді таңдау өрістері орналасқан. `components/` қалтасындағы үш компонент — батырма, мәртебе белгісі және көлік карточкасы.
- `pages/views.py` көлік тізімін сақтайды, қала, шанақ түрі және модель бойынша іздейді. Қайтару күні алу күнінен кейін болуы тиіс. Карточкадағы көрсеткі жалдау мерзімі мен жалпы құнын ашады. Оқу жобасындағы брондар мен тақырып таңдауы осы браузерде сақталады.

## Tailwind CSS v4

Құрастырылған `static/css/app.css` архивке енгізілген. Стильдерді өңдегенде Windows PowerShell ішінде жоба қалтасынан Tailwind CSS 4.1.18 Standalone CLI іске қосылады:

```powershell
Invoke-WebRequest https://github.com/tailwindlabs/tailwindcss/releases/download/v4.1.18/tailwindcss-windows-x64.exe -OutFile tailwindcss.exe
.\tailwindcss.exe -i static/src/input.css -o static/css/app.css --watch --minify
```

`@source "../../templates"` барлық Django шаблондарынан қолданылған кластарды жинайды. 390 px экранда торда бір, 768 px экранда екі, 1280 px экранда үш баған бар. Бонус тапсырмасында карточканың жеке контейнері 512 px-ге жеткенде `@container` сурет пен сипаттаманы қатар орналастырады.

## Қолжетімділік

«Мазмұнға өту» сілтемесі Tab пернесімен көрінеді. 768 px-ден тар экранда негізгі навигация мәзір батырмасымен ашылады. Escape мәзірді немесе ашық диалогты жабады. Әр бетте бір негізгі тақырып бар, ал көлік суреттеріне қазақша сипаттама берілген.

Lighthouse 13.9.1 Accessibility нәтижелері. Скриншоттарда есептің бағасы мен сол тексеріс кезінде Lighthouse түсірген бет қатар берілген.

| Тексеру режимі | Басты бет | Автопарк |
|---|---|---|
| Мобильді, ашық · 390 × 844 | [![Басты бет, Мобильді, ашық · 390 × 844, Accessibility 100/100](docs/lighthouse/home-mobile.png)](docs/lighthouse/home-mobile.html) [100/100 · толық есеп](docs/lighthouse/home-mobile.html) | [![Автопарк, Мобильді, ашық · 390 × 844, Accessibility 100/100](docs/lighthouse/fleet-mobile.png)](docs/lighthouse/fleet-mobile.html) [100/100 · толық есеп](docs/lighthouse/fleet-mobile.html) |
| Компьютер, ашық · 1280 × 900 | [![Басты бет, Компьютер, ашық · 1280 × 900, Accessibility 100/100](docs/lighthouse/home-desktop.png)](docs/lighthouse/home-desktop.html) [100/100 · толық есеп](docs/lighthouse/home-desktop.html) | [![Автопарк, Компьютер, ашық · 1280 × 900, Accessibility 100/100](docs/lighthouse/fleet-desktop.png)](docs/lighthouse/fleet-desktop.html) [100/100 · толық есеп](docs/lighthouse/fleet-desktop.html) |
| Компьютер, қараңғы · 1280 × 900 | [![Басты бет, Компьютер, қараңғы · 1280 × 900, Accessibility 100/100](docs/lighthouse/home-dark.png)](docs/lighthouse/home-dark.html) [100/100 · толық есеп](docs/lighthouse/home-dark.html) | [![Автопарк, Компьютер, қараңғы · 1280 × 900, Accessibility 100/100](docs/lighthouse/fleet-dark.png)](docs/lighthouse/fleet-dark.html) [100/100 · толық есеп](docs/lighthouse/fleet-dark.html) |
