import { useEffect, useState } from 'react';
import { useAppDispatch } from '@service/hooks';
import type { ICategory } from '../../../types/types';
import { fetchProducts } from '@service/reducers/product-reducer';
import { useNavigate } from 'react-router-dom';
import { fetchCategoryById } from '@service/reducers/categories-reducer';

interface CategoryTableItemProps {
    className?: string;
    category: ICategory;
}

function CategoryTableItemBase(props: CategoryTableItemProps) {
    const { category } = props;

    const [active, setActive] = useState<ICategory | null>(null);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    useEffect(() => {
        if (active) {
            if (active.children && active.children!.length > 0) {
                dispatch(fetchCategoryById(active?.uuid));
                navigate(`/categories/${active?.uuid}`);
            } else {
                dispatch(fetchProducts({ categoryId: active?.uuid }));
                navigate(`/products/${active?.uuid}`);
            }
        }
    }, [dispatch, active, navigate]);

    return (
        <button
            onClick={() => setActive(category)}
            className="cursor-pointer flex flex-col border border-background rounded-[10px] items-center w-full p-5 max-w-[163px] laptop:max-w-[213.5px] desktop:max-w-[246px] text-start hover:bg-background active:bg-background hover:border-background  active:border-background"
        >
            <img
                src={category.image_url || '/public/image 9.jpg'}
                alt="product"
                className="w-[123px] h-[123px] laptop:w-[207px] laptop:h-[207px] mb-5"
            />
            <div className="flex flex-col gap-2.5 text-center h-full justify-between">
                <h1 className="text-base/[140%]">{category.name}</h1>
                <p className="text-sm/[140%] text-deep-blue">
                    От {category.min_price || '0.00'} ₽
                </p>
            </div>
        </button>
    );
}

export { CategoryTableItemBase };
