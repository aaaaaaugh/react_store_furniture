// Цена в рублях с пробелом-разделителем тысяч: 64 900 ₽
export function formatPrice(value) {
    return value.toLocaleString('ru-RU') + '\u00A0₽';
}

// Правильное склонение: 1 товар, 2 товара, 5 товаров.
export function pluralizeProducts(count) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) {
        return 'товар';
    }
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
        return 'товара';
    }
    return 'товаров';
}
