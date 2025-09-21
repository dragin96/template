import React from 'react';
import { Container, Typography, Card, CardContent, Box } from '@mui/material';

const App: React.FC = () => {
  return (
    <Container maxWidth="md" sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Настройки расширения
      </Typography>
      
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Chrome Extension Template
          </Typography>
          
          <Typography variant="body1" color="text.secondary">
            Здесь будут настройки вашего расширения
          </Typography>
          
          <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
            <Typography variant="body2">
              Добавьте свои настройки и функциональность
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default App;
