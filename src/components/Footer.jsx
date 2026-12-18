import { Link } from 'react-router-dom';
import { SITE } from '../data/site';
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, TelegramIcon, VkIcon, YoutubeIcon } from './Icons';

const SOCIAL_ICONS = {
    vk: VkIcon,
    telegram: TelegramIcon,
    youtube: YoutubeIcon,
};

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

                        <h2 className="site-footer__title site-footer__title--spaced">
                            Мы в соцсетях
                        </h2>
                        <ul className="site-footer__socials">
                            {SITE.socials.map((social) => {
                                const Icon = SOCIAL_ICONS[social.id];
                                return (
                                    <li key={social.id}>
                                        <a
                                            className="social-link"
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.name}
                                            title={social.name}
                                        >
                                            <Icon />
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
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
                            <li className="site-footer__contact">
                                <PhoneIcon />
                                <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
                            </li>
                            <li className="site-footer__contact">
                                <MailIcon />
                                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                            </li>
                            <li className="site-footer__contact">
                                <MapPinIcon />
                                <span>{SITE.address}</span>
                            </li>
                            <li className="site-footer__contact">
                                <ClockIcon />
                                <span>{SITE.hours}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <p className="site-footer__copy">&copy; 2026 Лён &amp; Дуб. Все права защищены.</p>
            </div>
        </footer>
    );
}
