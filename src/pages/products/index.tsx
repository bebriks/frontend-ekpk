import { CategoriesList } from '@components/list-of-categories';
import Pagination from '@components/pagination';
import { ProductList } from '@components/product-list';

function Products() {
    return (
        <div className="flex flex-col w-full laptop:max-w-[955px] desktop:max-w-[1440px]">
            <div className="flex w-full laptop:max-w-[955px] desktop:max-w-[1440px]">
                <CategoriesList />
                <ProductList />
            </div>
            <Pagination />
        </div>
    );
}
export { Products };
