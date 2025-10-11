import { useEffect, useState, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../../service/hooks';
import { CategoryItem } from '../category';
import { fetchCategories } from '../../service/reducers/categories-reducer';
import type { ICategory } from '../../types/types';
import { CategoryChildren } from '../category/children';
import { setCurrentCategory } from '../../service/reducers/categories-reducer';
import { useParams } from 'react-router-dom';
import type { NodeRuntime } from 'node:inspector/promises';
import { setParams } from '../../service/reducers/product-reducer';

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
    const [hoveredCategory, setHoveredCategory] = useState<ICategory | null>(
        null,
    );
    const [hoveredCategoryPath, setHoveredCategoryPath] = useState<ICategory[]>(
        [],
    );

    const menuRef = useRef<HTMLDivElement>(null);
    const hoverTimeoutRef = useRef<NodeRuntime | null>(null);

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
        setParams({ categoryId: category.uuid });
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

    const handleCategoryHover = async (
        category: ICategory,
        parentPath: ICategory[] = [],
    ) => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
            hoverTimeoutRef.current = null;
        }

        const newPath = [...parentPath, category];
        setHoveredCategoryPath(newPath);
        setHoveredCategory(category);

        if (!loadedChildren[category.uuid] && category.children === null) {
            const childCategories = await fetchChildCategories(category.uuid);
            setLoadedChildren((prev) => ({
                ...prev,
                [category.uuid]: childCategories,
            }));
        }
    };

    const handleCategoryHoverEnd = (category: ICategory) => {
        hoverTimeoutRef.current = setTimeout(() => {
            setHoveredCategory((current) => {
                if (current?.uuid === category.uuid) {
                    return null;
                }
                return current;
            });
            setHoveredCategoryPath((currentPath) => {
                if (currentPath.some((cat) => cat.uuid === category.uuid)) {
                    return [];
                }
                return currentPath;
            });
        }, 150);
    };

    const handleContainerClick = (e: React.MouseEvent) => {
        if (!(e.target as HTMLElement).closest('.category-item')) {
            setOpenedCategoryPath([]);
        }
    };

    const getCategoryChildren = (category: ICategory): ICategory[] => {
        return loadedChildren[category.uuid] || category.children || [];
    };

    const isCategoryInHoverPath = (category: ICategory): boolean => {
        return hoveredCategoryPath.some((cat) => cat.uuid === category.uuid);
    };

    const handleClickOutside = (event: MouseEvent) => {
        if (
            menuRef.current &&
            !menuRef.current.contains(event.target as Node)
        ) {
            setOpenedCategoryPath([]);
            setHoveredCategoryPath([]);
            setHoveredCategory(null);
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

    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
            }
        };
    }, []);

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
            }
        };
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="hidden desktop:flex desktop:mr-[9px]">
            <div
                ref={menuRef}
                className="hidden desktop:flex desktop:flex-col gap-[10px] h-fit w-[353px] items-start bg-white p-[30px] pb-[19px] rounded-[20px] relative"
                onClick={handleContainerClick}
            >
                <h1 className="text-2xl/[140%] font-bold mb-[20px]">
                    Каталог товаров
                </h1>

                {categories.data.map((category) => (
                    <div key={category.uuid} className="relative w-full">
                        <CategoryItem
                            className="category-item hover:text-blue"
                            props={{
                                ...category,
                                onCategoryClick: handleCategoryClick,
                                isActive: openedCategoryPath.some(
                                    (cat) => cat.uuid === category.uuid,
                                ),
                                isClicked:
                                    clickedCategory?.uuid === category.uuid,
                                children: getCategoryChildren(category),
                            }}
                            onMouseEnter={() =>
                                handleCategoryHover(category, [])
                            }
                            onMouseLeave={() =>
                                handleCategoryHoverEnd(category)
                            }
                        />
                    </div>
                ))}

                {hoveredCategoryPath.map((category, level) => {
                    const children = getCategoryChildren(category);
                    const nextCategoryInPath = hoveredCategoryPath[level + 1];
                    const shouldShowChildren =
                        children.length > 0 &&
                        (level === hoveredCategoryPath.length - 1 ||
                            nextCategoryInPath?.uuid !== hoveredCategory?.uuid);

                    if (!shouldShowChildren) return null;

                    return (
                        <CategoryChildren
                            key={`${category.uuid}-hover-${level}`}
                            parentCategory={category}
                            level={level}
                            onCategoryClick={handleCategoryClick}
                            onCategoryHover={(childCategory) =>
                                handleCategoryHover(
                                    childCategory,
                                    hoveredCategoryPath.slice(0, level + 1),
                                )
                            }
                            onCategoryHoverEnd={handleCategoryHoverEnd}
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
                            onCategoryHover={(childCategory) =>
                                handleCategoryHover(
                                    childCategory,
                                    openedCategoryPath.slice(0, index + 1),
                                )
                            }
                            onCategoryHoverEnd={handleCategoryHoverEnd}
                            openedCategoryPath={openedCategoryPath}
                            children={children}
                            isHovered={isCategoryInHoverPath(category)}
                        />
                    ) : null;
                })}
            </div>
        </div>
    );
}

export { CategoriesList };
