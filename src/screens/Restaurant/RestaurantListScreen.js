import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { restaurants } from '../../data/restaurants';
import { colors, spacing, radius, typography, shadows } from '../../theme';

const cuisineFilters = ['Any', 'Italian', 'Japanese', 'American', 'Mediterranean'];
const sortOptions = ['Rating', 'Distance', 'Price'];

export default function RestaurantListScreen({ navigation }) {
  const [cuisine, setCuisine] = useState('Any');
  const [sortBy, setSortBy] = useState('Rating');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filtered = useMemo(() => {
    let list = restaurants;
    if (cuisine !== 'Any') list = list.filter((r) => r.cuisine === cuisine);
    if (verifiedOnly) list = list.filter((r) => r.verified);
    return [...list].sort((a, b) => {
      if (sortBy === 'Rating') return b.rating - a.rating;
      if (sortBy === 'Distance') return a.distance - b.distance;
      if (sortBy === 'Price') return (a.price.length || 0) - (b.price.length || 0);
      return 0;
    });
  }, [cuisine, sortBy, verifiedOnly]);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>RESTAURANTS</Text>
          <Text style={styles.title}>Browse NYC spots</Text>
          <Text style={styles.subtitle}>Filtered by verification, distance, and cuisine. Tap to view and review.</Text>
        </View>

        <View style={styles.mapCard}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 40.7208,
              longitude: -74.0006,
              latitudeDelta: 0.07,
              longitudeDelta: 0.07,
            }}
            customMapStyle={mapStyle}
            scrollEnabled
            zoomEnabled
          >
            {filtered.map((r, idx) => (
              <Marker
                key={r.id}
                coordinate={{
                  latitude: 40.72 + idx * 0.005,
                  longitude: -74.0006 + idx * 0.005,
                }}
                title={r.name}
                description={`${r.area} · ${r.cuisine}`}
                pinColor={r.verified ? colors.gold : colors.accent}
              />
            ))}
          </MapView>
          <View style={styles.mapOverlay}>
            <View style={styles.filterRow}>
              <Toggle
                active={verifiedOnly}
                label="Verified only"
                onPress={() => setVerifiedOnly((v) => !v)}
              />
              <Dropdown label="Cuisine" options={cuisineFilters} value={cuisine} onChange={setCuisine} />
              <Dropdown label="Sort" options={sortOptions} value={sortBy} onChange={setSortBy} />
            </View>
          </View>
        </View>

        <View style={styles.list}>
          {filtered.map((r) => (
            <TouchableOpacity
              key={r.id}
              style={styles.card}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Restaurant', { restaurant: r })}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{r.name}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{r.price}</Text>
                </View>
              </View>
              <Text style={styles.meta}>{r.area} · {r.cuisine}</Text>
              <Text style={styles.tags}>{r.tags}</Text>
              <View style={styles.row}>
                <Ionicons name="star" size={14} color={colors.gold} />
                <Text style={styles.metaStrong}>{r.rating}</Text>
                <View style={styles.spacer} />
                <Ionicons name="navigate-outline" size={14} color={colors.muted} />
                <Text style={styles.meta}>{r.eta}</Text>
              </View>
              <View style={styles.row}>
                {r.verified ? (
                  <VerifiedPill label="Receipt verified reviews" />
                ) : (
                  <VerifiedPill label="Awaiting verification" muted />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Toggle({ active, label, onPress }) {
  return (
    <TouchableOpacity style={[styles.toggle, active && styles.toggleActive]} onPress={onPress} activeOpacity={0.9}>
      <Ionicons name={active ? 'shield-checkmark' : 'shield-outline'} size={16} color={active ? colors.background : colors.text} />
      <Text style={[styles.toggleText, active && styles.toggleTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

function Dropdown({ label, options, value, onChange }) {
  return (
    <View style={styles.dropdown}>
      <Text style={styles.dropdownLabel}>{label}</Text>
      <View style={styles.dropdownOptions}>
        {options.map((opt) => (
          <TouchableOpacity
            key={opt}
            onPress={() => onChange(opt)}
            style={[styles.dropdownChip, value === opt && styles.dropdownChipActive]}
            activeOpacity={0.9}
          >
            <Text style={[styles.dropdownText, value === opt && styles.dropdownTextActive]}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function VerifiedPill({ label, muted = false }) {
  return (
    <View style={[styles.verified, muted && styles.verifiedMuted]}>
      <Ionicons name="receipt-outline" size={14} color={muted ? colors.muted : colors.gold} />
      <Text style={[styles.verifiedText, muted && styles.verifiedTextMuted]}>{label}</Text>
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
  mapCard: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.elevated,
    ...shadows.soft,
    borderWidth: 1,
    borderColor: colors.border,
  },
  map: {
    height: 220,
  },
  mapOverlay: {
    padding: spacing.md,
    backgroundColor: 'rgba(11,13,16,0.85)',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  toggleActive: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  toggleText: {
    ...typography.label,
    color: colors.text,
  },
  toggleTextActive: {
    color: colors.background,
  },
  dropdown: {
    flex: 1,
    gap: spacing.xs,
  },
  dropdownLabel: {
    ...typography.label,
    color: colors.muted,
  },
  dropdownOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  dropdownChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  dropdownChipActive: {
    borderColor: colors.gold,
    backgroundColor: '#151924',
  },
  dropdownText: {
    ...typography.label,
    color: colors.text,
  },
  dropdownTextActive: {
    color: colors.gold,
  },
  list: {
    gap: spacing.sm,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
    gap: spacing.xs,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    ...typography.title,
    color: colors.text,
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
  },
  metaStrong: {
    ...typography.body,
    color: colors.text,
  },
  tags: {
    ...typography.body,
    color: colors.text,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  spacer: {
    flex: 1,
  },
  verified: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.gold,
    backgroundColor: '#151924',
  },
  verifiedMuted: {
    borderColor: colors.border,
    backgroundColor: colors.elevated,
  },
  verifiedText: {
    ...typography.label,
    color: colors.gold,
  },
  verifiedTextMuted: {
    color: colors.muted,
  },
});

const mapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#0b0d10' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#9CA3AF' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0b0d10' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1C202A' }] },
  { featureType: 'water', stylers: [{ color: '#10131a' }] },
];
