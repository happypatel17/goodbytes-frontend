import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, shadows } from '../../theme';
import { restaurants } from '../../data/restaurants';

export default function RestaurantScreen({ route, navigation }) {
  const passed = route.params?.restaurant;
  const restaurant = passed || restaurants[0];

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>RESTAURANT</Text>
          <Text style={styles.title}>{restaurant.name}</Text>
          <Text style={styles.subtitle}>{restaurant.area} · {restaurant.cuisine}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.meta}>Price</Text>
              <Text style={styles.value}>{restaurant.price}</Text>
            </View>
            <View>
              <Text style={styles.meta}>Rating</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={16} color={colors.gold} />
                <Text style={styles.value}>{restaurant.rating}</Text>
              </View>
            </View>
            <View>
              <Text style={styles.meta}>Distance</Text>
              <Text style={styles.value}>{restaurant.eta || `${restaurant.distance} mi`}</Text>
            </View>
          </View>
          <View style={styles.tagsRow}>
            <Tag label={restaurant.vibe || 'Signature vibe'} />
            <Tag label={restaurant.tags} />
            {restaurant.verified ? <Tag label="Receipt verified" /> : <Tag label="Awaiting verification" />}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Highlights</Text>
          {restaurant.highlights?.map((line) => (
            <View key={line} style={styles.listItem}>
              <View style={styles.dot} />
              <Text style={styles.listText}>{line}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Actions</Text>
          <TouchableOpacity
            style={styles.action}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('Review', { restaurant })}
          >
            <Ionicons name="document-text-outline" size={18} color={colors.text} />
            <Text style={styles.actionText}>Upload receipt + write review</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.muted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.action}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('Compare')}
          >
            <Ionicons name="swap-horizontal-outline" size={18} color={colors.text} />
            <Text style={styles.actionText}>Compare with another spot</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.muted} />
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Reviews (sample)</Text>
          <ReviewBubble
            name="Ava"
            note="Chef’s tasting was paced perfectly. Sommelier made the night."
          />
          <ReviewBubble
            name="Jordan"
            note="Receipt verified. Quiet corner table worked for business chat."
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Tag({ label }) {
  return (
    <View style={styles.tag}>
      <Text style={styles.tagText}>{label}</Text>
    </View>
  );
}

function ReviewBubble({ name, note }) {
  return (
    <View style={styles.review}>
      <View style={styles.reviewHeader}>
        <Ionicons name="shield-checkmark-outline" size={14} color={colors.accent} />
        <Text style={styles.reviewName}>{name}</Text>
      </View>
      <Text style={styles.reviewText}>{note}</Text>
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
  hero: {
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
  },
  meta: {
    ...typography.label,
    color: colors.muted,
  },
  value: {
    ...typography.title,
    color: colors.text,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.elevated,
  },
  tagText: {
    ...typography.label,
    color: colors.text,
  },
  cardTitle: {
    ...typography.title,
    color: colors.text,
  },
  listItem: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.gold,
    marginTop: spacing.xs,
  },
  listText: {
    ...typography.body,
    color: colors.text,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.elevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionText: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
  review: {
    backgroundColor: colors.elevated,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  reviewName: {
    ...typography.label,
    color: colors.text,
  },
  reviewText: {
    ...typography.body,
    color: colors.muted,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
