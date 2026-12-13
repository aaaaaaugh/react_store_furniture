import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// При смене страницы прокручиваем вверх, а для ссылок вида «Преимущества»
// (state.scrollTo) — к нужному блоку на странице.
export default function ScrollManager() {
    const location = useLocation();

    useEffect(() => {
        const targetId = location.state?.scrollTo;
        if (targetId) {
            requestAnimationFrame(() => {
                document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
            });
        } else {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
    }, [location.pathname, location.key, location.state]);

    return null;
}
