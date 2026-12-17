# Синева Круиз

Итоговая работа по веб-дизайну
Еньшин Тимофей Кириллович, группа 3МД15, 2026

«Синева Круиз» — сайт аренды яхт и катеров с капитаном в Петербурге. На нём можно выбрать судно и маршрут, посмотреть услуги на борту и оставить заявку на прогулку. Сайт сделан для пар, компаний друзей, организаторов праздников и гостей города.

## Ссылки

- [Опубликованный сайт](https://psixovski.github.io/sineva-site/)
- [Прототип в Figma](https://www.figma.com/proto/Jy8JXiS8tme94wluiDLbQw/Sineva?node-id=56-219&starting-point-node-id=56%3A219&scaling=scale-down-width&content-scaling=fixed)
- [Макеты и UI kit в Figma](https://www.figma.com/design/Jy8JXiS8tme94wluiDLbQw/?node-id=56-219) (страница «1920»)
- [Структура и вайрфреймы в Figma](https://www.figma.com/design/80w7k61CUSJ7prDUYhOXuW/?node-id=55-3)

## Страницы

| Страница | HTML-файл | Технология |
| --- | --- | --- |
| Главная | [index.html](index.html) | Flexbox |
| Каталог | [catalog.html](catalog.html) | CSS Grid |
| Маршруты | [routes.html](routes.html) | Bootstrap |
| Бронирование | [booking.html](booking.html) | Bootstrap |
| Подтверждение | [success.html](success.html) | Bootstrap |

## Интерактивность

Весь код лежит в [js/script.js](js/script.js).

- **Фильтр судов**, `catalog.html`. Пользователь нажимает «Катера», «Яхты» или «Парусные», и в каталоге остаются только подходящие карточки. Такой же фильтр работает на `routes.html`.
- **Описание маршрута**, `routes.html`. Кнопка «Подробнее…» открывает окно с картой и полным текстом.
- **Бронирование**, `booking.html`. Форма подставляет выбранное судно, проверяет поля и показывает детали брони на `success.html`. Это учебная форма: данные никуда не отправляются.

## Зависимости и заимствования

- [Bootstrap 5.3.9](https://getbootstrap.com/), лицензия MIT, папка `vendor/`
- [normalize.css 8.0.1](https://github.com/necolas/normalize.css), лицензия MIT, `css/normalize.css`
- Шрифт Kazimir Text Light, `fonts/`

## Просмотр и ИИ

Чтобы открыть сайт локально, скачайте репозиторий и откройте `index.html` в браузере. Сборка и установка не нужны.

[Отчёт об ИИ](AI-REPORT.md)
