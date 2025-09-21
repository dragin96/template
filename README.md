# Chrome Extension Template

Минимальный каркас для создания Chrome расширений с React, TypeScript и Vite + автоматическая сборка и публикация.

## 🚀 Быстрый старт

1. **Установите зависимости:**
   ```bash
   npm install
   ```

2. **Режим разработки:**
   ```bash
   npm run dev
   ```

3. **Сборка:**
   ```bash
   npm run build
   ```

4. **Загрузите в Chrome:**
   - Откройте `chrome://extensions/`
   - Включите "Режим разработчика"
   - Нажмите "Загрузить распакованное расширение"
   - Выберите папку `dist/`

## 📦 Сборка и публикация

### Локальная сборка
```bash
npm run package          # Сборка + создание ZIP
npm run zip             # Только создание ZIP из dist/
npm run prepare-release # Полная подготовка релиза
```

### Управление версиями
```bash
npm run version:patch   # 1.0.0 → 1.0.1
npm run version:minor   # 1.0.0 → 1.1.0  
npm run version:major   # 1.0.0 → 2.0.0
```

### Автоматический релиз
```bash
# 1. Создайте версию
npm run version:patch

# 2. Запушьте тег
git push origin v1.0.1

# 3. GitHub Actions автоматически:
#    - Соберет проект
#    - Создаст GitHub Release
#    - Приложит ZIP архив
```

### Подготовка для Chrome Web Store
```bash
node scripts/prepare-webstore.js
```

## 📁 Структура

```
├── .github/workflows/   # GitHub Actions
├── scripts/            # Скрипты сборки и релиза
├── src/
│   ├── popup/          # Popup окно расширения
│   ├── options/        # Страница настроек
│   ├── background/     # Background script
│   ├── content/        # Content script
│   └── types/          # TypeScript типы
├── public/
│   └── manifest.json   # Манифест расширения
├── index.html          # HTML для popup
├── options.html        # HTML для настроек
└── RELEASE.md         # Руководство по релизу
```

## 🎯 Что включено

- ✅ Базовая структура проекта
- ✅ React компоненты для popup и options
- ✅ Background и content scripts
- ✅ TypeScript настройки
- ✅ Material-UI для интерфейса
- ✅ Vite для сборки
- ✅ GitHub Actions для CI/CD
- ✅ Автоматическое создание релизов
- ✅ Скрипты для публикации
- ✅ Управление версиями

## 🔄 CI/CD

### GitHub Actions workflows:
- **build.yml** - Сборка на каждый push/PR
- **release.yml** - Автоматический релиз по тегам

### Артефакты:
- Собранные файлы в `dist/`
- ZIP архивы для каждой сборки
- Автоматические GitHub Releases

## 🌐 Публикация

1. **GitHub Releases** - автоматически по тегам
2. **Chrome Web Store** - ручная загрузка ZIP архива
3. **Артефакты** - доступны в GitHub Actions

Подробнее в [RELEASE.md](RELEASE.md)

## 🔧 Что делать дальше

1. Настройте `src/popup/App.tsx` для своего popup
2. Настройте `src/options/App.tsx` для страницы настроек
3. Добавьте логику в `src/background/background.ts`
4. Добавьте функциональность в `src/content/content.ts`
5. Обновите разрешения в `public/manifest.json`
6. Настройте автоматическую публикацию (опционально)

## 📚 Документация

- [Chrome Extensions API](https://developer.chrome.com/docs/extensions/)
- [Manifest V3](https://developer.chrome.com/docs/extensions/mv3/)
- [React](https://reactjs.org/)
- [Material-UI](https://mui.com/)
- [Руководство по релизу](RELEASE.md)
