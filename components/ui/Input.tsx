import React from 'react';
import { TextInput, TextInputProps, View } from 'react-native';
import { styled } from 'nativewind';
import { clsx } from 'clsx';
import { Text } from './Text';

const StyledTextInput = styled(TextInput);
const StyledView = styled(View);

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    className?: string;
    containerClassName?: string;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    className,
    containerClassName,
    ...props
}) => {
    const inputClasses = clsx(
        "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-base focus:border-primary focus:ring-2 focus:ring-primary/20",
        error && "border-red-500 focus:border-red-500",
        className
    );

    return (
        <StyledView className={clsx("mb-4", containerClassName)}>
            {label && (
                <Text variant="caption" className="mb-1 ml-1 font-medium text-slate-700 dark:text-slate-300">
                    {label}
                </Text>
            )}
            <StyledTextInput
                placeholderTextColor="#94A3B8"
                className={inputClasses}
                {...props}
            />
            {error && (
                <Text variant="small" className="text-red-500 mt-1 ml-1">
                    {error}
                </Text>
            )}
        </StyledView>
    );
};
