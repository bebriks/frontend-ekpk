import type { ICategory } from '../../../types/types';
import { CategoryItem } from '..';

interface CategoryChildrenProps {
    parentCategory: ICategory;
    level: number;
    onCategoryClick: (category: ICategory) => void;
    openedCategoryPath: ICategory[];
    children: ICategory[];
}

function CategoryChildren({
    level,
    onCategoryClick,
    openedCategoryPath,
    children,
}: CategoryChildrenProps) {
    if (!children || children.length === 0) {
        return null;
    }

    return (
        <div
            className="inline-block absolute left-full top-0 border border-stroke bg-white rounded-[10px] z-10 py-[30px] min-w-[250px]"
            style={{
                marginLeft: `${level * 10}px`,
                zIndex: 10 + level,
            }}
        >
            <div className="px-[4px]">
                {children.map((child) => {
                    const isInPath = openedCategoryPath.some(
                        (cat) => cat.uuid === child.uuid,
                    );

                    return (
                        <div key={child.uuid} className="relative">
                            <CategoryItem
                                className={`category-item px-[26px] rounded-[10px] hover:bg-background hover:text-black w-full ${
                                    isInPath ? 'bg-blue-50 text-blue' : ''
                                }`}
                                props={{
                                    ...child,
                                    onCategoryClick,
                                    isActive: isInPath,
                                    isClicked: false,
                                }}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export { CategoryChildren };
