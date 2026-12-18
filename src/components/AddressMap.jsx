import { SITE } from '../data/site';

// Карта строится по адресу из src/data/site.js — при смене адреса карта обновится сама.
export default function AddressMap() {
    const query = encodeURIComponent(SITE.address);

    return (
        <div className="map-block">
            <div className="map-block__head">
                <h2 className="map-block__title">Как нас найти</h2>
                <p className="map-block__address">{SITE.address}</p>
            </div>

            <iframe
                className="map-block__frame"
                title={`Карта: ${SITE.address}`}
                src={`https://maps.google.com/maps?q=${query}&hl=ru&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
            />

            <p className="map-block__links">
                Открыть в:{' '}
                <a
                    href={`https://yandex.ru/maps/?text=${query}`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Яндекс Картах
                </a>
                {' · '}
                <a
                    href={`https://www.google.com/maps/search/?api=1&query=${query}`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Google Картах
                </a>
            </p>
        </div>
    );
}
