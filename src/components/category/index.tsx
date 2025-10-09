import type { CategoryItemProps } from '../../types/types';

function CategoryItem({
    className,
    props,
}: {
    className?: string;
    props: CategoryItemProps;
}) {
    const { name, children, onCategoryClick } = props;

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onCategoryClick(props);
    };

    return (
        <button
            className={`${className} flex justify-between text-base/[140%] w-[100%] border-b-1 border-b-background align-middle content-center items-center cursor-pointer transition-colors duration-200`}
            onClick={handleClick}
        >
            <div className="flex w-[100%] justify-between align-middle content-center items-center mb-[10px]">
                <p className="">{name}</p>
                {children && children.length > 0 && (
                    <p className="text-xl/[140%]">{`>`}</p>
                )}
            </div>
        </button>
    );
}

export { CategoryItem };
