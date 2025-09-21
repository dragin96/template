import React from 'react';
import { Box, Typography, Button } from '@mui/material';

const App: React.FC = () => {
  const handleOpenOptions = () => {
    chrome.runtime.openOptionsPage();
  };

  return (
    <Box sx={{ p: 2, minWidth: 300 }}>
      <Typography variant="h6" gutterBottom>
        Chrome Extension Template
      </Typography>
      
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Минимальный каркас для создания расширений
      </Typography>

      <Button 
        variant="outlined" 
        fullWidth 
        onClick={handleOpenOptions}
      >
        Открыть настройки
      </Button>
    </Box>
  );
};

export default App;
