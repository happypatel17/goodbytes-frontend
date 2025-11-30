import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, shadows } from '../../theme';

export default function ReviewScreen({ route }) {
  const restaurant = route.params?.restaurant;
  const [rating, setRating] = useState(4.8);
  const [note, setNote] = useState('');
  const [receiptAttached, setReceiptAttached] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleAttach = () => setReceiptAttached(true);
  const handleSubmit = () => setSubmitted(true);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>REVIEW</Text>
          <Text style={styles.title}>Verify your visit</Text>
          <Text style={styles.subtitle}>
            {restaurant ? `For ${restaurant.name}` : 'Attach a receipt and leave quick notes.'}
          </Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Overall rating</Text>
          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity key={star} onPress={() => setRating(star)} activeOpacity={0.8}>
                <Ionicons
                  name={rating >= star ? 'star' : 'star-outline'}
                  size={24}
                  color={colors.gold}
                />
              </TouchableOpacity>
            ))}
            <Text style={styles.ratingValue}>{rating.toFixed(1)}</Text>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            placeholder="Service, dishes, vibe…"
            placeholderTextColor={colors.muted}
            multiline
            value={note}
            onChangeText={setNote}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Receipt</Text>
          <TouchableOpacity style={styles.attachButton} onPress={handleAttach} activeOpacity={0.9}>
            <Ionicons name="document-text-outline" size={18} color={colors.text} />
            <Text style={styles.attachText}>
              {receiptAttached ? 'Receipt attached (placeholder)' : 'Attach receipt (front-end only)'}
            </Text>
          </TouchableOpacity>
          <Text style={styles.hint}>Upload flow is mocked until backend storage is ready.</Text>
        </View>

        {!submitted ? (
          <TouchableOpacity style={styles.primary} onPress={handleSubmit} activeOpacity={0.9}>
            <Ionicons name="checkmark-circle-outline" size={18} color={colors.background} />
            <Text style={styles.primaryText}>Submit review</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.success}>
            <Ionicons name="sparkles-outline" size={18} color={colors.accent} />
            <Text style={styles.successText}>Review saved locally. Backend hookup next.</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
    ...shadows.card,
  },
  header: {
    gap: spacing.xs,
  },
  eyebrow: {
    ...typography.label,
    color: colors.gold,
    letterSpacing: 2.5,
  },
  title: {
    ...typography.display,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.muted,
  },
  field: {
    gap: spacing.xs,
  },
  label: {
    ...typography.label,
    color: colors.text,
  },
  input: {
    backgroundColor: colors.elevated,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  multiline: {
    height: 120,
    textAlignVertical: 'top',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  ratingValue: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  attachButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.elevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  attachText: {
    ...typography.body,
    color: colors.text,
  },
  hint: {
    ...typography.label,
    color: colors.muted,
  },
  primary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.gold,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
  },
  primaryText: {
    ...typography.body,
    color: colors.background,
    fontWeight: '700',
  },
  success: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    backgroundColor: '#122025',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  successText: {
    ...typography.body,
    color: colors.accent,
  },
});
