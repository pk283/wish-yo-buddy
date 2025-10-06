import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
  Share,
  Clipboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { WishYoBuddyColors, WishYoBuddySpacing, WishYoBuddyTypography, ToneOptions } from '../constants/wishyobuddy-theme';
import { router } from 'expo-router';

interface Event {
  id: string;
  name: string;
  type: 'birthday' | 'anniversary' | 'custom';
  date: string;
  relationship: string;
  age?: number;
  anniversaryCount?: number;
  partnerName?: string;
  customEventName?: string;
  notes?: string;
}

export default function SavedCardsScreen() {
  const [wishText, setWishText] = useState('');
  const [selectedTone, setSelectedTone] = useState('warm');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showToneSelector, setShowToneSelector] = useState(false);

  // Mock event data
  const event: Event = {
    id: '1',
    name: 'Phil & Claire',
    type: 'anniversary',
    date: '2025-09-17',
    relationship: 'friends',
    anniversaryCount: 15,
  };

  // Mock AI insights - replace with actual AI-generated content
  const mockInsights = [
    "They are your college friends",
    "Phil loves his dog",
    "Claire is into board games",
    "Both loves travelling"
  ];

  // Mock wish text - replace with actual AI generation
  const mockWishes = {
    warm: "Happy 15th Anniversary to the beautiful couple!! Cheers to many more years of love and happiness together. 🥂",
    funny: "Happy 15th Anniversary! You two are still going strong - that's longer than most smartphones last! 📱💕",
    professional: "Wishing you a wonderful 15th anniversary. May your partnership continue to be a source of joy and inspiration.",
    loving: "Happy 15th Anniversary to my dearest friends! Your love story continues to warm our hearts. 💕",
    casual: "15 years together - that's pretty awesome! Happy anniversary and here's to many more! 🎉"
  };

  useEffect(() => {
    generateWish();
  }, []);

  const generateWish = async () => {
    setIsGenerating(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setWishText(mockWishes[selectedTone as keyof typeof mockWishes] || mockWishes.warm);
      setIsGenerating(false);
    }, 1500);
  };

  const handleToneChange = (tone: string) => {
    setSelectedTone(tone);
    setShowToneSelector(false);
    generateWish();
  };

  const handleCopyWish = async () => {
    try {
      await Clipboard.setString(wishText);
      Alert.alert('Copied!', 'Wish text copied to clipboard');
    } catch (error) {
      Alert.alert('Error', 'Failed to copy text');
    }
  };

  const handleShareWhatsApp = async () => {
    try {
      await Share.share({
        message: wishText,
        url: 'whatsapp://send?text=' + encodeURIComponent(wishText),
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share via WhatsApp');
    }
  };

  const handleShareSMS = async () => {
    try {
      await Share.share({
        message: wishText,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share via SMS');
    }
  };

  const handleShareTelegram = async () => {
    try {
      await Share.share({
        message: wishText,
        url: 'https://t.me/share/url?url=&text=' + encodeURIComponent(wishText),
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share via Telegram');
    }
  };

  const getEventTitle = () => {
    if (event.type === 'anniversary') {
      return `${event.name}'s Anniversary is Today`;
    } else if (event.type === 'birthday') {
      return `${event.name}'s Birthday is Today`;
    } else {
      return `${event.name}'s ${event.customEventName} is Today`;
    }
  };

  const renderWishLengthButtons = () => (
    <View style={styles.wishLengthContainer}>
      <Text style={styles.wishLengthLabel}>Length:</Text>
      {['S', 'M', 'L'].map((size) => (
        <TouchableOpacity
          key={size}
          style={styles.wishLengthButton}
          onPress={() => {/* Handle length change */}}
        >
          <Text style={styles.wishLengthText}>{size}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Wish-Yo-Buddy</Text>
          <Text style={styles.headerSubtitle}>Your AI buddy for reminders</Text>
        </View>
        <TouchableOpacity 
          style={styles.userIcon}
          onPress={() => router.back()}
        >
          <Ionicons name="close" size={32} color={WishYoBuddyColors.background} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Event Title */}
        <Animatable.View animation="fadeInDown" style={styles.titleContainer}>
          <Text style={styles.eventTitle}>{getEventTitle()}</Text>
        </Animatable.View>

        {/* Wish Section */}
        <Animatable.View animation="fadeInUp" delay={200} style={styles.wishSection}>
          <Text style={styles.wishSectionTitle}>Here is warm anniversary wish for them.</Text>
          
          <View style={styles.wishCard}>
            {isGenerating ? (
              <View style={styles.generatingContainer}>
                <Animatable.View
                  animation="rotate"
                  iterationCount="infinite"
                  style={styles.loadingIcon}
                >
                  <Ionicons name="sparkles" size={24} color={WishYoBuddyColors.primary} />
                </Animatable.View>
                <Text style={styles.generatingText}>Generating your perfect wish...</Text>
              </View>
            ) : (
              <Text style={styles.wishText}>{wishText}</Text>
            )}
          </View>

          {/* Action Icons */}
          <View style={styles.actionIconsContainer}>
            <TouchableOpacity
              style={styles.actionIcon}
              onPress={handleCopyWish}
            >
              <Ionicons name="copy-outline" size={20} color={WishYoBuddyColors.text.secondary} />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.actionIcon}
              onPress={handleShareSMS}
            >
              <Ionicons name="chatbubble-outline" size={20} color={WishYoBuddyColors.text.secondary} />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.actionIcon}
              onPress={handleShareWhatsApp}
            >
              <Ionicons name="logo-whatsapp" size={20} color="#25D366" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.actionIcon}
              onPress={handleShareTelegram}
            >
              <Ionicons name="send-outline" size={20} color={WishYoBuddyColors.text.secondary} />
            </TouchableOpacity>
          </View>

          {/* Wish Length and Regenerate */}
          <View style={styles.wishControlsContainer}>
            {renderWishLengthButtons()}
            
            <TouchableOpacity
              style={styles.regenerateButton}
              onPress={generateWish}
              disabled={isGenerating}
            >
              <Ionicons name="refresh" size={16} color={WishYoBuddyColors.primary} />
              <Text style={styles.regenerateText}>Regenerate</Text>
            </TouchableOpacity>
          </View>

          {/* Tone Selector */}
          <View style={styles.toneSelectorContainer}>
            <TouchableOpacity
              style={styles.toneSelectorButton}
              onPress={() => setShowToneSelector(!showToneSelector)}
            >
              <Text style={styles.toneSelectorLabel}>Select message tone:</Text>
              <View style={styles.toneSelectorValue}>
                <Text style={styles.toneSelectorText}>
                  {ToneOptions.find(t => t.value === selectedTone)?.label || 'Warm'}
                </Text>
                <Ionicons 
                  name={showToneSelector ? "chevron-up" : "chevron-down"} 
                  size={16} 
                  color={WishYoBuddyColors.text.secondary} 
                />
              </View>
            </TouchableOpacity>

            {showToneSelector && (
              <Animatable.View animation="fadeInDown" style={styles.toneOptions}>
                {ToneOptions.map((tone) => (
                  <TouchableOpacity
                    key={tone.value}
                    style={[
                      styles.toneOption,
                      selectedTone === tone.value && styles.toneOptionSelected
                    ]}
                    onPress={() => handleToneChange(tone.value)}
                  >
                    <Text style={[
                      styles.toneOptionText,
                      selectedTone === tone.value && styles.toneOptionTextSelected
                    ]}>
                      {tone.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </Animatable.View>
            )}
          </View>
        </Animatable.View>

        {/* AI Insights Section */}
        <Animatable.View animation="fadeInUp" delay={400} style={styles.insightsSection}>
          <Text style={styles.insightsTitle}>AI Insights about them</Text>
          <View style={styles.insightsContainer}>
            {mockInsights.map((insight, index) => (
              <Animatable.View
                key={index}
                animation="fadeInLeft"
                delay={500 + (index * 100)}
                style={styles.insightItem}
              >
                <View style={styles.insightBullet} />
                <Text style={styles.insightText}>{insight}</Text>
              </Animatable.View>
            ))}
          </View>
        </Animatable.View>
      </ScrollView>

      {/* Done Button */}
      <View style={styles.doneButtonContainer}>
        <TouchableOpacity
          style={styles.doneButton}
          onPress={() => router.push('/(tabs)')}
        >
          <Text style={styles.doneButtonText}>DONE</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WishYoBuddyColors.background,
  },
  header: {
    backgroundColor: WishYoBuddyColors.primary,
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    ...WishYoBuddyTypography.h2,
    color: WishYoBuddyColors.background,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    ...WishYoBuddyTypography.bodySmall,
    color: WishYoBuddyColors.background,
    opacity: 0.9,
    marginTop: 2,
  },
  userIcon: {
    padding: WishYoBuddySpacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  titleContainer: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.xl,
    alignItems: 'center',
  },
  eventTitle: {
    ...WishYoBuddyTypography.h1,
    color: WishYoBuddyColors.text.primary,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  wishSection: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingBottom: WishYoBuddySpacing.lg,
  },
  wishSectionTitle: {
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.secondary,
    marginBottom: WishYoBuddySpacing.md,
    textAlign: 'center',
  },
  wishCard: {
    backgroundColor: WishYoBuddyColors.background,
    borderRadius: 16,
    padding: WishYoBuddySpacing.lg,
    marginBottom: WishYoBuddySpacing.md,
    borderWidth: 1,
    borderColor: WishYoBuddyColors.border,
    shadowColor: WishYoBuddyColors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  generatingContainer: {
    alignItems: 'center',
    paddingVertical: WishYoBuddySpacing.lg,
  },
  loadingIcon: {
    marginBottom: WishYoBuddySpacing.md,
  },
  generatingText: {
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.secondary,
    textAlign: 'center',
  },
  wishText: {
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
    lineHeight: 24,
    textAlign: 'center',
  },
  actionIconsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: WishYoBuddySpacing.md,
  },
  actionIcon: {
    padding: WishYoBuddySpacing.sm,
    marginHorizontal: WishYoBuddySpacing.xs,
    borderRadius: 8,
    backgroundColor: WishYoBuddyColors.surface,
  },
  wishControlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: WishYoBuddySpacing.md,
  },
  wishLengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wishLengthLabel: {
    ...WishYoBuddyTypography.caption,
    color: WishYoBuddyColors.text.secondary,
    marginRight: WishYoBuddySpacing.sm,
  },
  wishLengthButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: WishYoBuddyColors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 2,
  },
  wishLengthText: {
    ...WishYoBuddyTypography.caption,
    color: WishYoBuddyColors.text.primary,
    fontWeight: '600',
  },
  regenerateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.sm,
    borderRadius: 8,
    backgroundColor: WishYoBuddyColors.surface,
  },
  regenerateText: {
    ...WishYoBuddyTypography.caption,
    color: WishYoBuddyColors.primary,
    marginLeft: WishYoBuddySpacing.xs,
    fontWeight: '600',
  },
  toneSelectorContainer: {
    marginBottom: WishYoBuddySpacing.lg,
  },
  toneSelectorButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: WishYoBuddySpacing.sm,
  },
  toneSelectorLabel: {
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
  },
  toneSelectorValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toneSelectorText: {
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.secondary,
    marginRight: WishYoBuddySpacing.xs,
  },
  toneOptions: {
    backgroundColor: WishYoBuddyColors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: WishYoBuddyColors.border,
    marginTop: WishYoBuddySpacing.xs,
  },
  toneOption: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: WishYoBuddyColors.border,
  },
  toneOptionSelected: {
    backgroundColor: WishYoBuddyColors.primary + '10',
  },
  toneOptionText: {
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
  },
  toneOptionTextSelected: {
    color: WishYoBuddyColors.primary,
    fontWeight: '600',
  },
  insightsSection: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingBottom: WishYoBuddySpacing.xl,
  },
  insightsTitle: {
    ...WishYoBuddyTypography.h3,
    color: WishYoBuddyColors.text.primary,
    marginBottom: WishYoBuddySpacing.md,
  },
  insightsContainer: {
    backgroundColor: WishYoBuddyColors.surface,
    borderRadius: 12,
    padding: WishYoBuddySpacing.md,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: WishYoBuddySpacing.sm,
  },
  insightBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: WishYoBuddyColors.primary,
    marginTop: 8,
    marginRight: WishYoBuddySpacing.sm,
  },
  insightText: {
    flex: 1,
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
    lineHeight: 20,
  },
  doneButtonContainer: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.lg,
    paddingBottom: WishYoBuddySpacing.xl,
  },
  doneButton: {
    backgroundColor: WishYoBuddyColors.success,
    paddingVertical: WishYoBuddySpacing.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  doneButtonText: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.background,
    fontWeight: '600',
  },
});
