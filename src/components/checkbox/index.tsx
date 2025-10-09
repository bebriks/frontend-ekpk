interface CheckboxProps {
    className?: string | null;
}

export const Checkbox = (props: CheckboxProps) => {
    return (
        <div className={`inline-flex items-center ${props.className}`}>
            <label className="flex items-center cursor-pointer relative">
                <input
                    type="checkbox"
                    className="peer h-[23px] w-[23px] cursor-pointer transition-all appearance-none rounded border border-slate-300 checked:bg-deep-blue checked:border-deep-blue"
                />
                <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                        width="12"
                        height="10"
                        viewBox="0 0 12 10"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M1 7.02357L3.48692 8.84946C3.64566 8.96596 3.84425 9.01793 4.0412 8.9945C4.23815 8.97107 4.41824 8.87405 4.54385 8.72372L11 1"
                            stroke="white"
                            stroke-linecap="round"
                        />
                    </svg>
                </span>
            </label>
        </div>
    );
};
