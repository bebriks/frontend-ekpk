import type { IProduct } from 'src/types/types';
import { Counter } from '@components/counter';
import bucketImage from '/src/assets/Bucket.svg'
import heartImage from '/src/assets/Heart.svg'
import placeholderImage from '/src/assets/placeholder.jpg'

interface CartItemProps {
    item: {
        productUuid: string;
        quantity: number;
        product: IProduct;
    };
    onIncrement: (productUuid: string) => void;
    onDecrement: (productUuid: string) => void;
    onRemove: (productUuid: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({
    item,
    onIncrement,
    onDecrement,
    onRemove,
}) => {
    return (
        <div className="flex w-full content-center items-center mobile:justify-between align-middle flex-wrap pt-[20px] pl-[20px] mobile:p-[30px]">
            <div className="flex gap-[13px] mb-[6px] mobile:gap[20px] mobile:mb-0">
                <div className="flex flex-col gap-[10px]">
                    <img
                        src={
                            item.product.images[0]?.card_url ||
                            placeholderImage
                        }
                        alt="pack"
                        className="rounded-[4px] w-[78px] h-[78px] mobile:w-[87px] mobile:h-[87px]"
                    />
                    <div className="flex justify-between mobile:hidden">
                        <button className="icon">
                            <img
                                src={heartImage}
                                alt="heart"
                                className="heart p-[5px] bg-background rounded-[6px] cursor-pointer"
                            />
                        </button>
                        <button
                            className="icon"
                            onClick={() => onRemove(item.productUuid)}
                        >
                            <img
                                src={bucketImage}
                                alt="bucket"
                                className="bucket p-[5px] bg-background rounded-[6px] cursor-pointer"
                            />
                        </button>
                    </div>
                </div>
                <div className="flex flex-col">
                    <p className="text-[var(--stroke)] self-start text-xs/[140%] mb-[4px] mobile:mb-[2px]">
                        Арт. {item.product.article}
                    </p>
                    <p className="max-w-[220px] text-start text-sm/[140%] mobile:text-base/[140%]">
                        {item.product.name}
                    </p>
                </div>
            </div>
            <div className="flex gap-[10px] mobile:gap-[30px] mobile:mb-0 items-center mb-[20px]">
                {item.product['Наличие'] === 'Да в наличии' ? (
                    <p className="bg-light-green text-green p-[10px] rounded-[6px] h-fit text-sm/[140%] mobile:text-base/[140%] tracking-0">
                        В наличии
                    </p>
                ) : (
                    <div className="flex flex-col items-start">
                        <div className="flex gap-[10px] p-[10px] items-center rounded-[6px] bg-background">
                            <p className="text-blue text-sm/[140%] mobile:text-base/[140%]">
                                Под заказ
                            </p>
                            <div className="w-[20px] h-[20px] text-sm border rounded-full border-gray text-black">
                                ?
                            </div>
                        </div>
                        <span className="text-xs/[140%] text-gray">
                            До <span className="text-deep-blue">3</span> рабочих
                            дней
                        </span>
                    </div>
                )}
                <Counter
                    data={item.product}
                    onInc={onIncrement}
                    onDec={onDecrement}
                    quantityInCart={item.quantity}
                />
                <div className="flex flex-col text-start gap-1">
                    <p className="text-black text-sm/[140%]">
                        {item.product.offers_min_price} ₽
                    </p>
                    <p className="text-gray text-xs/[140%]">
                        {item.quantity} X {item.product.offers_min_price} ₽
                    </p>
                </div>
            </div>
            <div className="hidden mobile:flex mobile:flex-col gap-[10px] desktop:flex-row">
                <button className="icon">
                    <img
                        src={heartImage}
                        alt="heart"
                        className="heart p-[5px] bg-background rounded-[6px] cursor-pointer"
                    />
                </button>
                <button
                    className="icon bg-background p-[5px] rounded-[6px] cursor-pointer"
                    onClick={() => onRemove(item.productUuid)}
                >
                    <img
                        src={bucketImage}
                        alt="bucket"
                        className="filter-red"
                    />
                </button>
            </div>
        </div>
    );
};
