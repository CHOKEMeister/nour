import React from 'react';
import { TouchableOpacity, ActivityIndicator, View } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
import { clsx } from 'clsx';
import { Text } from './Text';

const StyledTouchableOpacity = styled(TouchableOpacity);

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className,
  icon,
}) => {
  const baseStyles = "flex-row items-center justify-center rounded-xl active:opacity-80";

  const variants = {
    primary: "bg-primary text-white",
    secondary: "bg-secondary text-white",
    outline: "border-2 border-primary bg-transparent",
    ghost: "bg-transparent",
  };

  const sizes = {
    sm: "px-3 py-2",
    md: "px-4 py-3",
    lg: "px-6 py-4",
  };

  const textVariants = {
    primary: "text-white font-bold",
    secondary: "text-white font-bold",
    outline: "text-primary font-bold",
    ghost: "text-primary font-medium",
  };

  const containerClasses = clsx(
    baseStyles,
    variants[variant],
    sizes[size],
    disabled && "opacity-50",
    className
  );

  const textClasses = clsx(textVariants[variant], size === 'sm' ? 'text-sm' : 'text-base');

  return (
    <StyledTouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={containerClasses}
    >
      {loading ? (
        <StyledView className="mr-2">
          <ActivityIndicator color={variant === 'primary' || variant === 'secondary' ? 'white' : 'black'} />
        </StyledView>
      ) : (
        <>
          {icon && <StyledView className="mr-2">{icon}</StyledView>}
          <Text className={textClasses}>{title}</Text>
        </>
      )}
    </StyledTouchableOpacity>
  );
};
