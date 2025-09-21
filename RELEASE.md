# Руководство по релизу

## 🚀 Автоматический релиз через GitHub

### 1. Подготовка версии
```bash
# Patch версия (1.0.0 → 1.0.1)
npm run version:patch

# Minor версия (1.0.0 → 1.1.0)  
npm run version:minor

# Major версия (1.0.0 → 2.0.0)
npm run version:major
```

### 2. Создание релиза
```bash
# Пушим тег для запуска автоматического релиза
git push origin v1.0.0
```

### 3. GitHub Actions автоматически:
- ✅ Соберет проект
- ✅ Создаст ZIP архив
- ✅ Опубликует GitHub Release
- ✅ Приложит архив к релизу

## 📦 Ручная сборка

### Локальная сборка
```bash
# Сборка проекта
npm run build

# Создание ZIP архива
npm run zip

# Полная подготовка релиза
npm run package
```

### Подготовка для Chrome Web Store
```bash
# Автоматическая подготовка
node scripts/prepare-webstore.js
```

## 🌐 Публикация в Chrome Web Store

### 1. Подготовка материалов
- ✅ ZIP архив с расширением
- ✅ Описание расширения
- ✅ Скриншоты (1280x800 или 640x400)
- ✅ Иконка приложения (128x128)
- ✅ Промо-изображения (опционально)

### 2. Публикация
1. Откройте [Chrome Web Store Developer Console](https://chrome.google.com/webstore/devconsole/)
2. Нажмите "Добавить новый элемент"
3. Загрузите ZIP архив
4. Заполните описание и добавьте скриншоты
5. Выберите категорию и добавьте теги
6. Опубликуйте расширение

### 3. Процесс модерации
- ⏳ Время модерации: 1-3 дня
- ✅ После одобрения расширение появится в Chrome Web Store
- 📧 Уведомления придут на email

## 🔧 Настройка автоматической публикации

Для автоматической публикации в Chrome Web Store настройте:

1. **Chrome Web Store API**:
   - Получите API ключи в Google Cloud Console
   - Добавьте секреты в GitHub Actions

2. **Обновите workflow**:
   ```yaml
   # Добавьте в .github/workflows/release.yml
   - name: Publish to Chrome Web Store
     uses: PlasmoHQ/bpp@v3
     with:
       keys: ${{ secrets.CHROME_WEB_STORE_KEYS }}
       artifact: chrome-extension-${{ github.ref_name }}.zip
   ```

## 📋 Чеклист релиза

### Перед релизом:
- [ ] Протестировано расширение
- [ ] Обновлена версия в package.json и manifest.json
- [ ] Обновлен CHANGELOG.md
- [ ] Проверены все файлы в сборке

### После релиза:
- [ ] Проверен GitHub Release
- [ ] Загружен архив в Chrome Web Store
- [ ] Заполнено описание и добавлены скриншоты
- [ ] Отправлено на модерацию

## 🔗 Полезные ссылки

- [Chrome Web Store Developer Console](https://chrome.google.com/webstore/devconsole/)
- [Chrome Extension Publishing Guide](https://developer.chrome.com/docs/webstore/publish/)
- [Chrome Web Store API](https://developers.google.com/chrome/web-store/docs/)
