import { Link } from 'react-router-dom';
import type { CategoryItemProps } from '../../types/types';

interface CategoryItemComponentProps {
    className?: string;
    props: CategoryItemProps;
    onMouseEnter?: (category: CategoryItemProps) => void;
    onMouseLeave?: (category: CategoryItemProps) => void;
}

function CategoryItem({
    className,
    props,
    onMouseEnter,
}: CategoryItemComponentProps) {
    const { uuid, name, children, onCategoryClick } = props;

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onCategoryClick(props);
    };

    const handleMouseEnter = (e: React.MouseEvent) => {
        e.stopPropagation();
        onMouseEnter?.(props);
    };

    return (
        <Link
            to={`/categories/${uuid}`}
            className={`${className} flex text-start justify-between text-base/[140%] w-full border-b-1 border-b-background align-middle content-center items-center cursor-pointer`}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
        >
            <div className="flex w-full justify-between align-middle content-center items-center mb-[10px]">
                <p className="">{name}</p>
                {children && children.length > 0 && (
                    <p className="text-xl/[140%]">{`>`}</p>
                )}
            </div>
        </Link>
    );
}

export { CategoryItem };
