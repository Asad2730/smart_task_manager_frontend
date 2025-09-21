'use client';
import { useState } from 'react';
import { ChangeEvent } from 'react';

interface ICustomInput {
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    type?: 'text' | 'email' | 'password';
    label?: string;
    required?: boolean;
    placeholder?: string;
    className?: string;
}

export const CustomInput = ({
    value,
    onChange,
    type = 'text',
    label,
    required = false,
    placeholder,
    className = 'w-full p-2 border rounded text-black'
}: ICustomInput) => {
    const [showPassword, setShowPassword] = useState(false);

    const inputType = type === 'password' ? (showPassword ? 'text' : 'password') : type;

    return (
        <div className="relative">
            {label && <label className="block mb-2 text-black">{label}</label>}
            <input
                type={inputType}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                required={required}
                className={className}
            />
            {type === 'password' && (
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2/3 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                    {showPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                    )}
                </button>
            )}
        </div>
    );
};

interface ICustomTextArea {
    value: string;
    onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
    label?: string;
    className?: string;
    rows?: number;
    cols?: number;
}

export const CustomTextArea = ({
    label,
    value,
    onChange,
    rows,
    cols,
    className = 'w-full p-2 border rounded text-black'
}: ICustomTextArea) => (
    <div>
        {label && <label className="block mb-2 text-black">{label}</label>}
        <textarea
            value={value}
            onChange={onChange}
            className={className}
            rows={rows}
            cols={cols}
        />
    </div>

);

interface ICustomButton {
    label: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    disabled?: boolean;
}

export const CustomButton = ({
    label,
    onClick,
    type = 'button',
    className,
    disabled = false,
}: ICustomButton) => (
    <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={className}
    >
        {label}
    </button>
);



interface SelectOption {
    value: string;
    label: string;
}

interface CustomSelectProps {
    label?: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
    options: SelectOption[];
    className?: string;
    disabled?: boolean;
}

export const CustomSelect = ({
    label,
    value,
    onChange,
    options,
    className = 'w-full p-2 border rounded text-black',
    disabled = false
}: CustomSelectProps) => (
    <div>
        {label && <label className="block mb-2 text-black">{label}</label>}
        <select
            value={value}
            onChange={onChange}
            disabled={disabled}
            className={` ${className}`}
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    </div>
);