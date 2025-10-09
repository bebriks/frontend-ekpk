import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../service/hooks';
import { fetchProducts } from '../../service/reducers/product-reducer';
import { Card } from '../../components/card';
import { useNavigate } from 'react-router-dom';

function ProductList() {
    const products = useAppSelector((state) => state.products);
    const category = useAppSelector(
        (state) => state.categories.currentCategoryId,
    );
    const loading = useAppSelector((state) => state.products.loading);
    const error = useAppSelector((state) => state.products.error);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (category) {
            navigate(`/products/${category}`);
        }
        dispatch(
            fetchProducts({
                categoryId: category,
            }),
        );
    }, [dispatch, category, navigate]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="flex flex-wrap gap-[10px] justify-center">
            {products.data.map((product) => (
                <Card key={product.uuid} {...product} />
            ))}
        </div>
    );
}

export { ProductList };
