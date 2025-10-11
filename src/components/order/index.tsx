import type { ICartItem } from 'src/types/types';
import { Button } from '@components/button';
import { Checkbox } from '@components/checkbox';
import { Toggle } from '@components/toggle';
import { OrderItem } from '@components/order/item';
import saleImage from '/src/assets/Sale.svg'

interface OrderProps {
    cart: ICartItem[];
}

export const Order = (props: OrderProps) => {
    const { cart } = props;
    const totalPrice =
        cart.reduce((total, item) => {
            return (
                total + parseInt(item.product.offers_min_price) * item.quantity
            );
        }, 0) * 1.2;

    const handleCheckout = () => {
        alert('Функционал оформления заказа в разработке');
    };

    return (
        <div className="flex text-sm/[140%] flex-col rounded-[10px] text-black p-[20px] laptop:mx-0 mobile:p-[30px] bg-white mx-5 max-w-[626px] desktop:max-w-[352px] self-center">
            <h1 className="text-[20px]/[130%] font-bold self-start mb-5">
                Ваш заказ
            </h1>
            <div className="flex flex-wrap gap-2.5 mb-5">
                <div className="w-full flex justify-between bg-background rounded-[10px] px-5 pt-2.75 pb-2.5 text-start max-w-[295px] mobile:max-w-[263px] laptop:max-w-[263px] desktop:max-w-full items-center">
                    <div className="flex flex-col">
                        <p className="text-sm/[140%]">
                            До скидки{' '}
                            <span className="text-deep-blue font-bold">5%</span>
                        </p>
                        <p className="text-xs">Осталось 3250 р</p>
                    </div>
                    <img
                        src={saleImage}
                        alt="sale"
                        className="w-8 h-8"
                    />
                </div>
                <div className="w-full flex justify-between border border-stroke rounded-[10px] px-5 py-[21px] laptop:py-[20px] max-w-[295px] mobile:max-w-[293px] laptop:max-w-[293px] desktop:max-w-full">
                    <div className="flex gap-[10px] items-end">
                        <p className="text-sm/[140%] font-bold">
                            Срочный заказ:
                        </p>
                        <div className="w-[20px] h-[20px] text-sm border rounded-full border-gray">
                            ?
                        </div>
                    </div>
                    <Toggle />
                </div>
            </div>
            <div className="flex flex-col mb-5">
                {cart?.map((el) => (
                    <OrderItem key={el.productUuid} cartItem={el} />
                ))}
            </div>
            <div className="flex justify-between text-start mb-5">
                <div className="flex flex-col">
                    <p className="font-bold">Всего: </p>
                    <p className="text-xs">В том числе НДС 20%</p>
                </div>
                <p className="text-lg/[140%]">{totalPrice}₽</p>
            </div>
            <div className="flex gap-2.5 mb-2.5">
                <Checkbox className="items-start" />
                <p className="text-xs text-gray text-start">
                    Я согласен на обработку персональных данных в соответствии с
                    политикой обработки персональных данных компании
                </p>
            </div>
            <Button onClick={handleCheckout}>Оформить заказ</Button>
        </div>
    );
};
