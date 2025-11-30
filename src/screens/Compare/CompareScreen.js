import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, radius, typography, shadows } from '../../theme';
import { restaurants } from '../../data/restaurants';

export default function CompareScreen() {
  const [left, setLeft] = useState(restaurants[0]);
  const [right, setRight] = useState(restaurants[1]);
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>COMPARE</Text>
          <Text style={styles.title}>Two restaurants, side by side</Text>
          <Text style={styles.subtitle}>Swap picks, view ratings, and align with friends before you book.</Text>
        </View>

        <View style={styles.selectorRow}>
          <View style={styles.selector}>
            <Text style={styles.selectorLabel}>Left card</Text>
            {restaurants.map((item) => (
              <Chip key={item.name} active={item.name === left.name} onPress={() => setLeft(item)} label={item.name} />
            ))}
          </View>
          <View style={styles.selector}>
            <Text style={styles.selectorLabel}>Right card</Text>
            {restaurants.map((item) => (
              <Chip key={item.name} active={item.name === right.name} onPress={() => setRight(item)} label={item.name} />
            ))}
          </View>
        </View>

        <View style={styles.compareRow}>
          <ComparisonCard data={left} />
          <ComparisonCard data={right} />
        </View>

        <View style={styles.footerCard}>
          <View style={styles.footerHeader}>
            <Ionicons name="sparkles-outline" size={18} color={colors.gold} />
            <Text style={styles.footerTitle}>Coming next</Text>
          </View>
          <Text style={styles.footerLine}>• Swipe gesture to swap cards on mobile</Text>
          <Text style={styles.footerLine}>• Invite a friend to annotate the same comparison</Text>
          <Text style={styles.footerLine}>• AI concierge to break ties by vibe/price</Text>
          <TouchableOpacity
            style={styles.primary}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('FriendCompare')}
          >
            <Ionicons name="send-outline" size={16} color={colors.background} />
            <Text style={styles.primaryText}>Invite friends to compare</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Chip({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[styles.chip, active && styles.chipActive]}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

function ComparisonCard({ data }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.cardTitle}>{data.name}</Text>
          <Text style={styles.cardSubtitle}>{data.area}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{data.price}</Text>
        </View>
      </View>

      <Text style={styles.meta}>{data.cuisine}</Text>
      <Text style={styles.meta}>{data.vibe}</Text>

      <View style={styles.ratingRow}>
        <Ionicons name="star" color={colors.gold} size={16} />
        <Text style={styles.ratingText}>{data.rating}</Text>
        <View style={styles.divider} />
        <Ionicons name="shield-checkmark-outline" color={colors.accent} size={16} />
        <Text style={styles.meta}>Receipt check ready</Text>
      </View>

      <View style={styles.highlightList}>
        {data.highlights.map((line) => (
          <View key={line} style={styles.highlightItem}>
            <View style={styles.dot} />
            <Text style={styles.highlightText}>{line}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
    gap: spacing.lg,
  },
  header: {
    gap: spacing.sm,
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
    lineHeight: 22,
  },
  selectorRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  selector: {
    flex: 1,
    backgroundColor: colors.elevated,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectorLabel: {
    ...typography.label,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  chip: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.xs,
  },
  chipActive: {
    borderColor: colors.gold,
    backgroundColor: '#151924',
  },
  chipText: {
    ...typography.body,
    color: colors.muted,
  },
  chipTextActive: {
    color: colors.text,
  },
  compareRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  cardTitle: {
    ...typography.title,
    color: colors.text,
  },
  cardSubtitle: {
    ...typography.body,
    color: colors.muted,
  },
  badge: {
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.gold,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs / 1.5,
  },
  badgeText: {
    ...typography.label,
    color: colors.gold,
  },
  meta: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  ratingText: {
    ...typography.body,
    color: colors.text,
  },
  divider: {
    flex: 1,
  },
  highlightList: {
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.gold,
  },
  highlightText: {
    ...typography.body,
    color: colors.text,
  },
  footerCard: {
    backgroundColor: colors.elevated,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  footerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  footerTitle: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  footerLine: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.xs / 2,
  },
  primary: {
    marginTop: spacing.sm,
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
});
