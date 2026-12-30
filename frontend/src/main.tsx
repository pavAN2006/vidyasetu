import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { VidyaSetuProvider } from './store/VidyaSetuContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <VidyaSetuProvider>
    <App />
  </VidyaSetuProvider>
);
