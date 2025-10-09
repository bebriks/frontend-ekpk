export interface IOffer {
    uuid: string;
    price: string;
    currency: string;
    unit: string;
    quantity: number;
}

export interface IImage {
    original_url: string;
    card_url: string;
}

/* export interface IProductProperties {
  "Тип вакууматора"?: string;
  "Намотка, м": string;
  "Вид": string;
  "Материал": string;
  "Цвет": string;
  "Диаметр ролика, мм"?: string;
  "Диаметр втулки, мм"?: string;
  "Назначение упаковки": string;
} */

export interface IProductProperties {
    'Вес пакета, г': string;
    Клапан: string;
    Вид: string;
    Description: string;
    'В упаковке, шт.': string;
    'В коробке, шт.': string;
    'Назначение упаковки': string;
    'Мин. покупка': string;
    'Тип вакууматора': string;
    'Толщина, мкм': string;
    'Ширина, мм': string;
    'Цена ленты': string;
    Материал: string;
    'Вес коробки, кг': string;
    'Ширина шва, мм': string;
    Цвет: string;
    'Длина, мм': string;
    'Клеевой слой': string;
}

/* export interface IProduct {
  uuid: string;
  name: string;
  description: string;
  slug: string;
  category_uuid: string;
  offers_min_price: string;
  offers: IOffer[];
  min_purchase_count: string;
  availability: string;
  article: string;
  in_cart: boolean;
  images: IImage[];
  properties: IProperties;
} */

export interface IProduct {
    uuid: string;
    slug: string;
    category_uuid: string;
    offers_min_price: string;
    offers: IOffer[];
    'Мин. покупка, шт.': string;
    Наличие: string;
    article: string;
    in_cart: boolean;
    images: IImage[];
    properties: IProductProperties;
    name?: string;
    description?: string;
}

export interface IProperties {
    bag_weight_g: string;
    valve: string;
    type: string;
    description: string;
    package_count: string;
    box_count: string;
    packaging_purpose: string;
    min_purchase: string;
    vacuum_type: string;
    thickness_micron: string;
    width_mm: string;
    tape_price: string;
    material: string;
    box_weight_kg: string;
    seam_width_mm: string;
    color: string;
    length_mm: string;
    adhesive_layer: string;
}

export interface ICategory {
    uuid: string;
    name: string;
    slug: string;
    description: string[];
    image_url: string | null;
    min_price: string | null;
    children: ICategory[] | null;
    products: IProductCategory[] | null;
}
export interface CategoryItemProps extends ICategory {
    onCategoryClick: (category: ICategory) => void;
    isActive?: boolean;
    isClicked?: boolean;
}

export interface CategoryChildrenProps {
    parentCategory: ICategory;
    level: number;
    onCategoryClick: (category: ICategory) => void;
    openedCategoryPath: ICategory[];
    children: ICategory[];
}
export interface IProductCategory {
    uuid: string;
    name: string;
    description: string;
    slug: string;
    article: string;
    category_uuid: string;
}

export interface ICartItem {
    productUuid: string;
    quantity: number;
    product: IProduct;
}
