import type { IProduct } from "../../types/types"

function Counter(props: IProduct) {
  const { offers_min_price } = props
  return (
    <div className="flex w-[182px] mobile:w-[209px] laptop:w-[222px] border border-[var(--gray-stroke)] border-r-0 border-l-0 rounded-none mobile:border-r-1 mobile:border-l-1 mobile:rounded-[10px] justify-evenly mobile:mb-[10px] mb-[20px]">
        <button className="rounded-[6px] w-[30px] h-[30px] bg-[var(--background)] self-center">-</button>
        <div className="flex flex-col">
            <p className="">{props['Мин. покупка, шт.'] || 0} шт</p>
            <p className="text-gray text-xs">на {Math.floor(parseInt(props['Мин. покупка, шт.']) * Number(offers_min_price)) || 0} ₽</p>
        </div>
        <button className="rounded-[6px] w-[30px] h-[30px] bg-[var(--background)] self-center">+</button>
    </div>
  )
}

export { Counter }