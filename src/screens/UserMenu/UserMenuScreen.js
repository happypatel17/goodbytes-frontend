import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, radius, typography, shadows } from '../../theme';

const savedRestaurants = [
  { name: 'Fiora', area: 'Tribeca', last: 'Yesterday' },
  { name: 'Mizu', area: 'NoHo', last: '2 days ago' },
];

export default function UserMenuScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>PROFILE</Text>
          <Text style={styles.title}>Key dining signals</Text>
          <Text style={styles.subtitle}>Saved spots, preferences, and the friend code you share.</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.cardLabel}>Serena Cole</Text>
              <Text style={styles.meta}>Premium member · NYC</Text>
            </View>
            <TouchableOpacity
              style={styles.iconButton}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Auth')}
            >
              <Ionicons name="lock-open-outline" size={18} color={colors.text} />
            </TouchableOpacity>
          </View>
          <View style={styles.rowActions}>
            <Pill icon="shield-checkmark-outline" label="Receipt check enabled" tone="accent" />
            <Pill icon="eye-outline" label="Display: serif + gold" />
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>Saved restaurants</Text>
            <TouchableOpacity style={styles.textButton} activeOpacity={0.9}>
              <Text style={styles.link}>See all</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.list}>
            {savedRestaurants.map((item) => (
              <View key={item.name} style={styles.listItem}>
                <View>
                  <Text style={styles.itemTitle}>{item.name}</Text>
                  <Text style={styles.itemNote}>{item.area}</Text>
                </View>
                <Text style={styles.meta}>Visited {item.last}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.cardHint}>Upload a receipt to add credibility to your review.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Display preferences</Text>
          <View style={styles.preferenceRow}>
            <Text style={styles.prefText}>Theme</Text>
            <Text style={styles.prefValue}>Midnight + Gold</Text>
          </View>
          <View style={styles.preferenceRow}>
            <Text style={styles.prefText}>Font</Text>
            <Text style={styles.prefValue}>Georgia + System</Text>
          </View>
          <View style={styles.preferenceRow}>
            <Text style={styles.prefText}>Map layer</Text>
            <Text style={styles.prefValue}>Minimal with POI off</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Pill({ icon, label, tone = 'default' }) {
  const toneColor = tone === 'accent' ? colors.accent : colors.gold;
  return (
    <View style={[styles.pill, { borderColor: toneColor }]}>
      <Ionicons name={icon} size={14} color={toneColor} />
      <Text style={[styles.pillText, { color: toneColor }]}>{label}</Text>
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
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
    gap: spacing.sm,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLabel: {
    ...typography.title,
    color: colors.text,
  },
  meta: {
    ...typography.label,
    color: colors.muted,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.elevated,
  },
  rowActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    backgroundColor: colors.elevated,
  },
  pillText: {
    ...typography.label,
  },
  textButton: {
    padding: spacing.xs,
  },
  link: {
    ...typography.body,
    color: colors.champagne,
  },
  list: {
    gap: spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  itemTitle: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  itemNote: {
    ...typography.body,
    color: colors.muted,
  },
  cardHint: {
    ...typography.body,
    color: colors.muted,
  },
  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  prefText: {
    ...typography.body,
    color: colors.text,
  },
  prefValue: {
    ...typography.body,
    color: colors.gold,
  },
});
