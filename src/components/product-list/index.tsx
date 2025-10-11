import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../service/hooks';
import { fetchProducts } from '../../service/reducers/product-reducer';
import { Card } from '../../components/card';
import { useParams } from 'react-router-dom';
import { fetchCategoryById } from '../../service/reducers/categories-reducer';

function ProductList() {
    const params = useParams();
    const products = useAppSelector((state) => state.products);
    const category = useAppSelector(
        (state) => state.categories.currentCategoryId,
    );
    const loading = useAppSelector((state) => state.products.loading);
    const error = useAppSelector((state) => state.products.error);
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (params.categoryId) {
            dispatch(
                fetchProducts({
                    categoryId: params.categoryId,
                    page: products.currentParams.page || 1,
                }),
            );
            dispatch(fetchCategoryById(params?.categoryId));
        } else {
            dispatch(
                fetchProducts({
                    page: products.currentParams.page || 1,
                }),
            );
        }
    }, [dispatch, category, params.categoryId, products.currentParams.page]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (products.data.length === 0)
        return <div className="text-2xl">Ничего нет</div>;
    return (
        <div className="flex flex-wrap gap-[10px] justify-center">
            {products.data.map((product) => (
                <Card key={product.uuid} {...product} />
            ))}
        </div>
    );
}

export { ProductList };
