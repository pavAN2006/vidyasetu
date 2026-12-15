import {createRoot} from 'react-dom/client';
import App, { INITIAL_LESSONS } from './App.tsx';
import { VidyaSetuProvider } from './store/VidyaSetuContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <VidyaSetuProvider initialLessons={INITIAL_LESSONS}>
    <App />
  </VidyaSetuProvider>,
);
