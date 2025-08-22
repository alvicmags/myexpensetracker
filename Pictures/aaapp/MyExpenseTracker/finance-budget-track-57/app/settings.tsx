// app/settings.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import ActionButton from '../components/ActionButton';
import Dropdown from '../components/Dropdown';
import { getAppState } from '../utils/appState';

export default function Settings() {
  const appState = getAppState();

  // UI state (appearance only)
  const [firstName, setFirstName] = useState(appState.userFirstName || '');
  const [currency, setCurrency] = useState(appState.currencyCode || 'PHP'); // default PHP
  const [darkMode, setDarkMode] = useState(false);

  // Stubs (wire later)
  const onSave = () => Alert.alert('Save Changes', 'This will be wired later.');
  const onHowTo = () =>
    Alert.alert('Getting Started', 'Open onboarding / how-to guide (coming soon).');
  const onShare = () =>
    Alert.alert('Share', 'Share with friends (coming soon).');
  const onRate = () =>
    Alert.alert('Rate the App', 'Open store rating (coming soon).');
  const onReset = () =>
    Alert.alert('Reset App', 'This will clear data (to be implemented).');
  const onTerms = () =>
    Alert.alert('Terms of Use', 'Open Terms page (coming soon).');
  const onPrivacy = () =>
    Alert.alert('Privacy Policy', 'Open Privacy page (coming soon).');
  const onAbout = () =>
    Alert.alert('About', 'About this app (coming soon).');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 28 }}>
        <Text style={styles.screenTitle}>Settings</Text>

        {/* 1) Personal Settings */}
        <Section
          title="Personal Settings"
          icon={<Ionicons name="person-circle-outline" size={18} color="#111827" />}
        >
          <Field>
            <Text style={styles.label}>First Name</Text>
            <TextInput
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter your first name"
              style={styles.input}
            />
          </Field>

          <ActionButton
            title="Save Changes"
            backgroundColor="#2563EB"
            onPress={onSave}
            variant="full"
            icon={<Ionicons name="save-outline" size={20} color="#FFF" />}
          />
        </Section>

        {/* 2) App Preferences */}
        <Section
          title="App Preferences"
          icon={<Ionicons name="settings-outline" size={18} color="#111827" />}
        >
          <Field>
            <Dropdown
              label="Default Currency"
              options={['PHP', 'USD', 'EUR', 'SGD', 'JPY']}
              selected={currency}
              onSelect={setCurrency}
            />
          </Field>

          <Row>
            <View style={rowStyles.left}>
              <Ionicons name="moon-outline" size={18} color="#111827" />
              <Text style={styles.rowText}>Dark Mode</Text>
            </View>
            <Switch value={darkMode} onValueChange={setDarkMode} />
          </Row>
        </Section>

        {/* 3) Getting Started (Onboarding) */}
        <Section
          title="Getting Started"
          icon={<Ionicons name="school-outline" size={18} color="#111827" />}
        >
          <ActionButton
            title="How to Use the App"
            backgroundColor="#111827"
            onPress={onHowTo}
            variant="full"
            icon={<Ionicons name="help-circle-outline" size={20} color="#FFF" />}
          />
        </Section>

        {/* 4) Spread the Word */}
        <Section
          title="Spread the Word"
          icon={<Ionicons name="megaphone-outline" size={18} color="#111827" />}
        >
          <ActionButton
            title="Share with Friends"
            backgroundColor="#2563EB"
            onPress={onShare}
            variant="full"
            icon={<Ionicons name="share-social-outline" size={20} color="#FFF" />}
          />
          <ActionButton
            title="Rate the App"
            backgroundColor="#10B981"
            onPress={onRate}
            variant="full"
            icon={<Ionicons name="star-outline" size={20} color="#FFF" />}
          />
        </Section>

        {/* 5) Data Management */}
        <Section
          title="Data Management"
          icon={<Ionicons name="server-outline" size={18} color="#111827" />}
        >
          <ActionButton
            title="Reset App"
            backgroundColor="#DC2626"
            onPress={onReset}
            variant="full"
            icon={<Ionicons name="trash-outline" size={20} color="#FFF" />}
          />
        </Section>

        {/* 6) About (last block) */}
        <Section
          title="About"
          icon={<Ionicons name="information-circle-outline" size={18} color="#111827" />}
        >
          <ListButton
            title="Terms of Use"
            onPress={onTerms}
            icon={<Ionicons name="document-text-outline" size={18} color="#111827" />}
          />
          <ListButton
            title="Privacy Policy"
            onPress={onPrivacy}
            icon={<Ionicons name="shield-checkmark-outline" size={18} color="#111827" />}
          />
          <ListButton
            title="About"
            onPress={onAbout}
            icon={<Ionicons name="information-outline" size={18} color="#111827" />}
          />
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- Decorative subcomponents (UI only) ---------- */

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <View style={sectionStyles.wrap}>
      <View style={sectionStyles.titleRow}>
        {icon ? <View style={{ marginRight: 6 }}>{icon}</View> : null}
        <Text style={sectionStyles.title}>{title}</Text>
      </View>
      <View style={sectionStyles.card}>{children}</View>
    </View>
  );
}

function Field({ children }: { children: React.ReactNode }) {
  return <View style={fieldStyles.box}>{children}</View>;
}

function Row({ children }: { children: React.ReactNode }) {
  return <View style={rowStyles.row}>{children}</View>;
}

function ListButton({
  title,
  onPress,
  icon,
}: {
  title: string;
  onPress: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <View style={listItemStyles.wrap}>
      <View style={listItemStyles.inner} onTouchEnd={onPress}>
        <View style={listItemStyles.left}>
          {icon ? <View style={{ marginRight: 10 }}>{icon}</View> : null}
          <Text style={listItemStyles.text}>{title}</Text>
        </View>
        <Ionicons name="chevron-forward-outline" size={18} color="#9CA3AF" />
      </View>
    </View>
  );
}

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1, padding: 16 },
  screenTitle: { fontSize: 24, fontWeight: '700', color: '#000', marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#6B7280', marginBottom: 8 },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#FFF',
  },
  rowText: { fontSize: 16, color: '#111827' },
});

const sectionStyles = StyleSheet.create({
  wrap: { marginBottom: 18 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, opacity: 0.9 },
  title: { fontSize: 14, fontWeight: '700', color: '#111827' },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
});

const fieldStyles = StyleSheet.create({
  box: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
  },
});

const rowStyles = StyleSheet.create({
  row: {
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});

const listItemStyles = StyleSheet.create({
  wrap: {
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  inner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: { flexDirection: 'row', alignItems: 'center' },
  text: { fontSize: 16, color: '#111827', fontWeight: '500' },
});
