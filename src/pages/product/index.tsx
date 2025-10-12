import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@service/hooks';
import { fetchProducts } from '@service/reducers/product-reducer';
import {
    addToCart,
    incrementQuantity,
    decrementQuantity,
    selectCartItemQuantity,
} from '@service/reducers/cart-reducer';
import { Counter } from '@components/counter';
import type { IImage } from 'src/types/types';
import placeholderImage from '/src/assets/placeholder.jpg'

function ProductPage() {
    const { productSlug } = useParams();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const products = useAppSelector((state) => state.products.data);
    const loading = useAppSelector((state) => state.products.loading);
    const error = useAppSelector((state) => state.products.error);

    const product = products.find((p) => p.slug === productSlug);

    const quantityInCart = useAppSelector((state) =>
        selectCartItemQuantity(product?.uuid || '')(state),
    );

    useEffect(() => {
        if (!product && productSlug) {
            dispatch(fetchProducts({}));
        }
    }, [dispatch, product, productSlug]);

    const handleIncrement = (productUuid: string) => {
        if (!product) return;

        if (quantityInCart === 0) {
            const minPurchase = parseInt(product['Мин. покупка, шт.']) || 1;
            dispatch(
                addToCart({
                    product: product,
                    quantity: minPurchase,
                }),
            );
        } else {
            dispatch(incrementQuantity(productUuid));
        }
    };

    const handleDecrement = (productUuid: string) => {
        dispatch(decrementQuantity(productUuid));
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-xl">Загрузка товара...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-xl text-red-600">Ошибка: {error}</div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-xl">Товар не найден</div>
            </div>
        );
    }

    const mainOffer = product.offers[0];
    const minPurchase = parseInt(product['Мин. покупка, шт.']) || 1;
    const isAvailable = product.Наличие === 'Да в наличии';

    return (
        <div className="w-full max-w-[375px] laptop:max-w-[944px] desktop:max-w-[1440px] rounded-[20px]">
            <nav className="py-4  mb-5 rounded-[20px] bg-white max-w-[50%] laptop:max-w-[20%]">
                <div className="container mx-auto px-4 w-full">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex text-blue-color hover:text-deep-blue transition-colors w-full justify-between"
                    >
                        <p className="text-lg/[140%] w-[20px] h-[20px]">
                            {'<'}
                        </p>
                        <p className="text-lg/[140%]">Вернуться к покупкам</p>
                    </button>
                </div>
            </nav>

            <div className="mx-auto px-4 py-8 bg-white rounded-[20px]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    <div className="">
                        <div className="main-image mb-4">
                            <img
                                src={
                                    (product.images[selectedImageIndex]
                                        ?.card_url ||
                                    product.images[0]?.card_url) || placeholderImage
                                }
                                alt={product.name}
                                className="w-full h-96 object-contain rounded-lg"
                            />
                        </div>
                        <div className="thumbnails flex gap-2 overflow-x-auto">
                            {product.images.map(
                                (image: IImage, index: number) => (
                                    <button
                                        key={index}
                                        onClick={() =>
                                            setSelectedImageIndex(index)
                                        }
                                        className={`flex-shrink-0 w-20 h-20 border-2 rounded-lg overflow-hidden ${
                                            selectedImageIndex === index
                                                ? 'border-blue-color'
                                                : 'border-stroke'
                                        }`}
                                    >
                                        <img
                                            src={image.card_url}
                                            alt={`${product.name} ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ),
                            )}
                        </div>
                    </div>

                    <div className="product-info flex flex-col items-center laptop:items-start text-start ">
                        <h1 className="text-3xl font-bold mb-4 text-black">
                            {product.name}
                        </h1>

                        <div className="mb-6">
                            <span className="text-2xl font-bold text-blue-color">
                                {mainOffer.price} {mainOffer.currency}
                            </span>
                            <span className="text-gray ml-2">
                                за {mainOffer.unit}
                            </span>
                        </div>

                        <div
                            className={`mb-6 p-3 rounded-lg ${
                                isAvailable
                                    ? 'bg-light-green text-green'
                                    : 'bg-background text-deep-blue'
                            }`}
                        >
                            <span className="font-medium">
                                {product.Наличие || 'Под заказ'}
                            </span>
                        </div>

                        <div className="mb-6">
                            <p className="text-gray mb-2">
                                Минимальная покупка:{' '}
                                {minPurchase.toLocaleString()} шт.
                            </p>
                        </div>

                        <div className="mb-6">
                            <Counter
                                data={product}
                                onInc={handleIncrement}
                                onDec={handleDecrement}
                                quantityInCart={quantityInCart}
                                isInCart={quantityInCart > 0}
                            />
                        </div>

                        {quantityInCart === 0 && (
                            <button
                                onClick={() => handleIncrement(product.uuid)}
                                disabled={!isAvailable}
                                className={`${!isAvailable && 'text-deep-blue bg-background'} w-full bg-blue-color text-white py-3 px-6 rounded-[10px] disabled:cursor-not-allowed mb-6`}
                            >
                                {isAvailable
                                    ? 'Добавить в корзину'
                                    : 'Под заказ'}
                            </button>
                        )}

                        <div className="mb-6">
                            <p className="text-gray">
                                Артикул:{' '}
                                <span className="text-black">
                                    {product.article}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    <div className="description">
                        <h2 className="text-2xl font-bold mb-4 text-black">
                            Описание
                        </h2>
                        <div className="prose max-w-none text-gray leading-relaxed">
                            {product.description
                                ?.split('\n')
                                .map((paragraph, index) => (
                                    <p key={index} className="mb-4">
                                        {paragraph}
                                    </p>
                                ))}
                        </div>
                    </div>

                    <div className="properties">
                        <h2 className="text-2xl font-bold mb-4 text-black">
                            Характеристики
                        </h2>
                        <div className="border border-stroke rounded-lg">
                            <table className="w-full">
                                <tbody>
                                    {Object.entries(product.properties).map(
                                        ([key, value]) =>
                                            value && (
                                                <tr
                                                    key={key}
                                                    className="border-b border-stroke last:border-b-0"
                                                >
                                                    <td className="py-3 px-4 text-gray font-medium border-r border-stroke w-1/2">
                                                        {key}
                                                    </td>
                                                    <td className="py-3 px-4 text-black">
                                                        {value}
                                                    </td>
                                                </tr>
                                            ),
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export { ProductPage };
