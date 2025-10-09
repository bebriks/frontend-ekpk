import { Divider } from '../../components/divider';
import { CategoriesList } from '../../components/list-of-categories';
import { ProductList } from '../../components/product-list';

function Products() {
    return (
        <div className="flex flex-col">
            <Divider />
            <div className="flex w-full laptop:max-w-[955px] desktop:max-w-[1440px]">
                <CategoriesList />
                <ProductList />
            </div>
        </div>
    );
}
export { Products };
