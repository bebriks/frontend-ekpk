import type { IProduct } from "../../types/types"
import { Button } from "../button"
import { Counter } from "../counter"


function Card(props: IProduct) {
  const { article, name, images, offers_min_price } = props
  return (
    <div className="flex mobile:w-auto mobile:p-[10px] laptop:p-[20px] rounded-[20px] bg-white p-0 w-[182px] justify-center">
      <div className="flex flex-col justify-center items-center">
          <div className="flex flex-col mobile:w-[209px] laptop:w-[222px] w-[142px] justify-center">
            <img src={images[0]?.card_url || '../../../public/image 9.jpg'} alt="pack" className="rounded-s-[6] mb-[10px] mobile:p-0 mobile:mb-[20px] pt-[20px]" />
            <div className="flex flex-col content-start mobile:mb-[10px] mobile:p-0 mb-[20px]">
              <p className="text-[var(--stroke)] self-start text-xs/[140%] mb-[4px]">Арт. {article}</p>
                <p className="text-start h-[66px] overflow-clip mb-[14px] mobile:mb-[20px]">{name}</p>
              <div className="flex justify-between flex-wrap">
                <div className="relative">
                  <p className="text-base/[140%] font-bold mb-[11px] mobile:mb-0">{offers_min_price || '0.0'} ₽ / шт.</p>
                    <div className="absolute w-[13px] h-[13px] text-base border rounded-full border-[var(--blue-color)] right-[-13px] top-[-6.5px]"></div>
                    <div className="absolute text-base text-[var(--blue-color)] align-middle text-center right-[-10px] top-[-8.5px]">
                      *
                    </div>
                </div>
                {props['Наличие'] ? <p className="text-[var(--green-color)]">В наличии</p> : 
                  <div className="flex gap-[10px] items-end">
                    <p className="text-[var(--blue-color)]">Под заказ</p>
                    <div className="w-[20px] h-[20px] text-sm border rounded-full border-[var(--gray)] text-[var(--black-color)]">?</div>
                  </div>}
              </div>
            </div>
          </div>
          <Counter {...props}/>
          <Button className="mobile:before:content-['Добавить_в_корзину'] before:content-['Смотреть_все'] mb-[20px] mobile:m-0 mobile:w-[209px] laptop:w-[222px] w-[142px]"></Button>
      </div>
    </div>
  )
}

export { Card }