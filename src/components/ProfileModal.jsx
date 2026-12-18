
import { useEffect, useState } from 'react';

const user = {
    firstName: 'Александр',
    lastName: 'Иванов',
    email: 'alex.ivanov@example.com',
    phone: '+7 (999) 123-45-67',
    birthDate: '15.08.1998',
    city: 'Москва',
    registrationDate: '12 мая 2025',
    bonusBalance: 2450,
};

const orders = [
    {
        id: 'LD-10482',
        date: '15 декабря 2026',
        product: 'Диван «Облако»',
        price: '89 900 ₽',
        status: 'Доставлен',
        statusClass: 'delivered',
    },
    {
        id: 'LD-10371',
        date: '02 декабря 2026',
        product: 'Журнальный стол «Дуб»',
        price: '24 500 ₽',
        status: 'В пути',
        statusClass: 'shipping',
    },
    {
        id: 'LD-10215',
        date: '18 ноября 2026',
        product: 'Кресло «Лес»',
        price: '42 900 ₽',
        status: 'Доставлен',
        statusClass: 'delivered',
    },
];

export default function ProfileModal({ onClose }) {
    const [activePage, setActivePage] = useState('profile');

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    return (
        <div
            className="profile-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <section
                className="profile-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="profile-title"
            >
                <div className="profile-modal__header">
                    <div>
                        <p className="profile-modal__eyebrow">
                            ЛЁН &amp; ДУБ
                        </p>
                        <h2 id="profile-title">
                            {activePage === 'profile'
                                ? 'Личный кабинет'
                                : 'История заказов'}
                        </h2>
                    </div>

                    <button
                        className="profile-modal__close"
                        type="button"
                        onClick={onClose}
                        aria-label="Закрыть профиль"
                    >
                        ×
                    </button>
                </div>

                <div className="profile-modal__content">

                    {activePage === 'profile' && (
                        <>
                            <div className="profile-user">
                                <div className="profile-user__avatar">
                                    {user.firstName[0]}{user.lastName[0]}
                                </div>

                                <div className="profile-user__info">
                                    <h3>
                                        {user.firstName} {user.lastName}
                                    </h3>
                                    <p>{user.email}</p>
                                    <span>Постоянный клиент</span>
                                </div>
                            </div>

                            <div className="profile-stats">
                                <div className="profile-stat">
                                    <span>Бонусный баланс</span>
                                    <strong>
                                        {user.bonusBalance.toLocaleString('ru-RU')} ₽
                                    </strong>
                                </div>

                                <div className="profile-stat">
                                    <span>Всего заказов</span>
                                    <strong>{orders.length}</strong>
                                </div>
                            </div>

                            <div className="profile-section">
                                <h3>Личные данные</h3>

                                <div className="profile-details">
                                    <div>
                                        <span>Имя и фамилия</span>
                                        <strong>
                                            {user.firstName} {user.lastName}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Электронная почта</span>
                                        <strong>{user.email}</strong>
                                    </div>

                                    <div>
                                        <span>Телефон</span>
                                        <strong>{user.phone}</strong>
                                    </div>

                                    <div>
                                        <span>Дата рождения</span>
                                        <strong>{user.birthDate}</strong>
                                    </div>

                                    <div>
                                        <span>Город</span>
                                        <strong>{user.city}</strong>
                                    </div>

                                    <div>
                                        <span>Дата регистрации</span>
                                        <strong>{user.registrationDate}</strong>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="profile-history-button"
                                onClick={() => setActivePage('orders')}
                            >
                                <span>
                                    <strong>История заказов</strong>
                                    <small>
                                        Все ваши покупки и их статусы
                                    </small>
                                </span>

                                <span className="profile-history-button__right">
                                    {orders.length} заказов →
                                </span>
                            </button>

                            <div className="profile-modal__footer">
                                <span>
                                    Спасибо, что выбираете «Лён &amp; Дуб» ❤️
                                </span>

                                <button
                                    type="button"
                                    className="button button--primary"
                                    onClick={onClose}
                                >
                                    Закрыть кабинет
                                </button>
                            </div>
                        </>
                    )}

                    {activePage === 'orders' && (
                        <>
                            <button
                                type="button"
                                className="profile-back-button"
                                onClick={() => setActivePage('profile')}
                            >
                                ← Назад в профиль
                            </button>

                            <p className="profile-orders-description">
                                Здесь собраны все ваши покупки в магазине
                                «Лён &amp; Дуб».
                            </p>

                            <div className="profile-orders">
                                {orders.map((order) => (
                                    <div
                                        className="profile-order"
                                        key={order.id}
                                    >
                                        <div className="profile-order__top">
                                            <strong>
                                                Заказ #{order.id}
                                            </strong>

                                            <span
                                                className={`profile-order__status profile-order__status--${order.statusClass}`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>

                                        <p>{order.product}</p>

                                        <div className="profile-order__bottom">
                                            <span>{order.date}</span>
                                            <strong>{order.price}</strong>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="profile-modal__footer">
                                <span>
                                    Всего заказов: {orders.length}
                                </span>

                                <button
                                    type="button"
                                    className="button button--primary"
                                    onClick={() => setActivePage('profile')}
                                >
                                    Вернуться в профиль
                                </button>
                            </div>
                        </>
                    )}

                </div>
            </section>
        </div>
    );
}
