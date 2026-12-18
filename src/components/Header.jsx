
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';
import ProfileModal from './ProfileModal';

const navClass = ({ isActive }) =>
    isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link';

export default function Header() {
    const { favorites } = useFavorites();
    const { theme, toggleTheme } = useTheme();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const isDark = theme === 'dark';

    return (
        <>
            <header className="site-header">
                <div className="site-header__inner">
                    <Link className="site-header__logo" to="/">
                        Лён <span>&amp;</span> Дуб
                    </Link>

                    <nav className="site-nav" aria-label="Основная навигация">
                        <ul className="site-nav__list">
                            <li className="site-nav__item">
                                <NavLink className={navClass} to="/" end>
                                    Главная
                                </NavLink>
                            </li>

                            <li className="site-nav__item">
                                <NavLink className={navClass} to="/catalog">
                                    Каталог
                                </NavLink>
                            </li>

                            <li className="site-nav__item">
                                <Link
                                    className="site-nav__link"
                                    to="/"
                                    state={{ scrollTo: 'advantages' }}
                                >
                                    Преимущества
                                </Link>
                            </li>

                            <li className="site-nav__item">
                                <NavLink className={navClass} to="/contacts">
                                    Контакты
                                </NavLink>
                            </li>
                        </ul>
                    </nav>

                    <div className="site-header__actions">
                        <button
                            className="button button--secondary button--small profile-trigger"
                            type="button"
                            onClick={() => setIsProfileOpen(true)}
                        >
                            ♙ Профиль
                        </button>

                        <Link
                            className="button button--secondary button--small favorites-link"
                            to="/catalog?favorites=1"
                        >
                            ♥ Избранное{' '}
                            <span className="favorites-count">
                                {favorites.length}
                            </span>
                        </Link>

                        <button
                            className="button button--secondary button--small"
                            type="button"
                            onClick={toggleTheme}
                            aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
                        >
                            {isDark ? '☀️ Светлая' : '🌙 Тёмная'}
                        </button>
                    </div>
                </div>
            </header>

            {isProfileOpen && (
                <ProfileModal
                    onClose={() => setIsProfileOpen(false)}
                />
            )}
        </>
    );
}
