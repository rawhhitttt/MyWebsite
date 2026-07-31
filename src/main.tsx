import React from 'react';
import ReactDOM from 'react-dom/client';
import { RootLayout } from './routes/__root';
import IndexPage from './routes/index';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RootLayout>
      <IndexPage />
    </RootLayout>
  </React.StrictMode>
);
