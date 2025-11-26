import React from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  StyleSheet,
  KeyboardTypeOptions,
  TextInputProps 
} from 'react-native';
import { theme } from '../theme/theme';

interface AppInputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  error?: string | null;
  touched?: boolean;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
}

export const AppInput: React.FC<AppInputProps> = ({ 
  label,
  value,
  onChangeText,
  onBlur,
  error,
  touched,
  placeholder,
  keyboardType = 'default',
  multiline = false,
  ...props
}) => {
  const showError = error && touched;
  
  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: theme.colors.text }]}>
          {label}
        </Text>
      )}
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.colors.surface,
            borderColor: showError ? theme.colors.error : theme.colors.border,
            color: theme.colors.text
          },
          multiline && styles.multiline
        ]}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        keyboardType={keyboardType}
        multiline={multiline}
        {...props}
      />
      {showError && (
        <Text style={[styles.error, { color: theme.colors.error }]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16
  },
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top'
  },
  error: {
    fontSize: 12,
    marginTop: 4
  }
});