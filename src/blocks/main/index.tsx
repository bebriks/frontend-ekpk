import { Routes, Route } from 'react-router-dom';
import { Products } from '../../pages/products';
import { CartPage } from '../../pages/cart';

function Main() {
    return (
        <div className="flex w-full">
            <div className="flex w-full gap-[10px] justify-center">
                <Routes>
                    <Route path="/" element={<Products />} />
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
