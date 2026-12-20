# Storybook

Сначала соберите библиотеку в корне через `npm ci && npm run build`. Из каталога catalog выполните `npm install` при первом создании lockfile, затем используйте `npm ci`. Для разработки запустите `npm run dev`, для статической сборки — `npm run build`. Откройте истории Default и Alternative, проверьте Controls, Interactions и Accessibility. Цвет задаёт меню Theme.

Каталог использует собранный dist, не требует приложений и не входит в архив библиотеки. Проверка синтаксиса CSF в корневом npm test не заменяет сборку Storybook и запуск play в браузере.
