import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ABOUT_IMAGE, HERO_IMAGE} from './config.ts';
import './index.css';

function preloadAndDecodeImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;
    img.decoding = 'sync';
    img.setAttribute('fetchpriority', 'high');

    const finish = () => {
      if (settled) return;
      settled = true;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(resolve);
      } else {
        resolve();
      }
    };

    img.onload = finish;
    img.onerror = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    img.src = src;

    if (img.complete) {
      finish();
    }
  });
}

const criticalImages = [HERO_IMAGE, ABOUT_IMAGE].filter(Boolean);

const preloadGate = Promise.all(criticalImages.map(preloadAndDecodeImage));
const safetyTimeout = new Promise<void>((resolve) => {
  window.setTimeout(resolve, 6000);
});

Promise.race([preloadGate, safetyTimeout]).finally(() => {
  createRoot(document.getElementById('root')!).render(<App />);
});
