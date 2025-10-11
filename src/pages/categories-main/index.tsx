import { CategoryTableItemBase } from '@components/category/category-table-item-base';
import { CategoriesList } from '@components/list-of-categories';
import { useAppSelector } from '@service/hooks';

function CategoriesMain() {
    const categories = useAppSelector((state) => state.categories);
    return (
        <div className="flex flex-col w-full laptop:max-w-[944px] desktop:max-w-[1440px]">
            <div className="flex w-full ">
                <CategoriesList />
                <div className="flex flex-wrap laptop:max-w-[944px] desktop:max-w-[1440px] bg-white rounded-[10px] gap-2.5 p-[19.5px] laptop:p-[30px]">
                    {categories.data.map((category) => (
                        <CategoryTableItemBase
                            key={category.uuid}
                            category={category}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
export { CategoriesMain };
