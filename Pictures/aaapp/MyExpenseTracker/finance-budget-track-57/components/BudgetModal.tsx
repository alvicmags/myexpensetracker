// components/BudgetModal.tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type BudgetPeriod = 'weekly' | 'monthly';

interface BudgetModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (amount: number, period: BudgetPeriod) => void;
  initialAmount?: number;
  initialPeriod?: BudgetPeriod;
  currencyCode?: string; // e.g., 'PHP'
}

export default function BudgetModal({
  visible,
  onClose,
  onSave,
  initialAmount = 0,
  initialPeriod = 'monthly',
  currencyCode = 'PHP',
}: BudgetModalProps) {
  const [period, setPeriod] = useState<BudgetPeriod>(initialPeriod);
  const [amountText, setAmountText] = useState(
    initialAmount ? String(initialAmount) : ''
  );

  useEffect(() => {
    // reset when opened
    if (visible) {
      setPeriod(initialPeriod);
      setAmountText(initialAmount ? String(initialAmount) : '');
    }
  }, [visible, initialAmount, initialPeriod]);

  const numericAmount = useMemo(() => {
    const n = Number(amountText.replace(/,/g, '.'));
    return Number.isFinite(n) ? n : NaN;
  }, [amountText]);

  const canSave = numericAmount > 0;

  const handleSave = () => {
    if (!canSave) return;
    onSave(numericAmount, period);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        style={styles.overlay}
      >
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Ionicons name="wallet-outline" size={20} color="#111827" />
              <Text style={styles.title}>Set Budget</Text>
            </View>
            <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="close" size={22} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Period chips */}
          <Text style={styles.label}>Period</Text>
          <View style={styles.chipsRow}>
            <Chip
              label="Weekly"
              active={period === 'weekly'}
              onPress={() => setPeriod('weekly')}
            />
            <Chip
              label="Monthly"
              active={period === 'monthly'}
              onPress={() => setPeriod('monthly')}
            />
          </View>

          {/* Amount input */}
          <Text style={[styles.label, { marginTop: 12 }]}>
            Amount ({currencyCode})
          </Text>
          <TextInput
            value={amountText}
            onChangeText={setAmountText}
            placeholder="0.00"
            keyboardType="decimal-pad"
            style={styles.input}
          />

          {/* Actions */}
          <View style={styles.actions}>
            <Action
              label="Save Budget"
              icon="checkmark-circle-outline"
              backgroundColor="#059669"
              textColor="#FFFFFF"
              disabled={!canSave}
              onPress={handleSave}
            />
            <Action
              label="Cancel"
              icon="close-circle-outline"
              backgroundColor="#111827"
              textColor="#FFFFFF"
              onPress={onClose}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/* ----- Small UI helpers ----- */

function Chip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[styles.chip, active ? styles.chipActive : styles.chipIdle]}
    >
      <Text style={[styles.chipText, active ? styles.chipTextActive : styles.chipTextIdle]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function Action({
  label,
  icon,
  backgroundColor,
  textColor,
  onPress,
  disabled,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  backgroundColor: string;
  textColor: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.9}
      style={[
        styles.actionBtn,
        { backgroundColor },
        disabled ? { opacity: 0.6 } : null,
      ]}
    >
      <Ionicons name={icon} size={18} color={textColor} />
      <Text style={[styles.actionText, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
}

/* ----- Styles ----- */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 18, fontWeight: '700', color: '#111827' },

  label: { fontSize: 13, fontWeight: '600', color: '#6B7280', marginBottom: 8 },

  chipsRow: { flexDirection: 'row', gap: 10 },
  chip: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipIdle: { backgroundColor: '#F3F4F6', borderColor: '#E5E7EB' },
  chipActive: { backgroundColor: '#111827', borderColor: '#111827' },
  chipText: { fontSize: 14, fontWeight: '600' },
  chipTextIdle: { color: '#111827' },
  chipTextActive: { color: '#FFFFFF' },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#FFF',
  },

  actions: { marginTop: 16, gap: 10 },
  actionBtn: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  actionText: { fontSize: 16, fontWeight: '700' },
});
