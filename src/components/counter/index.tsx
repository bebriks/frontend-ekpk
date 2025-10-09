import type { IProduct } from '../../types/types';

interface CounterProps {
    data: IProduct;
    onInc: (uuid: string) => void;
    onDec: (uuid: string) => void;
    quantityInCart: number;
    isInCart?: boolean;
}

function Counter({ data, onInc, onDec, quantityInCart }: CounterProps) {
    const pathname = window.location.pathname;
    const currentNumber = quantityInCart;

    const handleIncrement = () => {
        onInc(data.uuid);
    };

    const handleDecrement = () => {
        if (currentNumber > 0) {
            onDec(data.uuid);
        }
    };

    const { offers_min_price } = data;

    return (
        <div
            className={`flex ${pathname === '/cart' ? 'w-[162px] rounded-[10px] pt-[3px] pb-[3px] mb-0' : 'w-[182px] border-r-0 border-l-0 rounded-none mb-[20px]'} laptop:w-[209px] desktop:w-[222px] border border-[var(--gray-stroke)] laptop:border-r-1 laptop:border-l-1 laptop:rounded-[10px] justify-evenly h-fit`}
        >
            <button
                onClick={handleDecrement}
                disabled={currentNumber <= 0}
                className="rounded-[6px] w-[30px] h-[30px] bg-[var(--background)] self-center disabled:opacity-50 active:border active:border-deep-blue hover:border hover:border-deep-blue cursor-pointer"
            >
                -
            </button>
            <div className="flex flex-col items-center justify-center">
                <p className="font-semibold">{currentNumber} шт</p>
                <p className="text-gray text-xs">
                    на {currentNumber * parseInt(offers_min_price)} ₽
                </p>
            </div>
            <button
                onClick={handleIncrement}
                className="rounded-[6px] w-[30px] h-[30px] bg-[var(--background)] self-center active:border active:border-deep-blue hover:border hover:border-deep-blue cursor-pointer"
            >
                +
            </button>
        </div>
    );
}

export { Counter };
