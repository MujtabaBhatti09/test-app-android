import React, { ReactNode } from 'react';
import { Text, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

interface SectionTitleProps {
  children: ReactNode;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ children }) => {
  return (
    <Text style={[styles.title, { color: theme.colors.text }]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 12,
    marginHorizontal: 16
  }
});