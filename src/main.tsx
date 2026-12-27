import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { account } from './personal/account';
import './fonts.css';
import './panda.css';

void account
  .open()
  .catch(() => false)
  .then((isLeaving) => {
    if (isLeaving) {
      return;
    }
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  });
