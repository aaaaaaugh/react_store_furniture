import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
    usePageTitle('Страница не найдена — Лён & Дуб');

    return (
        <section className="section">
            <div className="container">
                <p className="eyebrow">Ошибка 404</p>
                <h1>Страница не найдена</h1>
                <p className="section__lead">
                    Возможно, ссылка устарела или в адресе допущена опечатка. Вернитесь на главную
                    или откройте каталог.
                </p>
                <Link className="button button--primary" to="/">
                    На главную
                </Link>
            </div>
        </section>
    );
}
