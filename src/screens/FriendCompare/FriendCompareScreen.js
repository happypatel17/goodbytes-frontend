import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, shadows } from '../../theme';

const friends = [
  { name: 'Ava', status: 'online' },
  { name: 'Noah', status: 'offline' },
  { name: 'Jordan', status: 'online' },
];

const picks = ['Fiora', 'Mizu', 'Atlas Lounge'];

export default function FriendCompareScreen() {
  const [selectedFriends, setSelectedFriends] = useState(['Ava']);
  const [selectedPick, setSelectedPick] = useState(picks[0]);
  const [sent, setSent] = useState(false);

  const toggleFriend = (name) => {
    setSelectedFriends((prev) =>
      prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name]
    );
  };

  const handleSend = () => setSent(true);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>SHARED COMPARE</Text>
          <Text style={styles.title}>Invite friends to rank with you</Text>
          <Text style={styles.subtitle}>Choose friends, pick restaurants, and send a joint ranking request.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Friends</Text>
          <View style={styles.rowActions}>
            {friends.map((friend) => (
              <TouchableOpacity
                key={friend.name}
                style={[styles.friendChip, selectedFriends.includes(friend.name) && styles.friendChipActive]}
                onPress={() => toggleFriend(friend.name)}
                activeOpacity={0.9}
              >
                <View style={[styles.statusDot, friend.status === 'online' ? styles.online : styles.offline]} />
                <Text style={styles.friendText}>{friend.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Pick restaurants to compare</Text>
          <View style={styles.rowActions}>
            {picks.map((pick) => (
              <TouchableOpacity
                key={pick}
                style={[styles.pickChip, selectedPick === pick && styles.pickChipActive]}
                onPress={() => setSelectedPick(pick)}
                activeOpacity={0.9}
              >
                <Text style={styles.pickText}>{pick}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.primary} onPress={handleSend} activeOpacity={0.9}>
          <Ionicons name="send-outline" size={18} color={colors.background} />
          <Text style={styles.primaryText}>Send compare request</Text>
        </TouchableOpacity>

        {sent && (
          <View style={styles.success}>
            <Ionicons name="sparkles-outline" size={18} color={colors.accent} />
            <Text style={styles.successText}>
              Request sent to {selectedFriends.join(', ')} for {selectedPick}. Waiting on their rankings.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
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
  cardLabel: {
    ...typography.title,
    color: colors.text,
  },
  rowActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  friendChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.elevated,
  },
  friendChipActive: {
    borderColor: colors.gold,
    backgroundColor: '#151924',
  },
  friendText: {
    ...typography.body,
    color: colors.text,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
  },
  online: {
    backgroundColor: colors.accent,
  },
  offline: {
    backgroundColor: colors.muted,
  },
  pickChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.elevated,
  },
  pickChipActive: {
    borderColor: colors.gold,
    backgroundColor: '#151924',
  },
  pickText: {
    ...typography.body,
    color: colors.text,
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
