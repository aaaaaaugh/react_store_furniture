import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { useFavorites } from '../context/FavoritesContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { pluralizeProducts } from '../utils';

const CATEGORIES = [
    { value: 'all', label: 'Все товары' },
    { value: 'popular', label: 'Популярные' },
    { value: 'new', label: 'Новинки' },
];

const EMPTY_FILTERS = { categories: ['all'], priceFrom: '', priceTo: '', onlyFavorites: false };

export default function Catalog() {
    usePageTitle('Каталог мебели — Лён & Дуб');

    const { favorites } = useFavorites();
    const [searchParams] = useSearchParams();
    // Ссылка «Избранное» в шапке открывает каталог с включённым фильтром.
    const favoritesFromUrl = searchParams.get('favorites') === '1';

    // draft — то, что выбрано в форме; applied — то, что применено кнопкой «Применить».
    const [draft, setDraft] = useState({ ...EMPTY_FILTERS, onlyFavorites: favoritesFromUrl });
    const [applied, setApplied] = useState({ ...EMPTY_FILTERS, onlyFavorites: favoritesFromUrl });

    useEffect(() => {
        const next = { ...EMPTY_FILTERS, onlyFavorites: favoritesFromUrl };
        setDraft(next);
        setApplied(next);
    }, [favoritesFromUrl]);

    const visibleProducts = useMemo(() => {
        const selected = applied.categories.filter((category) => category !== 'all');
        const from = parseFloat(applied.priceFrom);
        const to = parseFloat(applied.priceTo);

        return PRODUCTS.filter((product) => {
            const matchCategory =
                selected.length === 0 ||
                product.categories.some((category) => selected.includes(category));
            const matchFrom = Number.isNaN(from) || product.price >= from;
            const matchTo = Number.isNaN(to) || product.price <= to;
            const matchFavorite = !applied.onlyFavorites || favorites.includes(product.id);
            return matchCategory && matchFrom && matchTo && matchFavorite;
        });
    }, [applied, favorites]);

    // «Все товары» взаимоисключает остальные категории.
    const toggleCategory = (value) => {
        setDraft((prev) => {
            let categories;
            if (value === 'all') {
                categories = ['all'];
            } else if (prev.categories.includes(value)) {
                categories = prev.categories.filter((category) => category !== value);
            } else {
                categories = [...prev.categories.filter((category) => category !== 'all'), value];
            }
            if (categories.length === 0) {
                categories = ['all'];
            }
            return { ...prev, categories };
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setApplied(draft);
    };

    const handleReset = () => {
        setDraft(EMPTY_FILTERS);
        setApplied(EMPTY_FILTERS);
    };

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <nav className="breadcrumbs" aria-label="Хлебные крошки">
                        <Link className="breadcrumbs__link" to="/">
                            Главная
                        </Link>
                        <span className="breadcrumbs__current">Каталог</span>
                    </nav>
                    <h1>Каталог мебели</h1>
                    <p className="page-header__lead">
                        Диваны, кресла, столы, кровати и системы хранения из натуральных материалов.
                        Подберите модель по категории и цене или сохраните понравившиеся в
                        избранное.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container catalog-layout">
                    <aside className="catalog-filters" aria-label="Фильтры каталога">
                        <h2>Фильтры</h2>
                        <form className="filters-form" onSubmit={handleSubmit} onReset={handleReset}>
                            <fieldset className="filters-form__fieldset">
                                <legend className="filters-form__legend">Категория</legend>
                                {CATEGORIES.map((category) => (
                                    <label className="filters-form__label" key={category.value}>
                                        <input
                                            type="checkbox"
                                            name="category"
                                            value={category.value}
                                            checked={draft.categories.includes(category.value)}
                                            onChange={() => toggleCategory(category.value)}
                                        />
                                        {category.label}
                                    </label>
                                ))}
                            </fieldset>

                            <fieldset className="filters-form__fieldset">
                                <legend className="filters-form__legend">Цена, ₽</legend>
                                <div className="filters-form__row">
                                    <div>
                                        <label className="filters-form__label" htmlFor="price-from">
                                            От
                                        </label>
                                        <input
                                            className="filters-form__input"
                                            id="price-from"
                                            name="price-from"
                                            type="number"
                                            min="0"
                                            step="100"
                                            placeholder="0"
                                            value={draft.priceFrom}
                                            onChange={(event) =>
                                                setDraft({ ...draft, priceFrom: event.target.value })
                                            }
                                        />
                                    </div>
                                    <div>
                                        <label className="filters-form__label" htmlFor="price-to">
                                            До
                                        </label>
                                        <input
                                            className="filters-form__input"
                                            id="price-to"
                                            name="price-to"
                                            type="number"
                                            min="0"
                                            step="100"
                                            placeholder="70000"
                                            value={draft.priceTo}
                                            onChange={(event) =>
                                                setDraft({ ...draft, priceTo: event.target.value })
                                            }
                                        />
                                    </div>
                                </div>
                            </fieldset>

                            <fieldset className="filters-form__fieldset">
                                <legend className="filters-form__legend">Избранное</legend>
                                <label className="filters-form__label">
                                    <input
                                        type="checkbox"
                                        name="favorites"
                                        checked={draft.onlyFavorites}
                                        onChange={(event) =>
                                            setDraft({ ...draft, onlyFavorites: event.target.checked })
                                        }
                                    />
                                    Только избранное
                                </label>
                            </fieldset>

                            <div className="filters-form__actions">
                                <button className="button button--primary" type="submit">
                                    Применить
                                </button>
                                <button className="button button--secondary" type="reset">
                                    Сбросить
                                </button>
                            </div>
                        </form>
                    </aside>

                    <section className="catalog-products" aria-label="Список товаров">
                        <div className="catalog-products__top">
                            <h2>Все модели</h2>
                            <p className="catalog-products__count" aria-live="polite">
                                Найдено: {visibleProducts.length}{' '}
                                {pluralizeProducts(visibleProducts.length)}
                            </p>
                        </div>

                        {visibleProducts.length === 0 ? (
                            <p className="catalog-products__empty">
                                По выбранным фильтрам ничего не найдено. Попробуйте изменить
                                параметры или сбросить фильтры.
                            </p>
                        ) : (
                            <div className="products-grid">
                                {visibleProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </section>
        </>
    );
}
