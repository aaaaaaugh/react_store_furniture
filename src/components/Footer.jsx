import { Link } from 'react-router-dom';
import { SITE } from '../data/site';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer__inner">
                <div className="site-footer__grid">
                    <div className="site-footer__col">
                        <Link className="site-footer__logo" to="/">
                            Лён &amp; Дуб
                        </Link>
                        <p className="site-footer__text">
                            Мебель для спокойного дома: натуральные материалы, продуманные формы и
                            аккуратная работа мастеров.
                        </p>
                    </div>

                    <div className="site-footer__col">
                        <h2 className="site-footer__title">Навигация</h2>
                        <ul className="site-footer__list">
                            <li>
                                <Link to="/">Главная</Link>
                            </li>
                            <li>
                                <Link to="/catalog">Каталог</Link>
                            </li>
                            <li>
                                <Link to="/" state={{ scrollTo: 'advantages' }}>
                                    Преимущества
                                </Link>
                            </li>
                            <li>
                                <Link to="/contacts">Контакты</Link>
                            </li>
                        </ul>
                    </div>

                    <div className="site-footer__col">
                        <h2 className="site-footer__title">Контакты</h2>
                        <ul className="site-footer__list">
                            <li>
                                <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
                            </li>
                            <li>
                                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                            </li>
                            <li>{SITE.address}</li>
                            <li>{SITE.hours}</li>
                        </ul>
                    </div>
                </div>

                <p className="site-footer__copy">&copy; 2026 Лён &amp; Дуб. Все права защищены.</p>
            </div>
        </footer>
    );
}
