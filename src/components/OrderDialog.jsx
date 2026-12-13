import { useEffect, useRef, useState } from 'react';

const TEXT_FIELDS = [
    { name: 'name', label: 'Имя', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
    { name: 'phone', label: 'Телефон', type: 'tel', autoComplete: 'tel' },
    { name: 'date', label: 'Удобная дата для связи', type: 'date' },
];

export default function OrderDialog({ open, product, onClose, onSubmitted }) {
    const dialogRef = useRef(null);
    const formRef = useRef(null);
    // Имена полей, в которых есть ошибка (подсвечиваются через aria-invalid).
    const [invalidFields, setInvalidFields] = useState([]);

    // Открываем и закрываем нативный <dialog> в зависимости от состояния.
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) {
            return;
        }
        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
        if (!open) {
            formRef.current?.reset();
            setInvalidFields([]);
        }
    }, [open]);

    const handleSubmit = (event) => {
        event.preventDefault();
        const form = event.currentTarget;

        const invalid = Array.from(form.elements)
            .filter((element) => element.willValidate && !element.checkValidity())
            .map((element) => element.name);

        setInvalidFields(invalid);

        if (invalid.length > 0) {
            form.reportValidity();
            return;
        }

        onSubmitted();
    };

    // Как только пользователь начинает исправлять поле — снимаем подсветку.
    const handleInput = (event) => {
        const { name } = event.target;
        setInvalidFields((prev) => prev.filter((item) => item !== name));
    };

    const ariaInvalid = (name) => (invalidFields.includes(name) ? 'true' : undefined);

    return (
        <dialog
            className="order-dialog"
            ref={dialogRef}
            aria-labelledby="order-dialog-title"
            onClose={onClose}
            onClick={(event) => {
                // Клик по затемнённому фону закрывает окно.
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <h2 className="order-dialog__title" id="order-dialog-title">
                Оставить заявку
            </h2>
            {product && (
                <p className="order-dialog__product">
                    Вы выбрали: <strong>{product}</strong>
                </p>
            )}

            <form
                className="order-form"
                ref={formRef}
                onSubmit={handleSubmit}
                onInput={handleInput}
                noValidate
            >
                <input type="hidden" name="product" value={product ?? ''} readOnly />

                {TEXT_FIELDS.map((field) => (
                    <div className="order-form__field" key={field.name}>
                        <label className="order-form__label" htmlFor={`order-${field.name}`}>
                            {field.label}
                        </label>
                        <input
                            className="order-form__input"
                            id={`order-${field.name}`}
                            name={field.name}
                            type={field.type}
                            autoComplete={field.autoComplete}
                            aria-invalid={ariaInvalid(field.name)}
                            required
                        />
                    </div>
                ))}

                <div className="order-form__field">
                    <label className="order-form__label" htmlFor="order-theme">
                        Тема обращения
                    </label>
                    <select
                        className="order-form__input"
                        id="order-theme"
                        name="theme"
                        defaultValue="order"
                    >
                        <option value="order">Оформление заказа</option>
                        <option value="question">Вопрос по товару</option>
                        <option value="consultation">Консультация дизайнера</option>
                    </select>
                </div>

                <div className="order-form__field">
                    <label className="order-form__label" htmlFor="order-comment">
                        Комментарий
                    </label>
                    <textarea
                        className="order-form__input"
                        id="order-comment"
                        name="comment"
                        rows="3"
                    />
                </div>

                <div className="order-form__field">
                    <label className="order-form__label">
                        <input
                            className="order-form__input"
                            type="checkbox"
                            name="agreement"
                            aria-invalid={ariaInvalid('agreement')}
                            required
                        />{' '}
                        Согласен на обработку персональных данных
                    </label>
                </div>

                <div className="order-form__actions">
                    <button className="button button--secondary" type="button" onClick={onClose}>
                        Закрыть
                    </button>
                    <button className="button button--primary" type="submit">
                        Отправить заявку
                    </button>
                </div>
            </form>
        </dialog>
    );
}
