import { Routes, Route } from 'react-router-dom';
import { Products } from '../../pages/products';
import { CartPage } from '../../pages/cart';
import { Categories } from '../../pages/categories';
import { Divider } from '../../components/divider';
import { useAppSelector } from '../../service/hooks';

function Main() {
    const category = useAppSelector(
        (state) => state.categories.currentCategoriesById,
    );
    return (
        <div className="flex w-full flex-col">
            <Divider text={category?.name} />
            <div className="flex w-full gap-[10px] justify-center">
                <Routes>
                    <Route path="/" element={<Products />} />
                    <Route
                        path="/categories/:categoryId"
                        element={<Categories />}
                    />
                    <Route
                        path="/products/:categoryId"
                        element={<Products />}
                    />
                    <Route path="/cart" element={<CartPage />} />
                </Routes>
            </div>
        </div>
    );
}

export { Main };
