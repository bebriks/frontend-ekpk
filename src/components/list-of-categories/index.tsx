import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../service/hooks';
import { CategoryItem } from '../category';
import { fetchCategories } from '../../service/reducers/categories-reducer';
import type { ICategory } from '../../types/types';
import { CategoryChildren } from '../category/children';
import { setCurrentCategory } from '../../service/reducers/categories-reducer';
import { useParams } from 'react-router-dom';

function CategoriesList() {
    const { categoryId } = useParams();
    const categories = useAppSelector((state) => state.categories);
    const loading = useAppSelector((state) => state.categories.loading);
    const error = useAppSelector((state) => state.categories.error);
    const dispatch = useAppDispatch();

    const [openedCategoryPath, setOpenedCategoryPath] = useState<ICategory[]>(
        [],
    );
    const [clickedCategory, setClickedCategory] = useState<ICategory | null>(
        null,
    );
    const [loadedChildren, setLoadedChildren] = useState<{
        [key: string]: ICategory[];
    }>({});

    const fetchChildCategories = async (
        categoryUuid: string,
    ): Promise<ICategory[]> => {
        try {
            const response = await fetch(
                `https://api.aspros.ru/api/categories/${categoryUuid}`,
            );
            if (!response.ok) {
                throw new Error('Failed to fetch child categories');
            }
            const data = await response.json();
            return data.data.children || [];
        } catch (error) {
            console.error('Error fetching child categories:', error);
            return [];
        }
    };

    const handleCategoryClick = async (category: ICategory) => {
        setClickedCategory(category);
        setCurrentCategory(category.uuid);

        if (!loadedChildren[category.uuid] && category.children === null) {
            const childCategories = await fetchChildCategories(category.uuid);
            setLoadedChildren((prev) => ({
                ...prev,
                [category.uuid]: childCategories,
            }));
        }

        const existingIndex = openedCategoryPath.findIndex(
            (cat) => cat.uuid === category.uuid,
        );
        if (existingIndex !== -1) {
            setOpenedCategoryPath(
                openedCategoryPath.slice(0, existingIndex + 1),
            );
        } else {
            const findCategoryPath = (
                cats: ICategory[],
                targetUuid: string,
                currentPath: ICategory[] = [],
            ): ICategory[] | null => {
                for (const cat of cats) {
                    const newPath = [...currentPath, cat];
                    if (cat.uuid === targetUuid) return newPath;
                    const childrenToCheck =
                        loadedChildren[cat.uuid] || cat.children || [];
                    if (childrenToCheck.length > 0) {
                        const foundPath = findCategoryPath(
                            childrenToCheck,
                            targetUuid,
                            newPath,
                        );
                        if (foundPath) return foundPath;
                    }
                }
                return null;
            };

            const path = findCategoryPath(categories.data, category.uuid);
            if (path) {
                setOpenedCategoryPath(path);
            }
        }
    };

    const handleContainerClick = (e: React.MouseEvent) => {
        if (!(e.target as HTMLElement).closest('.category-item')) {
            setOpenedCategoryPath([]);
        }
    };

    useEffect(() => {
        if (categoryId && categories.data.length > 0) {
            const findCategoryPath = (
                cats: ICategory[],
                targetUuid: string,
                currentPath: ICategory[] = [],
            ): ICategory[] | null => {
                for (const cat of cats) {
                    const newPath = [...currentPath, cat];
                    if (cat.uuid === targetUuid) return newPath;
                    const childrenToCheck =
                        loadedChildren[cat.uuid] || cat.children || [];
                    if (childrenToCheck.length > 0) {
                        const foundPath = findCategoryPath(
                            childrenToCheck,
                            targetUuid,
                            newPath,
                        );
                        if (foundPath) return foundPath;
                    }
                }
                return null;
            };

            const path = findCategoryPath(categories.data, categoryId);
            if (path) {
                setOpenedCategoryPath(path);
                setClickedCategory(path[path.length - 1]);
            }
        }
    }, [categoryId, categories.data, loadedChildren]);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div
            className="hidden 2xl:flex 2xl:flex-col gap-[10px] w-[100%] h-fit max-w-[353px] items-start bg-white p-[30px] pb-[19px] rounded-[20px] relative"
            onClick={handleContainerClick}
        >
            <h1 className="text-2xl/[140%] font-bold mb-[20px]">
                Каталог товаров
            </h1>

            {categories.data.map((category) => (
                <CategoryItem
                    key={category.uuid}
                    className="category-item hover:text-blue"
                    props={{
                        ...category,
                        onCategoryClick: handleCategoryClick,
                        isActive: openedCategoryPath.some(
                            (cat) => cat.uuid === category.uuid,
                        ),
                        isClicked: clickedCategory?.uuid === category.uuid,
                        children:
                            loadedChildren[category.uuid] || category.children,
                    }}
                />
            ))}

            {openedCategoryPath.slice(0, -1).map((category, index) => {
                const children =
                    loadedChildren[category.uuid] || category.children || [];
                return children.length > 0 ? (
                    <CategoryChildren
                        key={`${category.uuid}-${index}`}
                        parentCategory={category}
                        level={index}
                        onCategoryClick={handleCategoryClick}
                        openedCategoryPath={openedCategoryPath}
                        children={children}
                    />
                ) : null;
            })}
        </div>
    );
}

export { CategoriesList };
