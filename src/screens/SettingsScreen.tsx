import React from 'react';
import { 
  View, 
  ScrollView, 
  Text,
  StyleSheet,
  Alert 
} from 'react-native';
import { theme } from '../theme/theme';
import { SectionTitle } from '../components/SectionTitle';
import { AppButton } from '../components/AppButton';
import { APP_CONFIG } from '../../config/appConfig';
import { StackNavigationProp } from '@react-navigation/stack';

type SettingsScreenProps = {
  navigation: StackNavigationProp<any>;
};

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const handleReset = () => {
    Alert.alert(
      'Reset Settings',
      'Are you sure you want to reset all settings to default?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Success', 'Settings reset to default');
          }
        }
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView>
        <SectionTitle>App Information</SectionTitle>
        <View style={[styles.section, { 
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border 
        }]}>
          <InfoRow label="App Name" value={APP_CONFIG.appName} />
          <InfoRow label="Version" value={APP_CONFIG.version} />
          <InfoRow label="Theme" value="Dark Mode" />
        </View>

        <SectionTitle>Tax Configuration</SectionTitle>
        <View style={[styles.section, { 
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border 
        }]}>
          {APP_CONFIG.taxRates.map(tax => (
            <View key={tax.id} style={styles.taxRow}>
              <Text style={[styles.taxName, { color: theme.colors.text }]}>
                {tax.name}
              </Text>
              <Text style={[styles.taxRate, { color: theme.colors.textSecondary }]}>
                {tax.rate}%
              </Text>
            </View>
          ))}
          <Text style={[styles.note, { color: theme.colors.textSecondary }]}>
            Tax rates can be modified in config/appConfig.ts
          </Text>
        </View>

        <SectionTitle>Developer Options</SectionTitle>
        <View style={[styles.section, { 
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border 
        }]}>
          <AppButton
            title="Open Developer Panel"
            onPress={() => navigation.navigate('DeveloperPanel')}
            variant="secondary"
          />
        </View>

        <SectionTitle>Danger Zone</SectionTitle>
        <View style={[styles.section, { 
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border 
        }]}>
          <AppButton
            title="Reset All Settings"
            onPress={handleReset}
            variant="danger"
          />
        </View>

        <View style={styles.footer}>
          <Text style={[styles.version, { color: theme.colors.textSecondary }]}>
            FoodPOS v{APP_CONFIG.version}
          </Text>
          <Text style={[styles.copyright, { color: theme.colors.textSecondary }]}>
            © 2025 All Rights Reserved
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.infoRow}>
    <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
      {label}
    </Text>
    <Text style={[styles.infoValue, { color: theme.colors.text }]}>
      {value}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border
  },
  infoLabel: {
    fontSize: 16
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600'
  },
  taxRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border
  },
  taxName: {
    fontSize: 16,
    fontWeight: '500'
  },
  taxRate: {
    fontSize: 16
  },
  note: {
    fontSize: 12,
    marginTop: 12,
    fontStyle: 'italic'
  },
  footer: {
    alignItems: 'center',
    padding: 40
  },
  version: {
    fontSize: 14,
    marginBottom: 4
  },
  copyright: {
    fontSize: 12
  }
});