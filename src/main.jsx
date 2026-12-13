import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { FavoritesProvider } from './context/FavoritesContext';
import { OrderProvider } from './context/OrderContext';
import { ThemeProvider } from './context/ThemeContext';
import './styles.css';

// HashRouter (адреса вида /#/catalog) — GitHub Pages не требует дополнительной настройки.
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <ThemeProvider>
                <FavoritesProvider>
                    <OrderProvider>
                        <App />
                    </OrderProvider>
                </FavoritesProvider>
            </ThemeProvider>
        </HashRouter>
    </StrictMode>
);
