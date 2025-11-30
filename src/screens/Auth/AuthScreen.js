import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, shadows } from '../../theme';

export default function AuthScreen() {
  const [email, setEmail] = useState('keyush@goodbytes.com');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  const handleAuth = () => {
    setLoggedIn(true);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setPassword('');
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>ACCESS</Text>
          <Text style={styles.title}>{loggedIn ? 'You are in' : 'Log in to sync friends'}</Text>
          <Text style={styles.subtitle}>
            Store your friends, saved restaurants, and verified reviews. We keep it lightweight until backend arrives.
          </Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor={colors.muted}
            value={email}
            onChangeText={setEmail}
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor={colors.muted}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {!loggedIn ? (
          <TouchableOpacity style={styles.primary} onPress={handleAuth} activeOpacity={0.9}>
            <Ionicons name="lock-open-outline" size={18} color={colors.background} />
            <Text style={styles.primaryText}>Sign in</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.secondary} onPress={handleLogout} activeOpacity={0.9}>
            <Ionicons name="log-out-outline" size={18} color={colors.text} />
            <Text style={styles.secondaryText}>Sign out</Text>
          </TouchableOpacity>
        )}

        <View style={styles.hintRow}>
          <Ionicons name="shield-checkmark-outline" size={14} color={colors.gold} />
          <Text style={styles.hint}>Front-end only: credentials stay local for now.</Text>
        </View>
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
    lineHeight: 22,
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
  secondary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.elevated,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryText: {
    ...typography.body,
    color: colors.text,
  },
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  hint: {
    ...typography.label,
    color: colors.muted,
  },
});
