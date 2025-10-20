import React, { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { faker } from '@faker-js/faker';

const App: React.FC = () => {
  const [snipetCount, setSnipetCount] = useState<number | null>(null)

  const handleGenerateUser = async () => {
    try {
      const username = faker.internet.username();
      const email = faker.internet.email();
      const password = faker.internet.password({ length: 12 });
          const userData = {
      username: username,
      email: email,
      password: password
    };

     const response = await fetch("https://runit.hexlet.ru/api/users", {
      headers: {
        "accept": "application/json, text/plain, */*",
        "content-type": "application/json"
      },
      body: JSON.stringify(userData),
      method: "POST",
      mode: "cors",
      credentials: "omit"
    });

    const result = await response.json();
        if (response.ok) {
      const token = result.token;

      const cookieDetails = {
        url: 'https://runit.hexlet.ru',
        name: 'access_token',
        value: token,
        domain: 'runit.hexlet.ru',
        path: '/',
        secure: true,
        httpOnly: false,
        sameSite: 'lax' as chrome.cookies.SameSiteStatus
      };

       await chrome.cookies.set(cookieDetails);
        // Обновляем текущую вкладку
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab.id) {
        await chrome.tabs.reload(tab.id);
      }
    }
  } catch (error) {
    console.error('Ошибка:', error);
  }}

  const handleCountSnipet = async(): Promise<void> => {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    if(tab.id) {
      const result = await chrome.scripting.executeScript({
        target: {tabId: tab.id},
        func: () => {
          return document.querySelectorAll('.snippet-card').length
        }
      })
      const count = result[0]?.result ?? 0;
      setSnipetCount(count);
    }
  }

  return (
    <Box sx={{ p: 2, minWidth: 300 }}>
      <Typography variant="h6" gutterBottom>
        Chrome Extension Template
      </Typography>
      
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Минимальный каркас для создания расширений
      </Typography>


      <Button onClick={handleGenerateUser} fullWidth sx={{ mb: 2 }}>
        Сгенерировать пользователя
      </Button>

      <Button 
        variant="outlined" 
        fullWidth 
        onClick={handleCountSnipet}
      >
        Посчитать кол-во снипетов 
      </Button>
      {snipetCount ? `КОличество снипетиов на странице ${snipetCount}`:'' }
    </Box>
  );
};

export default App;
