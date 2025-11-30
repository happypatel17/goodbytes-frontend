import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, shadows } from '../../theme';

const starterMessages = [
  { role: 'assistant', text: 'Tell me your vibe tonight — formal, lively, or chef’s counter?' },
  { role: 'user', text: 'Formal, celebrating with friends. Prefer SoHo or Tribeca.' },
  { role: 'assistant', text: 'Consider Fiora (Tribeca). 8pm chef’s menu. I can compare with Mizu if you want omakase.' },
];

const quickPrompts = [
  'Find tasting menus under 2 miles',
  'Compare two cocktail lounges',
  'Book-worthy spots with live music',
];

export default function ChatbotScreen() {
  const [messages, setMessages] = useState(starterMessages);
  const [draft, setDraft] = useState('');

  const handleSend = () => {
    if (!draft.trim()) return;
    const userText = draft.trim();
    setMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setDraft('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Noted. For "${userText}", I recommend Fiora or Atlas Lounge. Want me to start a compare?`,
        },
      ]);
    }, 500);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>CONCIERGE</Text>
          <Text style={styles.title}>AI chat to pick your spot</Text>
          <Text style={styles.subtitle}>Chat about vibe, budget, receipts, or invite friends to the same thread.</Text>
        </View>

        <View style={styles.chatCard}>
          {messages.map((msg, idx) => (
            <View
              key={`${msg.text}-${idx}`}
              style={[styles.bubble, msg.role === 'user' ? styles.userBubble : styles.aiBubble]}
            >
              <Text style={styles.bubbleText}>{msg.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.promptRow}>
          {quickPrompts.map((prompt) => (
            <TouchableOpacity
              key={prompt}
              style={styles.promptPill}
              activeOpacity={0.9}
              onPress={() => setDraft(prompt)}
            >
              <Text style={styles.promptText}>{prompt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Ask for a table, vibe, or compare…"
          placeholderTextColor={colors.muted}
          value={draft}
          onChangeText={setDraft}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend} activeOpacity={0.9}>
          <Ionicons name="arrow-up" size={18} color={colors.background} />
        </TouchableOpacity>
      </View>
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
  chatCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
    gap: spacing.sm,
  },
  bubble: {
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  aiBubble: {
    backgroundColor: colors.elevated,
    borderColor: colors.border,
  },
  userBubble: {
    backgroundColor: '#151924',
    borderColor: colors.gold,
  },
  bubbleText: {
    ...typography.body,
    color: colors.text,
    lineHeight: 22,
  },
  promptRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  promptPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.elevated,
  },
  promptText: {
    ...typography.body,
    color: colors.text,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    backgroundColor: colors.elevated,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  input: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sendButton: {
    marginLeft: spacing.sm,
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
