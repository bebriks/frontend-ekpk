interface ToggleProps {
    className?: string | null;
}

export const Toggle = (props: ToggleProps) => {
    return (
        <label
            className={`inline-flex items-center cursor-pointer ${props.className}`}
        >
            <input type="checkbox" value="" className="sr-only peer" />
            <div className="relative w-11 h-5.5 bg-gray-200 rounded-full peer   peer-checked:after:translate-x-5.5 rtl:peer-checked:after:-translate-x-5.5 peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:rounded-full after:h-4.5 after:w-4.5 after:transition-all  peer-checked:bg-deep-blue dark:peer-checked:bg-deep-blue"></div>
        </label>
    );
};
