import { useEffect, useState } from 'react';
import { useAppDispatch } from '@service/hooks';
import type { ICategory } from '../../../types/types';
import { fetchProducts, setParams } from '@service/reducers/product-reducer';
import { useNavigate } from 'react-router-dom';
import placeholderImage from '/src/assets/placeholder.jpg'

interface CategoryTableItemProps {
    className?: string;
    category: ICategory;
}

function CategoryTableItemMini(props: CategoryTableItemProps) {
    const { category } = props;

    const [active, setActive] = useState<ICategory | null>(null);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    useEffect(() => {
        if (active) {
            dispatch(fetchProducts({ categoryId: active?.uuid }));
            navigate(`/products/${active?.uuid}`);
        }
    }, [dispatch, active, navigate]);

    return (
        <button
            onClick={() => {setActive(category); dispatch(setParams({categoryId: category.uuid, page: 1}))}}
            className="cursor-pointer flex border border-stroke rounded-[10px] justify-between items-center gap-7.5 w-full py-[4px] pl-[21px] pr-[4px] laptop:py-[10px] laptop:pl-[30px] laptop:pr-[10px] mobile:max-w-[335px] laptop:max-w-[437px] desktop:max-w-[503px] text-start hover:bg-background active:bg-background hover:border-background  active:border-background"
        >
            <div className="flex flex-col gap-2.5">
                <h1 className="text-base/[140%]">{category.name}</h1>
                <p className="text-sm/[140%] text-deep-blue">
                    От {category.min_price || '0.00'} ₽
                </p>
            </div>
            <img
                src={category.image_url || placeholderImage}
                alt="product"
                className="w-[74px] h-[74px] laptop:w-[83px] laptop:h-[83px]"
            />
        </button>
    );
}

export { CategoryTableItemMini };
