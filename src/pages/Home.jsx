import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { FEATURES } from '../data/features';
import { PRODUCTS } from '../data/products';
import { SITE } from '../data/site';
import { useOrder } from '../context/OrderContext';
import { usePageTitle } from '../hooks/usePageTitle';
import heroImage from '../assets/images/hero.jpg';

// На главной показываем три самых популярных товара.
const POPULAR_IDS = [1, 2, 4];

export default function Home() {
    usePageTitle('Лён & Дуб — мебель для спокойного дома в Москве');
    const { openOrder } = useOrder();
    const popular = PRODUCTS.filter((product) => POPULAR_IDS.includes(product.id));

    return (
        <>
            <section className="hero">
                <div className="container hero__inner">
                    <div className="hero__content">
                        <p className="eyebrow">Мебель для дома · Москва</p>
                        <h1>Мебель, в которой хочется оставаться дома</h1>
                        <p className="hero__text">
                            Мы создаём и подбираем мебель из натурального дерева и качественных
                            тканей: спокойную, удобную и долговечную. Приезжайте в наш шоурум в
                            центре Москвы или выберите модель онлайн.
                        </p>
                        <div className="hero__actions">
                            <Link className="button button--primary" to="/catalog">
                                Смотреть каталог
                            </Link>
                            <Link className="button button--secondary" to="/contacts">
                                Как нас найти
                            </Link>
                        </div>
                        <ul className="hero__facts">
                            <li>
                                <strong>12 лет</strong>
                                <span>на рынке мебели</span>
                            </li>
                            <li>
                                <strong>5 лет</strong>
                                <span>гарантии на изделия</span>
                            </li>
                            <li>
                                <strong>3–7 дней</strong>
                                <span>доставка по Москве</span>
                            </li>
                        </ul>
                    </div>
                    <img
                        className="hero__image"
                        src={heroImage}
                        alt="Светлая гостиная с диваном, оливковым деревом и большим окном"
                    />
                </div>
            </section>

            <section className="section" id="advantages">
                <div className="container">
                    <p className="eyebrow">Почему выбирают нас</p>
                    <h2>Преимущества «Лён &amp; Дуб»</h2>
                    <p className="section__lead">
                        Мы делаем и подбираем мебель так, чтобы она служила десятилетиями и
                        оставалась красивой без лишних украшений. В основе каждого изделия —
                        натуральные материалы, аккуратная работа мастеров и понятные формы, которые
                        легко вписываются в любой интерьер: от скандинавской классики до
                        современного минимализма.
                    </p>
                    <p className="section__lead">
                        Покупка мебели — это не только выбор модели, но и забота о том, как она
                        приедет, как будет собрана и что делать, если что-то пойдёт не так. Поэтому
                        мы сопровождаем клиента на каждом этапе: консультируем в шоуруме, помогаем с
                        замерами, доставляем, собираем и остаёмся на связи после покупки.
                    </p>
                    <div className="features">
                        {FEATURES.map((feature) => (
                            <article className="feature" key={feature.number}>
                                <span className="feature__number">{feature.number}</span>
                                <h3 className="feature__title">{feature.title}</h3>
                                <p className="feature__text">{feature.text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section--surface" id="popular">
                <div className="container">
                    <div className="section__head">
                        <div>
                            <p className="eyebrow">Выбор покупателей</p>
                            <h2>Популярные товары</h2>
                        </div>
                        <Link className="button button--secondary" to="/catalog">
                            Весь каталог
                        </Link>
                    </div>
                    <div className="products-grid">
                        {popular.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="cta">
                        <div className="cta__content">
                            <h2>Приглашаем в наш шоурум</h2>
                            <p>
                                Посмотрите образцы тканей и дерева, почувствуйте посадку на диванах
                                и креслах и получите бесплатную консультацию дизайнера. Мы находимся
                                по адресу {SITE.address}. {SITE.hours}.
                            </p>
                        </div>
                        <div className="cta__actions">
                            <button
                                className="button button--primary"
                                type="button"
                                onClick={() => openOrder('Консультация дизайнера')}
                            >
                                Оставить заявку
                            </button>
                            <Link className="button button--secondary" to="/contacts">
                                Контакты
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
