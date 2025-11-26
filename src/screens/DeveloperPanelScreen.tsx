import React, { useState } from 'react';
import { 
  View, 
  ScrollView, 
  Text, 
  StyleSheet,
  Alert 
} from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { SectionTitle } from '../components/SectionTitle';
import { AppInput } from '../components/AppInput';
import { AppButton } from '../components/AppButton';
import { APP_CONFIG } from '../../config/appConfig';

export const DeveloperPanelScreen = ({ navigation }) => {
  const { theme, updateCustomColors } = useAppTheme();
  const { appConfig, updateAppConfig } = useApp();
  const [config, setConfig] = useState({
    appName: appConfig?.appName || APP_CONFIG.appName,
    primaryColor: theme.colors.primary,
    secondaryColor: theme.colors.secondary,
    logo: appConfig?.logo || '',
    appIcon: appConfig?.appIcon || ''
  });

  const handleUpdate = (key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    try {
      await updateAppConfig({
        appName: config.appName,
        logo: config.logo,
        appIcon: config.appIcon
      });

      await updateCustomColors({
        primary: config.primaryColor,
        secondary: config.secondaryColor
      });

      Alert.alert('Success', 'White-label configuration saved successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to save configuration');
    }
  };

  const handleExportConfig = () => {
    const exportData = JSON.stringify(config, null, 2);
    Alert.alert('Configuration Export', exportData);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Developer Panel" onBack={() => navigation.goBack()} />
      
      <ScrollView style={styles.content}>
        <Text style={[styles.warning, { 
          backgroundColor: theme.colors.warning + '20',
          color: theme.colors.text 
        }]}>
          ⚠️ Developer Mode: Changes here will affect the app's appearance and branding
        </Text>

        <SectionTitle>App Identity</SectionTitle>
        <View style={[styles.section, { 
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border 
        }]}>
          <AppInput
            label="App Name"
            value={config.appName}
            onChangeText={(text) => handleUpdate('appName', text)}
            placeholder="FoodPOS"
          />

          <AppInput
            label="Logo URL"
            value={config.logo}
            onChangeText={(text) => handleUpdate('logo', text)}
            placeholder="https://example.com/logo.png"
          />

          <AppInput
            label="App Icon URL"
            value={config.appIcon}
            onChangeText={(text) => handleUpdate('appIcon', text)}
            placeholder="https://example.com/icon.png"
          />
        </View>

        <SectionTitle>Theme Configuration</SectionTitle>
        <View style={[styles.section, { 
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border 
        }]}>
          <AppInput
            label="Primary Color (Hex)"
            value={config.primaryColor}
            onChangeText={(text) => handleUpdate('primaryColor', text)}
            placeholder="#6366f1"
          />
          <View style={[styles.colorPreview, { backgroundColor: config.primaryColor }]} />

          <AppInput
            label="Secondary Color (Hex)"
            value={config.secondaryColor}
            onChangeText={(text) => handleUpdate('secondaryColor', text)}
            placeholder="#8b5cf6"
          />
          <View style={[styles.colorPreview, { backgroundColor: config.secondaryColor }]} />
        </View>

        <SectionTitle>Preview</SectionTitle>
        <View style={[styles.preview, { 
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border 
        }]}>
          <Text style={[styles.previewTitle, { color: theme.colors.text }]}>
            {config.appName}
          </Text>
          <View style={[styles.previewButton, { backgroundColor: config.primaryColor }]}>
            <Text style={styles.previewButtonText}>Primary Button</Text>
          </View>
          <View style={[styles.previewButton, { backgroundColor: config.secondaryColor }]}>
            <Text style={styles.previewButtonText}>Secondary Button</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <AppButton
            title="Save Configuration"
            onPress={handleSave}
            style={styles.actionButton}
          />
          <AppButton
            title="Export Config JSON"
            onPress={handleExportConfig}
            variant="secondary"
            style={styles.actionButton}
          />
        </View>

        <View style={styles.info}>
          <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
            This panel allows you to customize the app's branding. Changes are saved locally 
            and will persist across app restarts. For production deployments, update the 
            config/appConfig.js file directly.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    flex: 1
  },
  warning: {
    margin: 16,
    padding: 12,
    borderRadius: 8,
    fontSize: 14
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1
  },
  colorPreview: {
    height: 50,
    borderRadius: 8,
    marginBottom: 16,
    marginTop: 8
  },
  preview: {
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center'
  },
  previewTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20
  },
  previewButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginVertical: 8,
    width: '100%',
    alignItems: 'center'
  },
  previewButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600'
  },
  actions: {
    padding: 16,
    gap: 12
  },
  actionButton: {
    marginBottom: 0
  },
  info: {
    padding: 16,
    paddingBottom: 40
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center'
  }
});