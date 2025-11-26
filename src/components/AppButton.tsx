import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  ActivityIndicator,
  ViewStyle 
} from 'react-native';
import { theme } from '../theme/theme';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export const AppButton: React.FC<AppButtonProps> = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  loading = false,
  disabled = false,
  style 
}) => {
  const getButtonStyle = (): ViewStyle => {
    if (disabled || loading) {
      return { backgroundColor: theme.colors.disabled };
    }
    if (variant === 'secondary') {
      return { 
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: theme.colors.primary 
      };
    }
    if (variant === 'danger') {
      return { backgroundColor: theme.colors.error };
    }
    return { backgroundColor: theme.colors.primary };
  };

  const getTextColor = (): string => {
    if (variant === 'secondary') {
      return theme.colors.primary;
    }
    return '#ffffff';
  };

  return (
    <TouchableOpacity
      style={[styles.button, getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color="#ffffff" />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48
  },
  text: {
    fontSize: 16,
    fontWeight: '600'
  }
});