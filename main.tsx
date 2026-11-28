import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import SellerApp from './SellerApp';
import { decodeConfig } from './seller';

function AppWrapper() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Ссылка продавца → панель настроек
  if (hash === '#seller') {
    return (
      <StrictMode>
        <SellerApp onExit={() => { window.location.hash = ''; }} />
      </StrictMode>
    );
  }

  // Ссылка покупателя с конфигом продавца
  if (hash.startsWith('#s=')) {
    const cfg = decodeConfig(hash.slice(3));
    return (
      <StrictMode>
        <App key={hash} sellerConfig={cfg} />
      </StrictMode>
    );
  }

  // Обычная витрина
  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
}

createRoot(document.getElementById('root')!).render(<AppWrapper />);
