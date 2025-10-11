import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@service/hooks';

import { fetchCategoryById } from '@service/reducers/categories-reducer';
import { useNavigate, useParams } from 'react-router-dom';
import { CategoryTableItemMini } from '@components/category/category-table-item-mini';
import type { ICategory } from 'src/types/types';

function CategoryTableListMini() {
    const { categoryId } = useParams();
    const category = useAppSelector(
        (state) => state.categories.currentCategoriesById,
    );
    const loading = useAppSelector((state) => state.categories.loading);
    const error = useAppSelector((state) => state.categories.error);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (!categoryId) return;

        const loadCategory = async () => {
            try {
                const result = await dispatch(
                    fetchCategoryById(categoryId),
                ).unwrap();

                if (!result.children || result.children.length === 0) {
                    navigate(`/products/${categoryId}`);
                }
            } catch (error) {
                console.error('Failed to fetch category:', error);
            }
        };

        loadCategory();
    }, [categoryId, dispatch, navigate]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="flex p-7.5 bg-white h-fit rounded-[10px] laptop:rounded-[20px] w-full">
            <div className="flex flex-wrap gap-2.5 w-full">
                {category?.children &&
                    category.children!.map((childCategory: ICategory) => (
                        <CategoryTableItemMini
                            key={childCategory.uuid}
                            category={childCategory}
                        />
                    ))}
            </div>
        </div>
    );
}

export { CategoryTableListMini };
