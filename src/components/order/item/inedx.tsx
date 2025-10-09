import type { ICartItem } from '../../../types/types';

interface OrederItemProps {
    cartItem: ICartItem;
}

function OrderItem(props: OrederItemProps) {
    const { cartItem } = props;
    const totalPrice =
        cartItem.quantity * parseInt(cartItem.product.offers_min_price);
    return (
        <div className="flex text-ms justify-between text-start border-dashed border-b border-stroke pb-2.5">
            <div className="flex flex-col">
                <p className="">{cartItem.quantity} товара</p>
                <p className="text-xs">( 0.0020 м³ / 4.04 кг )</p>
            </div>
            <p className="text">{totalPrice} ₽</p>
        </div>
    );
}

export { OrderItem };
