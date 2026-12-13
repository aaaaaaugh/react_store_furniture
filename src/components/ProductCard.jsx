import { useFavorites } from '../context/FavoritesContext';
import { useOrder } from '../context/OrderContext';
import { formatPrice } from '../utils';

export default function ProductCard({ product }) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const { openOrder } = useOrder();
    const favorite = isFavorite(product.id);

    return (
        <article className="product-card">
            <div className="product-card__media">
                <img
                    className="product-card__image"
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                />
                <span className="product-card__badge">{product.badge}</span>
                <button
                    className="product-card__favorite"
                    type="button"
                    aria-pressed={favorite}
                    aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                    onClick={() => toggleFavorite(product.id)}
                >
                    {favorite ? '♥' : '♡'}
                </button>
            </div>

            <div className="product-card__body">
                <p className="product-card__category">{product.label}</p>
                <h3 className="product-card__title">{product.name}</h3>
                <p className="product-card__description">{product.description}</p>
                <div className="product-card__footer">
                    <p className="product-card__price">{formatPrice(product.price)}</p>
                    <button
                        className="button button--primary button--small"
                        type="button"
                        onClick={() => openOrder(product.name)}
                    >
                        Заказать
                    </button>
                </div>
            </div>
        </article>
    );
}
