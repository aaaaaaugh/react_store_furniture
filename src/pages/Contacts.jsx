import { Link } from 'react-router-dom';
import AddressMap from '../components/AddressMap';
import { SITE } from '../data/site';
import { useOrder } from '../context/OrderContext';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Contacts() {
    usePageTitle('Контакты — Лён & Дуб');
    const { openOrder } = useOrder();

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <nav className="breadcrumbs" aria-label="Хлебные крошки">
                        <Link className="breadcrumbs__link" to="/">
                            Главная
                        </Link>
                        <span className="breadcrumbs__current">Контакты</span>
                    </nav>
                    <h1>Контакты</h1>
                    <p className="page-header__lead">
                        Позвоните, напишите или приезжайте в шоурум: мы поможем выбрать мебель,
                        рассчитаем стоимость доставки и ответим на любые вопросы.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="contact-cards">
                        <article className="contact-card">
                            <p className="contact-card__label">Телефон</p>
                            <p className="contact-card__value">
                                <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
                            </p>
                            <p className="contact-card__note">
                                Звонки принимаем ежедневно с 10:00 до 21:00.
                            </p>
                        </article>
                        <article className="contact-card">
                            <p className="contact-card__label">E-mail</p>
                            <p className="contact-card__value">
                                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                            </p>
                            <p className="contact-card__note">
                                Отвечаем на письма в течение одного рабочего дня.
                            </p>
                        </article>
                        <article className="contact-card">
                            <p className="contact-card__label">Шоурум</p>
                            <p className="contact-card__value">{SITE.address}</p>
                            <p className="contact-card__note">
                                Пять минут пешком от станции метро «Новокузнецкая».
                            </p>
                        </article>
                        <article className="contact-card">
                            <p className="contact-card__label">Часы работы</p>
                            <p className="contact-card__value">Ежедневно, 10:00–21:00</p>
                            <p className="contact-card__note">
                                Без перерывов и выходных. Для консультации дизайнера лучше записаться
                                заранее.
                            </p>
                        </article>
                    </div>

                    <AddressMap />
                </div>
            </section>

            <section className="section" id="feedback">
                <div className="container">
                    <div className="cta">
                        <div className="cta__content">
                            <h2>Остались вопросы?</h2>
                            <p>
                                Оставьте заявку, и менеджер свяжется с вами в удобное время,
                                подберёт подходящие модели и подготовит расчёт стоимости с доставкой
                                и сборкой.
                            </p>
                        </div>
                        <div className="cta__actions">
                            <button
                                className="button button--primary"
                                type="button"
                                onClick={() => openOrder('Консультация менеджера')}
                            >
                                Оставить заявку
                            </button>
                            <Link className="button button--secondary" to="/catalog">
                                Перейти в каталог
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
