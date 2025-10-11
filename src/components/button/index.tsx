import type { ReactNode } from 'react';

function Button({
    children,
    className,
    onClick,
}: {
    children?: ReactNode;
    className?: string;
    onClick?: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={`${className} cursor-pointer bg-[var(--blue-color)] active:bg-[var(--blue-color_active)] rounded-[10px] text-[var(--white-color)] align-middle pt-[14px] pb-[14px] mobile:text-lg/[140%] text-sm/[140%] font-bold`}
        >
            {children}
        </button>
    );
}

export { Button };
