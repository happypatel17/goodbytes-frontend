import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker } from 'react-native-maps';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, radius, typography, shadows } from '../../theme';
import { goldGlow } from '../../styles/glow';
import { restaurants } from '../../data/restaurants';

const actions = [
  { label: 'Search Nearby', icon: 'location-outline', detail: 'Map + filters' },
  { label: 'Upload Receipt', icon: 'document-text-outline', detail: 'Verify visit' },
  { label: 'Invite Friends', icon: 'people-outline', detail: 'Share your code' },
];

const timeline = [
  {
    title: 'Today',
    bullets: ['Map of NYC with radius search', 'Curated cards + CTA to view restaurant'],
  },
  {
    title: 'This Week',
    bullets: ['Side-by-side compare', 'Friend invites + accept/decline', 'Upload receipt to verify review'],
  },
  {
    title: 'Early Next',
    bullets: ['AI concierge for picks', 'Profile, saved spots, display tweaks'],
  },
];

export default function HomeScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  const [radiusChoice, setRadiusChoice] = useState('2 mi');
  const [cuisine, setCuisine] = useState('Any');

  const filtered = useMemo(() => {
    const maxRadius = parseFloat(radiusChoice);
    return restaurants.filter((h) => {
      const matchesSearch =
        h.name.toLowerCase().includes(search.toLowerCase()) ||
        h.area.toLowerCase().includes(search.toLowerCase());
      const matchesCuisine = cuisine === 'Any' || h.cuisine === cuisine;
      const distance = parseFloat(h.eta);
      const withinRadius = Number.isFinite(distance) ? distance <= maxRadius : true;
      return matchesSearch && matchesCuisine && withinRadius;
    });
  }, [search, cuisine, radiusChoice]);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>GOODBYTES</Text>
          <Text style={styles.title}>Curated dining for you + your circle</Text>
          <Text style={styles.subtitle}>NYC map, receipts, friends, and AI concierge — all in one place.</Text>
        </View>

        <View style={styles.mapCard}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 40.7208,
              longitude: -74.0006,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
              }}
              customMapStyle={mapStyle}
              scrollEnabled={false}
              zoomEnabled={false}
            >
            {restaurants.slice(0, 3).map((r, idx) => (
              <Marker
                key={r.id}
                coordinate={{
                  latitude: 40.72 + idx * 0.005,
                  longitude: -74.0006 + idx * 0.005,
                }}
                title={r.name}
                description={`${r.area} · ${r.cuisine}`}
                pinColor={colors.gold}
              />
            ))}
            </MapView>
            <View style={styles.mapOverlay}>
              <Text style={styles.mapTitle}>NYC / Tribeca Focus</Text>
              <Text style={styles.mapMeta}>Showing within {radiusChoice} · Luxury filters applied</Text>
            </View>
        </View>

        <View style={styles.filters}>
          <View style={styles.searchField}>
            <Ionicons name="search" size={18} color={colors.muted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search Tribeca, NoHo, or spot name"
              placeholderTextColor={colors.muted}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <View style={styles.chipRow}>
            {['1 mi', '2 mi', '5 mi'].map((item) => (
              <FilterChip key={item} active={radiusChoice === item} label={item} onPress={() => setRadiusChoice(item)} />
            ))}
            {['Any', 'Italian', 'Japanese', 'American'].map((item) => (
              <FilterChip key={item} active={cuisine === item} label={item} onPress={() => setCuisine(item)} />
            ))}
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Instant actions</Text>
          <Text style={styles.sectionMeta}>Map, verify, or invite in one tap</Text>
        </View>
        <View style={styles.actionRow}>
          {actions.map((action) => (
            <TouchableOpacity
              key={action.label}
              style={styles.actionCard}
              activeOpacity={0.9}
              onPress={() => {
                if (action.label === 'Upload Receipt') navigation.navigate('Review');
                if (action.label === 'Invite Friends') navigation.navigate('Friends');
                if (action.label === 'Search Nearby') navigation.navigate('Restaurants');
              }}
            >
              <View style={styles.iconBadge}>
                <Ionicons name={action.icon} size={20} color={colors.text} />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
              <Text style={styles.actionDetail}>{action.detail}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tonight&apos;s curation</Text>
          <View style={styles.cardGrid}>
            {filtered.map((item) => (
              <TouchableOpacity
                key={item.name}
                style={styles.featureCard}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('Restaurant', { restaurant: item })}
              >
                <View style={styles.featureHeader}>
                  <Text style={styles.featureName}>{item.name}</Text>
                  <Text style={styles.featureEta}>{item.eta}</Text>
                </View>
                <View style={styles.featureMetaRow}>
                  <Text style={styles.featureArea}>{item.area}</Text>
                  <View style={styles.featureBadge}>
                    <Ionicons name="star" size={12} color={colors.gold} />
                    <Text style={styles.featureBadgeText}>{item.rating}</Text>
                  </View>
                  <View style={styles.featureBadge}>
                    <Text style={styles.featureBadgeText}>{item.price}</Text>
                  </View>
                </View>
                <Text style={styles.featureTags}>{item.tags}</Text>
                <View style={styles.pill}>
                  <Ionicons name="sparkles-outline" color={colors.gold} size={14} />
                  <Text style={styles.pillText}>Verify with receipt</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Roadmap inside the app</Text>
          {timeline.map((slot) => (
            <View key={slot.title} style={styles.timelineCard}>
              <View style={styles.timelineHeader}>
                <View style={styles.timelineDot} />
                <Text style={styles.timelineTitle}>{slot.title}</Text>
              </View>
              {slot.bullets.map((line) => (
                <Text key={line} style={styles.timelineItem}>
                  • {line}
                </Text>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  filters: {
    gap: spacing.sm,
    backgroundColor: colors.elevated,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  searchField: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.elevated,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  searchInput: {
    flex: 1,
    color: colors.text,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
    gap: spacing.lg,
  },
  hero: {
    gap: spacing.sm,
  },
  eyebrow: {
    ...typography.label,
    color: colors.gold,
    letterSpacing: 3,
  },
  title: {
    ...typography.display,
    color: colors.text,
    lineHeight: 34,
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
    borderColor: '#1F2532',
  },
  map: {
    height: 240,
  },
  mapOverlay: {
    padding: spacing.md,
    backgroundColor: 'rgba(11,13,16,0.85)',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  mapTitle: {
    ...typography.title,
    color: colors.text,
  },
  mapMeta: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.xs,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'space-between',
    alignItems: 'stretch',
  },
  actionCard: {
    flex: 1,
    minHeight: 120,
    maxHeight: 140,
    justifyContent: 'center',
    alignItems: 'flex-start',
    backgroundColor: colors.elevated,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'column',
    gap: spacing.sm,
    ...goldGlow,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionText: {
    flex: 1,
    gap: spacing.xs / 2,
  },
  actionLabel: {
    ...typography.body,
    color: colors.text,
    fontSize: 15,
    marginTop: spacing.sm / 2,
    fontWeight: '600',
  },
  actionDetail: {
    ...typography.label,
    color: colors.muted,
    marginTop: spacing.xs / 2,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.title,
    color: colors.text,
  },
  sectionHeader: {
    gap: spacing.xs / 2,
  },
  sectionMeta: {
    ...typography.body,
    color: colors.muted,
  },
  cardGrid: {
    gap: spacing.sm,
  },
  featureCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  featureHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  featureName: {
    ...typography.title,
    color: colors.text,
  },
  featureEta: {
    ...typography.label,
    color: colors.gold,
  },
  featureArea: {
    ...typography.body,
    color: colors.muted,
  },
  featureMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  featureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs / 2,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 1.2,
    backgroundColor: colors.elevated,
  },
  featureBadgeText: {
    ...typography.label,
    color: colors.text,
  },
  featureTags: {
    ...typography.body,
    color: colors.text,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.elevated,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pillText: {
    ...typography.label,
    color: colors.gold,
  },
  timelineCard: {
    backgroundColor: colors.elevated,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.gold,
  },
  timelineTitle: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  timelineItem: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.xs / 2,
  },
});

function FilterChip({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[
        {
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.xs,
          borderRadius: radius.pill,
          borderWidth: 1,
          borderColor: active ? colors.gold : colors.border,
          backgroundColor: active ? '#151924' : colors.elevated,
        },
      ]}
    >
      <Text
        style={{
          ...typography.label,
          color: active ? colors.text : colors.muted,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const mapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#0b0d10' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#9CA3AF' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0b0d10' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1C202A' }] },
  { featureType: 'water', stylers: [{ color: '#10131a' }] },
];
