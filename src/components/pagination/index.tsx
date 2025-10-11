import { useAppDispatch, useAppSelector } from '../../service/hooks';
import { setParams } from '../../service/reducers/product-reducer';

const Pagination = () => {
    const dispatch = useAppDispatch();
    const meta = useAppSelector((state) => state.products.meta);
    const currentPage = meta?.current_page;
    const totalPages = meta?.last_page;

    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;

        let startPage = Math.max(
            1,
            currentPage! - Math.floor(maxVisiblePages / 2),
        );
        const endPage = Math.min(totalPages!, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        return pages;
    };

    const handlePrevious = () => {
        if (currentPage! > 1) {
            dispatch(setParams({ page: currentPage! - 1 }));
        }
    };

    const handleNext = () => {
        if (currentPage! < totalPages!) {
            dispatch(setParams({ page: currentPage! + 1 }));
        }
    };

    if (!totalPages || totalPages <= 1) return null;

    return (
        <div className="flex items-center w-full justify-center space-x-2 mt-8 mb-8 desktop:max-w-[1078px] desktop:self-end">
            <button
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className={`
          flex items-center justify-center w-10 h-10 rounded-full border
          transition-all duration-200
          hover:border-deep-blue
          cursor-pointer
          ${
              currentPage === 1
                  ? 'border-stroke text-gray cursor-not-allowed'
                  : 'border-stroke text-black hover:border-blue-color hover:text-blue-color_active'
          }
        `}
                aria-label="Previous page"
            >
                <p className="text-2xl">{'<'}</p>
            </button>

            {getPageNumbers().map((page) => (
                <button
                    key={page}
                    onClick={() => dispatch(setParams({ page }))}
                    className={`
            flex items-center justify-center w-10 h-10 rounded-full border
            transition-all duration-200 font-medium
            hover:border-deep-blue
            cursor-pointer
            ${
                page === currentPage
                    ? 'bg-blue-color text-white border-blue-color hover:border-blue'
                    : 'border-stroke text-black hover:border-blue-color hover:text-blue-color_active'
            }
          `}
                    aria-current={page === currentPage ? 'page' : undefined}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className={`
          flex items-center justify-center w-10 h-10 rounded-full border
          transition-all duration-200
          hover:border-deep-blue
          cursor-pointer
          ${
              currentPage === totalPages
                  ? 'border-stroke text-gray cursor-not-allowed'
                  : 'border-stroke text-black hover:border-blue-color hover:text-blue-color_active'
          }
        `}
                aria-label="Next page"
            >
                <p className="text-2xl">{'>'}</p>
            </button>
        </div>
    );
};

export default Pagination;
