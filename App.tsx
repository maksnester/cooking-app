import { useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  type ScrollViewInstance,
  type TextInputInstance,
  View,
} from 'react-native';

const suggestions = [
  {
    icon: '🥬',
    label: 'Use what I have',
    prompt: `I have spinach, chickpeas, and coconut milk, and I want to turn them into a really satisfying dinner for two. Please make a cozy one-pot curry that uses all three ingredients and tastes bright rather than heavy.

I also have onion, garlic, ginger, canned tomatoes, rice, lemons, plain yogurt, and the usual dried spices. You can use any of those, but keep the main ingredient list focused and don't assume I have fresh herbs. If an ingredient is optional, say so clearly.

Give me a practical recipe with exact quantities, a short prep list, and numbered steps in the order I should do them. Explain when to start the rice so it finishes at the same time. Tell me how to keep the spinach green and tender, how thick the coconut sauce should be, and how to adjust the seasoning if the tomatoes make it too sharp.

I have one large pot and about 35 minutes. Keep the steps realistic for a home cook, mention any food-safety details that matter, and include one easy substitution if I discover I don't have enough coconut milk. Finish with a simple serving suggestion using the lemon or yogurt. Please make the instructions detailed enough that I can cook from them without needing to ask follow-up questions.`,
  },
  {
    icon: '⏱️',
    label: 'Quick dinner',
    prompt: 'Give me a comforting dinner I can make in 20 minutes.',
  },
  {
    icon: '🍋',
    label: 'Something fresh',
    prompt: 'I want a bright, fresh dinner with lots of vegetables.',
  },
];

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const promptInputRef = useRef<TextInputInstance>(null);
  const pageScrollRef = useRef<ScrollViewInstance>(null);

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
      setIsEditing(true);
      requestAnimationFrame(() => pageScrollRef.current?.scrollToEnd({ animated: true }));
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => setIsEditing(false));

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" />
      <ScrollView
        ref={pageScrollRef}
        testID="home-page-scroll"
        style={styles.mainScroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="always"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
      >
        <View style={styles.header}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>c</Text>
          </View>
          <Text style={styles.brandName}>simmer</Text>
          <View style={styles.headerSpacer} />
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>S</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.title}>What's cooking?</Text>
          <Text style={styles.subtitle}>
            Tell me what you’re craving, what’s in the fridge, or how much time you have.
          </Text>
        </View>

        <View style={styles.suggestionsHeading}>
          <Text style={styles.sectionTitle}>A little inspiration</Text>
        </View>

        <ScrollView
          horizontal
          testID="inspiration-pills"
          style={styles.suggestionScroller}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.suggestions}
          keyboardShouldPersistTaps="handled"
        >
          {suggestions.map((suggestion) => (
            <Pressable
              key={suggestion.label}
              accessibilityRole="button"
              accessibilityLabel={`Fill prompt: ${suggestion.label}`}
              onPress={() => {
                setPrompt(suggestion.prompt);
                setIsEditing(true);
                promptInputRef.current?.focus();
              }}
              style={({ pressed }) => [styles.suggestionPill, pressed && styles.cardPressed]}
            >
              <Text style={styles.suggestionEmoji}>{suggestion.icon}</Text>
              <Text style={styles.suggestionLabel}>{suggestion.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.composer}>
          <View style={styles.composerTopline}>
            <View style={styles.onlineDot} />
            <Text style={styles.composerLabel}>LET’S COOK SOMETHING UP</Text>
          </View>
          <TextInput
            ref={promptInputRef}
            accessibilityLabel="Cooking prompt"
            value={prompt}
            onChangeText={setPrompt}
            onFocus={() => setIsEditing(true)}
            scrollEnabled={isEditing}
            placeholder="I’m in the mood for…"
            placeholderTextColor="#9A9C91"
            multiline
            textAlignVertical="top"
            style={[styles.input, isEditing && styles.inputEditing]}
          />
          <View style={styles.composerFooter}>
            <Text style={styles.helperText}>An idea is enough to get started</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Create recipe"
              accessibilityState={{ disabled: !prompt.trim() }}
              disabled={!prompt.trim()}
              onPress={() =>
                Alert.alert(
                  'Almost ready',
                  'Recipe generation will be connected in the next step.',
                )
              }
              style={({ pressed }) => [
                styles.sendButton,
                !prompt.trim() && styles.sendButtonDisabled,
                pressed && styles.sendButtonPressed,
              ]}
            >
              <Text style={styles.sendButtonArrow}>↑</Text>
            </Pressable>
          </View>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8F7F2',
  },
  mainScroll: { flex: 1 },
  content: {
    flexGrow: 1,
    paddingTop: Platform.OS === 'ios' ? 58 : 38,
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  header: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandMark: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: '#315D47',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-7deg' }],
  },
  brandMarkText: {
    color: '#F8F7F2',
    fontSize: 22,
    lineHeight: 26,
    fontWeight: '700',
    fontStyle: 'italic',
  },
  brandName: {
    marginLeft: 9,
    color: '#243D31',
    fontSize: 19,
    letterSpacing: -0.8,
    fontWeight: '700',
  },
  headerSpacer: { flex: 1 },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EFE9D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#9A7140', fontSize: 17 },
  hero: { marginTop: 54 },
  title: {
    marginTop: 0,
    color: '#233B30',
    fontSize: 45,
    lineHeight: 48,
    letterSpacing: -2.5,
    fontWeight: '600',
  },
  subtitle: {
    maxWidth: 320,
    marginTop: 14,
    color: '#777B70',
    fontSize: 15,
    lineHeight: 23,
  },
  suggestionsHeading: {
    marginTop: 24,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#34483A',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  suggestionScroller: { height: 44, flexGrow: 0 },
  suggestions: { alignItems: 'center', gap: 8, paddingRight: 24 },
  suggestionPill: {
    height: 42,
    borderRadius: 21,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFEEE7',
  },
  cardPressed: { opacity: 0.72 },
  suggestionEmoji: { fontSize: 15 },
  suggestionLabel: {
    marginLeft: 7,
    color: '#34483A',
    fontSize: 14,
    fontWeight: '500',
  },
  chevron: { color: '#92978B', fontSize: 17, marginRight: 3 },
  composer: {
    marginTop: 18,
    minHeight: 220,
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9E8DF',
    shadowColor: '#334B39',
    shadowOpacity: 0.045,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
  composerTopline: {
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#8CA17C' },
  composerLabel: {
    marginLeft: 7,
    color: '#81877A',
    fontSize: 9,
    letterSpacing: 1.15,
    fontWeight: '700',
  },
  input: {
    height: 140,
    paddingTop: 20,
    paddingHorizontal: 0,
    color: '#34483A',
    fontSize: 16,
    lineHeight: 23,
  },
  inputEditing: { height: 240 },
  composerFooter: {
    marginTop: 7,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0EFE9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  helperText: { color: '#9A9D93', fontSize: 11 },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#35A866',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: { backgroundColor: '#BFCFC1' },
  sendButtonPressed: { opacity: 0.75, transform: [{ scale: 0.96 }] },
  sendButtonArrow: {
    color: '#FFFFFF',
    fontSize: 25,
    lineHeight: 29,
    fontWeight: '600',
    marginTop: -2,
  },
});
