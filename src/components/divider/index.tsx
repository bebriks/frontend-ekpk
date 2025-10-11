import checkboxImage from '/src/assets/Checkbox.svg'

function Divider({ text }: { text: string | undefined }) {
    return (
        <div className="flex p-[20px] justify-between content-start rounded-[10px] bg-white w-auto laptop:m-auto laptop:mb-[10px] laptop:w-[944px] desktop:w-[1440px] mb-[10px]">
            <h1 className="text-2xl text-start laptop:text-[40px]/[140%] desktop:text-[40px]/[130%]">
                {text ? text : 'Производство гибкой пластиковой упаковки'}
            </h1>
            <img
                src={checkboxImage}
                alt="checkbox"
                className="checkbox"
            />
        </div>
    );
}

export { Divider };
