import type { ICategory } from '../../../types/types';
import { CategoryItem } from '..';

interface CategoryChildrenProps {
    parentCategory: ICategory;
    level: number;
    onCategoryClick: (category: ICategory) => void;
    onCategoryHover: (category: ICategory) => void;
    onCategoryHoverEnd: (category: ICategory) => void;
    openedCategoryPath: ICategory[];
    children: ICategory[];
    isHovered?: boolean;
}

function CategoryChildren({
    onCategoryClick,
    onCategoryHover,
    onCategoryHoverEnd,
    openedCategoryPath,
    children,
    isHovered = false,
}: CategoryChildrenProps) {
    if (!children || children.length === 0 || !isHovered) {
        return null;
    }

    return (
        <div
            className="inline-block absolute left-full top-0 border border-stroke bg-white rounded-[10px] z-10 py-[30px] min-w-[418px] "
            onMouseEnter={(e) => e.stopPropagation()}
        >
            <div className="px-[4px]">
                {children.map((child) => {
                    const isInPath = openedCategoryPath.some(
                        (cat) => cat.uuid === child.uuid,
                    );

                    return (
                        <div
                            key={child.uuid}
                            className="relative"
                            onMouseEnter={(e) => e.stopPropagation()}
                        >
                            <CategoryItem
                                className={`category-item px-[26px] rounded-[10px] hover:bg-background hover:text-black w-full pt-[10px] ${
                                    isInPath ? 'text-blue' : ''
                                }`}
                                props={{
                                    ...child,
                                    onCategoryClick,
                                }}
                                onMouseEnter={() => onCategoryHover(child)}
                                onMouseLeave={() => onCategoryHoverEnd(child)}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export { CategoryChildren };
