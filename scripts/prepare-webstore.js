import fs from 'fs';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function prepareWebStore() {
  console.log('🚀 Подготовка к публикации в Chrome Web Store...\n');
  
  console.log('�� Сборка проекта...');
  await execAsync('npm run build');
  console.log('✅ Сборка завершена\n');
  
  console.log('🔍 Проверка файлов...');
  const requiredFiles = [
    'dist/manifest.json',
    'dist/index.html',
    'dist/options.html',
    'dist/assets'
  ];
  
  for (const file of requiredFiles) {
    if (!fs.existsSync(file)) {
      throw new Error(`Отсутствует обязательный файл: ${file}`);
    }
  }
  console.log('✅ Все файлы на месте\n');

  console.log('📦 Создание ZIP архива...');
  await execAsync('cd dist && zip -r ../chrome-extension-webstore.zip . && cd ..');
  console.log('✅ ZIP архив создан: chrome-extension-webstore.zip\n');
  
  console.log('🎉 Подготовка завершена!');
  console.log('\n📋 Следующие шаги:');
  console.log('1. Загрузите chrome-extension-webstore.zip в Chrome Web Store Developer Console');
  console.log('2. Заполните описание и скриншоты');
  console.log('3. Опубликуйте расширение');
  console.log('\n🔗 Chrome Web Store Developer Console:');
  console.log('https://chrome.google.com/webstore/devconsole/');
}

prepareWebStore().catch(error => {
  console.error('❌ Ошибка:', error.message);
  process.exit(1);
});
