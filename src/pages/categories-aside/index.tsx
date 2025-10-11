import { CategoriesList } from '../../components/list-of-categories';
import { CategoryTableListMini } from '../../components/list-of-categories/categories-list-table-mini';

function Categories() {
    return (
        <div className="flex flex-col">
            <div className="flex w-full laptop:max-w-[955px] desktop:max-w-[1440px]">
                <CategoriesList />
                <CategoryTableListMini />
            </div>
        </div>
    );
}
export { Categories };
