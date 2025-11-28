import React from 'react';
import { Text as RNText, TextProps } from 'react-native';
import { styled } from 'nativewind';

const clsx = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(' ');
};

const StyledText = styled(RNText);

interface CustomTextProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'small';
  className?: string;
  children?: React.ReactNode;
}

export const Text: React.FC<CustomTextProps> = ({
  children,
  variant = 'body',
  className,
  ...props
}) => {
  const baseStyles = "text-slate-800 dark:text-slate-100 font-sans";

  const variants = {
    h1: "text-3xl font-bold mb-2",
    h2: "text-xl font-semibold mb-2",
    h3: "text-lg font-medium mb-1",
    body: "text-base",
    caption: "text-sm text-slate-500 dark:text-slate-400",
    small: "text-xs text-slate-400 dark:text-slate-500",
  };

  const classes = clsx(baseStyles, variants[variant], className);

  return (
    <StyledText className={classes} {...props}>
      {children}
    </StyledText>
  );
};
