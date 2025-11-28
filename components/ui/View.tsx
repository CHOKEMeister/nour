import React from 'react';
import { View as RNView, ViewProps } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(RNView);

interface CustomViewProps extends ViewProps {
  className?: string;
  children?: React.ReactNode;
}

export const View: React.FC<CustomViewProps> = ({ className, children, ...props }) => {
  return (
    <StyledView className={className} {...props}>
      {children}
    </StyledView>
  );
};
