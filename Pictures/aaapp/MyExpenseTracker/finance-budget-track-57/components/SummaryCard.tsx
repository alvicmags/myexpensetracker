import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface SummaryCardProps {
  title: string;
  amount: string;
  backgroundColor: string;
  iconName: keyof typeof MaterialIcons.glyphMap;
  iconColor: string;
}

export default function SummaryCard({ 
  title, 
  amount, 
  backgroundColor, 
  iconName, 
  iconColor 
}: SummaryCardProps) {
  return (
    <View style={[styles.card, { backgroundColor }]}>
      <View style={styles.header}>
        <MaterialIcons name={iconName} size={20} color={iconColor} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.amount}>{amount}</Text>
    </View>
  );
}

// components/SummaryCard.tsx
const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 150,
    maxWidth: 200,
    height: 80,
    borderRadius: 12,
    padding: 12,
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
    color: '#333',
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
});
