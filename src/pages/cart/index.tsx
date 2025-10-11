import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    loadCartFromStorage,
    saveCartToStorage,
} from '@service/reducers/cart-reducer';
import {
    selectCartItems,
    selectCartLoading,
    selectCartError,
} from '@service/reducers/cart-reducer';
import { useAppDispatch, useAppSelector } from '@service/hooks';
import { CartItem } from '@components/product-cart';
import { Order } from '@components/order';
import BagImage from '/src/assets/Bag.svg'

export const CartPage = () => {
    const dispatch = useAppDispatch();
    const items = useAppSelector(selectCartItems);
    const loading = useAppSelector(selectCartLoading);
    const error = useAppSelector(selectCartError);

    useEffect(() => {
        dispatch(loadCartFromStorage());
    }, [dispatch]);

    useEffect(() => {
        if (items.length > 0) {
            dispatch(saveCartToStorage(items));
        }
    }, [items, dispatch]);

    const handleIncrement = (productUuid: string) => {
        dispatch(incrementQuantity(productUuid));
    };

    const handleDecrement = (productUuid: string) => {
        dispatch(decrementQuantity(productUuid));
    };

    const handleRemove = (productUuid: string) => {
        dispatch(removeFromCart(productUuid));
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-xl">Загрузка корзины...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-xl text-red-600">Ошибка: {error}</div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="flex p-7.5 bg-white flex-col items-center rounded-[20px]">
                <div className="flex flex-col items-center mb-10">
                    <div className="bg-background p-[12.5px] rounded-[10px] w-fit mb-5">
                       <img src={BagImage} alt="bag" className="bag" />
                    </div>
                    <h1 className="text-3xl/[130%] font-bold mb-2.5">
                        Ваша корзина пока пуста.
                    </h1>
                    <p className="text-lg/[140%]">
                        Перейдите в каталог, чтобы выбрать товары
                    </p>
                </div>
                <a href="/" className="font-bold text-lg/[140%] text-deep-blue">
                    Перейти в каталог
                </a>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen laptop:max-w-[944px] desktop:max-w-[1440px] mx-auto">
            <div className="w-full">
                <div className="w-full">
                    <div className="w-full grid grid-cols-3 items-center mb-[20px] mobile:mb-[30px]">
                        <Link
                            to="/"
                            className="bg-white p-[10px] hidden mobile:flex rounded-[10px] justify-self-start cursor-pointer"
                        >
                            <p className="text-lg/[140%] w-[20px] h-[20px]">
                                {'<'}
                            </p>
                            <p className="text-lg/[140%]">
                                Вернуться к покупкам
                            </p>
                        </Link>
                        <h1 className="text-[40px]/[130%] font-bold text-black text-center col-start-2">
                            Корзина
                        </h1>
                        <div className="justify-self-end"></div>
                    </div>

                    <div className="flex flex-col laptop:flex-row gap-2.5 flex-wrap justify-center">
                        <div className="flex-1">
                            <div className="bg-white rounded-lg overflow-hidden">
                                <div className="divide-y divide-gray-200">
                                    {items.map((item) => (
                                        <CartItem
                                            key={item.productUuid}
                                            item={item}
                                            onIncrement={handleIncrement}
                                            onDecrement={handleDecrement}
                                            onRemove={handleRemove}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <Order cart={items} />
                    </div>
                </div>
            </div>
        </div>
    );
};
