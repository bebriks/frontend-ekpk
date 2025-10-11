import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@service/hooks';
import {
    selectIsInCart,
    selectCartItemQuantity,
    addToCart,
    removeFromCart,
    updateQuantity,
} from '@service/reducers/cart-reducer';
import type { IProduct } from '../../types/types';
import { Counter } from '@components/counter';
import placeholderImage from '/src/assets/placeholder.jpg'

function Card(props: IProduct, className?: string) {
    const { article, name, images, offers_min_price, slug } = props;
    const dispatch = useAppDispatch();
    const isInCart = useAppSelector(selectIsInCart(props.uuid));
    const quantityInCart = useAppSelector(selectCartItemQuantity(props.uuid));

    const handleAddToCart = () => {
        dispatch(
            addToCart({
                product: props,
                quantity: quantityInCart ? quantityInCart : 1,
            }),
        );
    };

    const handleIncrement = () => {
        if (isInCart) {
            dispatch(
                updateQuantity({
                    productUuid: props.uuid,
                    quantity: quantityInCart + 1,
                }),
            );
        } else {
            dispatch(addToCart({ product: props, quantity: 1 }));
        }
    };

    const handleDecrement = () => {
        if (quantityInCart > 1) {
            dispatch(
                updateQuantity({
                    productUuid: props.uuid,
                    quantity: quantityInCart - 1,
                }),
            );
        } else {
            dispatch(removeFromCart(props.uuid));
        }
    };

    return (
        <div className="flex laptop:w-auto laptop:p-[10px] desktop:p-[20px] rounded-[20px] bg-white p-0 w-[182px] justify-center">
            <div
                className={`flex flex-col justify-center items-center laptop:w-[209px] desktop:w-[222px] w-[142px] ${className}`}
            >
                <Link
                    to={`/product/${slug}`}
                    className="flex flex-col laptop:w-[209px] desktop:w-[222px] w-[142px] justify-center"
                >
                    <img
                        src={
                            images[0]?.card_url || placeholderImage
                        }
                        alt="pack"
                        className="rounded-s-[6] mb-[10px] laptop:p-0 laptop:mb-[20px] pt-[20px]"
                    />
                    <div className="flex flex-col content-start laptop:mb-[10px] laptop:p-0 mb-[20px]">
                        <p className="text-[var(--stroke)] self-start text-xs/[140%] mb-[4px]">
                            Арт. {article}
                        </p>
                        <p className="text-start h-[66px] overflow-clip mb-[14px] laptop:mb-[20px]">
                            {name}
                        </p>
                        <div className="flex justify-between flex-wrap">
                            <div className="relative">
                                <p className="text-base/[140%] font-bold mb-[11px] laptop:mb-0">
                                    {offers_min_price || '0.0'} ₽ / шт.
                                </p>
                                <div className="absolute w-[13px] h-[13px] text-base border rounded-full border-[var(--blue-color)] right-[-13px] top-[-6.5px]"></div>
                                <div className="absolute text-base text-[var(--blue-color)] align-middle text-center right-[-10px] top-[-8.5px]">
                                    *
                                </div>
                            </div>
                            {props['Наличие'] === 'Да в наличии' ? (
                                <p className="text-[var(--green-color)]">
                                    В наличии
                                </p>
                            ) : (
                                <div className="flex gap-[10px] items-end">
                                    <p className="text-[var(--blue-color)]">
                                        Под заказ
                                    </p>
                                    <div className="w-[20px] h-[20px] text-sm border rounded-full border-[var(--gray)] text-[var(--black-color)]">
                                        ?
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Link>
                <Counter
                    data={props}
                    onInc={handleIncrement}
                    onDec={handleDecrement}
                    quantityInCart={quantityInCart}
                    isInCart={isInCart}
                />
                <button
                    onClick={handleAddToCart}
                    className="bg-blue active:bg-[var(--blue-color_active)] rounded-[10px] text-white align-middle pt-[14px] pb-[14px] laptop:text-lg/[140%] text-sm/[140%] font-bold laptop:before:content-['Добавить_в_корзину'] before:content-['Смотреть_все'] mb-[20px] laptop:m-0 laptop:w-[209px] desktop:w-[222px] w-[142px] cursor-pointer"
                ></button>
            </div>
        </div>
    );
}

export { Card };
