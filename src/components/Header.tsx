import React, { ReactNode } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

interface HeaderProps {
  title: string;
  onBack?: () => void;
  rightAction?: ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, onBack, rightAction }) => {
  return (
    <View style={[styles.container, { 
      backgroundColor: theme.colors.surface,
      borderBottomColor: theme.colors.border 
    }]}>
      {onBack && (
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={[styles.backText, { color: theme.colors.primary }]}>←</Text>
        </TouchableOpacity>
      )}
      <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      {rightAction && <View style={styles.rightAction}>{rightAction}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1
  },
  backButton: {
    marginRight: 12
  },
  backText: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    flex: 1
  },
  rightAction: {
    marginLeft: 12
  }
});