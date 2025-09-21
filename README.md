# Chrome Extension Template

Минимальный каркас для создания Chrome расширений с React, TypeScript и Vite.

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

## 📁 Структура

```
├── src/
│   ├── popup/          # Popup окно расширения
│   ├── options/        # Страница настроек
│   ├── background/     # Background script
│   ├── content/        # Content script
│   └── types/          # TypeScript типы
├── public/
│   └── manifest.json   # Манифест расширения
├── index.html          # HTML для popup
└── options.html        # HTML для настроек
```

## 🎯 Что включено

- ✅ Базовая структура проекта
- ✅ React компоненты для popup и options
- ✅ Background и content scripts
- ✅ TypeScript настройки
- ✅ Material-UI для интерфейса
- ✅ Vite для сборки
- ✅ Автоматическая пересборка в dev режиме

## 📚 Документация

- [Chrome Extensions API](https://developer.chrome.com/docs/extensions/)
- [Manifest V3](https://developer.chrome.com/docs/extensions/mv3/)
- [React](https://reactjs.org/)
- [Material-UI](https://mui.com/)
