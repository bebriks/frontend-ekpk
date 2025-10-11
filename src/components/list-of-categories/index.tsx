import { useEffect, useState, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@service/hooks';
import { CategoryItem } from '@components/category';
import { fetchCategories, fetchChildCategories } from '@service/reducers/categories-reducer';
import type { ICategory } from 'src/types/types';
import { CategoryChildren } from '@components/category/children';
import { useParams } from 'react-router-dom';
import { setParams } from '@service/reducers/product-reducer';

function CategoriesList() {
    const { categoryId } = useParams();
    const categories = useAppSelector((state) => state.categories);
    const loading = useAppSelector((state) => state.categories.loading);
    const error = useAppSelector((state) => state.categories.error);
    const dispatch = useAppDispatch();

    const [openedCategoryPath, setOpenedCategoryPath] = useState<ICategory[]>([]);
    const [loadedChildren, setLoadedChildren] = useState<{ [key: string]: ICategory[] }>({});
    const [hoveredCategoryPath, setHoveredCategoryPath] = useState<ICategory[]>([]);

    const menuRef = useRef<HTMLDivElement>(null);

    const handleCategoryClick = async (category: ICategory) => {
        dispatch(setParams({ categoryId: category.uuid, page: 1 }));
        
        if (!loadedChildren[category.uuid] && category.children === null) {
            const childCategories = await fetchChildCategories(category.uuid);
            setLoadedChildren(prev => ({ ...prev, [category.uuid]: childCategories }));
        }

        const existingIndex = openedCategoryPath.findIndex(cat => cat.uuid === category.uuid);
        if (existingIndex !== -1) {
            setOpenedCategoryPath(openedCategoryPath.slice(0, existingIndex + 1));
        } else {
            const findCategoryPath = (cats: ICategory[], targetUuid: string, currentPath: ICategory[] = []): ICategory[] | null => {
                for (const cat of cats) {
                    const newPath = [...currentPath, cat];
                    if (cat.uuid === targetUuid) return newPath;
                    const childrenToCheck = loadedChildren[cat.uuid] || cat.children || [];
                    if (childrenToCheck.length > 0) {
                        const foundPath = findCategoryPath(childrenToCheck, targetUuid, newPath);
                        if (foundPath) return foundPath;
                    }
                }
                return null;
            };

            const path = findCategoryPath(categories.data, category.uuid);
            if (path) setOpenedCategoryPath(path);
        }
    };

    const handleCategoryHover = async (category: ICategory, parentPath: ICategory[] = []) => {
        const newPath = [...parentPath, category];
        setHoveredCategoryPath(newPath);

        if (!loadedChildren[category.uuid] && category.children === null) {
            const childCategories = await fetchChildCategories(category.uuid);
            setLoadedChildren(prev => ({ ...prev, [category.uuid]: childCategories }));
        }
    };

    const getCategoryChildren = (category: ICategory): ICategory[] => {
        return loadedChildren[category.uuid] || category.children || [];
    };

    const handleClickOutside = (event: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
            setOpenedCategoryPath([]);
            setHoveredCategoryPath([]);
        }
    };

    useEffect(() => {
        if (categoryId && categories.data.length > 0) {
            const findCategoryPath = (cats: ICategory[], targetUuid: string, currentPath: ICategory[] = []): ICategory[] | null => {
                for (const cat of cats) {
                    const newPath = [...currentPath, cat];
                    if (cat.uuid === targetUuid) return newPath;
                    const childrenToCheck = loadedChildren[cat.uuid] || cat.children || [];
                    if (childrenToCheck.length > 0) {
                        const foundPath = findCategoryPath(childrenToCheck, targetUuid, newPath);
                        if (foundPath) return foundPath;
                    }
                }
                return null;
            };

            const path = findCategoryPath(categories.data, categoryId);
            if (path) setOpenedCategoryPath(path);
        }
    }, [categoryId, categories.data, loadedChildren]);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="hidden desktop:flex desktop:mr-[9px]">
            <div
                ref={menuRef}
                className="hidden desktop:flex desktop:flex-col gap-[10px] h-fit w-[353px] items-start bg-white p-[30px] pb-[19px] rounded-[20px] relative"
            >
                <h1 className="text-2xl/[140%] font-bold mb-[20px]">Каталог товаров</h1>

                {categories.data.map((category) => (
                    <div key={category.uuid} className="relative w-full">
                        <CategoryItem
                            className="category-item hover:text-blue"
                            props={{
                                ...category,
                                onCategoryClick: handleCategoryClick,
                                isActive: openedCategoryPath.some(cat => cat.uuid === category.uuid),
                                children: getCategoryChildren(category),
                            }}
                            onMouseEnter={() => handleCategoryHover(category, [])}
                        />
                    </div>
                ))}

                {hoveredCategoryPath.map((category, level) => {
                    const children = getCategoryChildren(category);
                    const nextCategoryInPath = hoveredCategoryPath[level + 1];
                    const shouldShowChildren = children.length > 0 && 
                        (level === hoveredCategoryPath.length - 1 || nextCategoryInPath?.uuid !== category.uuid);

                    if (!shouldShowChildren) return null;

                    return (
                        <CategoryChildren
                            key={`${category.uuid}-hover-${level}`}
                            parentCategory={category}
                            level={level}
                            onCategoryClick={handleCategoryClick}
                            onCategoryHover={(childCategory) => handleCategoryHover(childCategory, hoveredCategoryPath.slice(0, level + 1))}
                            openedCategoryPath={openedCategoryPath}
                            children={children}
                            isHovered={true}
                        />
                    );
                })}

                {openedCategoryPath.slice(0, -1).map((category, index) => {
                    const children = getCategoryChildren(category);
                    return children.length > 0 ? (
                        <CategoryChildren
                            key={`${category.uuid}-${index}`}
                            parentCategory={category}
                            level={index}
                            onCategoryClick={handleCategoryClick}
                            onCategoryHover={(childCategory) => handleCategoryHover(childCategory, openedCategoryPath.slice(0, index + 1))}
                            openedCategoryPath={openedCategoryPath}
                            children={children}
                            isHovered={hoveredCategoryPath.some(cat => cat.uuid === category.uuid)}
                        />
                    ) : null;
                })}
            </div>
        </div>
    );
}

export { CategoriesList };