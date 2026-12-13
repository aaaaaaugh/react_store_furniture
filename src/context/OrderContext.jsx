import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import OrderDialog from '../components/OrderDialog';

const OrderContext = createContext(null);

// Провайдер хранит состояние модального окна заявки и уведомления об отправке.
export function OrderProvider({ children }) {
    const [dialog, setDialog] = useState({ open: false, product: null });
    const [toastVisible, setToastVisible] = useState(false);
    const timerRef = useRef(null);

    const openOrder = useCallback((product = null) => {
        setDialog({ open: true, product });
    }, []);

    const closeOrder = useCallback(() => {
        setDialog((prev) => ({ ...prev, open: false }));
    }, []);

    const handleSubmitted = useCallback(() => {
        setDialog((prev) => ({ ...prev, open: false }));
        setToastVisible(true);
        clearTimeout(timerRef.current);
        // Уведомление исчезает само через 6 секунд.
        timerRef.current = setTimeout(() => setToastVisible(false), 6000);
    }, []);

    useEffect(() => () => clearTimeout(timerRef.current), []);

    const value = useMemo(() => ({ openOrder }), [openOrder]);

    return (
        <OrderContext.Provider value={value}>
            {children}
            <OrderDialog
                open={dialog.open}
                product={dialog.product}
                onClose={closeOrder}
                onSubmitted={handleSubmitted}
            />
            {toastVisible && (
                <p className="success-message" role="status">
                    Спасибо! Заявка отправлена, мы свяжемся с вами в ближайшее время.
                </p>
            )}
        </OrderContext.Provider>
    );
}

export function useOrder() {
    return useContext(OrderContext);
}
