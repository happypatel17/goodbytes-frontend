import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, radius, typography, shadows } from '../../theme';

const invites = [
  { name: 'Ava Chen', status: 'pending', note: 'Compare sushi spots tonight' },
  { name: 'Noah Patel', status: 'accepted', note: 'Brunch this weekend' },
];

const friends = ['Max', 'Layla', 'Jordan'];

export default function FriendMenuScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>FRIENDS</Text>
          <Text style={styles.title}>Invite, accept, and compare together</Text>
          <Text style={styles.subtitle}>Share your code, accept requests, and keep track of shared curations.</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>Your friend code</Text>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.85}>
              <Ionicons name="copy-outline" size={18} color={colors.text} />
            </TouchableOpacity>
          </View>
          <Text style={styles.friendCode}>GB-7814</Text>
          <Text style={styles.cardHint}>Share this to let friends join your list instantly.</Text>
          <View style={styles.rowActions}>
            <ActionPill icon="person-add-outline" label="Add friend" />
            <ActionPill icon="share-social-outline" label="Send invite" />
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>Invitations</Text>
            <Text style={styles.meta}>{invites.length} active</Text>
          </View>
          <View style={styles.list}>
            {invites.map((invite) => (
              <View key={invite.name} style={styles.listItem}>
                <View>
                  <Text style={styles.itemTitle}>{invite.name}</Text>
                  <Text style={styles.itemNote}>{invite.note}</Text>
                </View>
                <StatusBadge status={invite.status} />
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>Your circle</Text>
            <Text style={styles.meta}>{friends.length} total</Text>
          </View>
          <View style={styles.rowActions}>
            {friends.map((name) => (
              <View key={name} style={styles.friendPill}>
                <Text style={styles.friendText}>{name}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.cardHint}>Tap a friend to start a shared comparison.</Text>
        </View>

        <TouchableOpacity
          style={styles.primary}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('FriendCompare')}
        >
          <Ionicons name="send-outline" size={18} color={colors.background} />
          <Text style={styles.primaryText}>Start a shared comparison</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function ActionPill({ icon, label }) {
  return (
    <TouchableOpacity style={styles.actionPill} activeOpacity={0.9}>
      <Ionicons name={icon} size={16} color={colors.text} />
      <Text style={styles.actionText}>{label}</Text>
    </TouchableOpacity>
  );
}

function StatusBadge({ status }) {
  const isPending = status === 'pending';
  return (
    <View style={[styles.badge, isPending ? styles.badgePending : styles.badgeAccepted]}>
      <Text style={[styles.badgeText, isPending ? styles.pendingText : styles.acceptedText]}>
        {isPending ? 'Pending' : 'Accepted'}
      </Text>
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
  rowActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  cardLabel: {
    ...typography.title,
    color: colors.text,
  },
  cardHint: {
    ...typography.body,
    color: colors.muted,
  },
  friendCode: {
    ...typography.display,
    color: colors.champagne,
    letterSpacing: 4,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.elevated,
  },
  actionPill: {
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
  actionText: {
    ...typography.body,
    color: colors.text,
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
    marginTop: spacing.xs / 2,
  },
  meta: {
    ...typography.label,
    color: colors.muted,
  },
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  badgePending: {
    borderColor: colors.gold,
    backgroundColor: '#151924',
  },
  badgeAccepted: {
    borderColor: colors.accent,
    backgroundColor: '#122025',
  },
  badgeText: {
    ...typography.label,
  },
  pendingText: {
    color: colors.gold,
  },
  acceptedText: {
    color: colors.accent,
  },
  friendPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.elevated,
  },
  friendText: {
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
});
