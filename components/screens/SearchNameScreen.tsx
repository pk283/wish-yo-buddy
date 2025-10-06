import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { WishYoBuddyColors, WishYoBuddySpacing, WishYoBuddyTypography, EventTypeConfig } from '../../constants/wishyobuddy-theme';

interface SearchNameScreenProps {
  navigation: any;
}

const SearchNameScreen: React.FC<SearchNameScreenProps> = ({ navigation }) => {
  const [contactName, setContactName] = useState('');
  const [selectedEventType, setSelectedEventType] = useState<'birthday' | 'anniversary' | 'custom' | null>(null);

  const handleSave = () => {
    if (!contactName.trim()) {
      Alert.alert('Error', 'Please enter a contact name');
      return;
    }

    if (!selectedEventType) {
      Alert.alert('Error', 'Please select an event type');
      return;
    }

    // Navigate to the appropriate add screen based on selected event type
    switch (selectedEventType) {
      case 'birthday':
        navigation.navigate('AddBirthday', { contactName: contactName.trim() });
        break;
      case 'anniversary':
        navigation.navigate('AddAnniversary', { contactName: contactName.trim() });
        break;
      case 'custom':
        navigation.navigate('AddCustom', { contactName: contactName.trim() });
        break;
    }
  };

  const handleDiscard = () => {
    Alert.alert(
      'Discard Changes',
      'Are you sure you want to discard your changes?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Discard', 
          style: 'destructive',
          onPress: () => navigation.goBack()
        },
      ]
    );
  };

  const renderEventTypeToggle = (type: 'birthday' | 'anniversary' | 'custom') => {
    const config = EventTypeConfig[type];
    const isSelected = selectedEventType === type;
    
    return (
      <TouchableOpacity
        key={type}
        style={[
          styles.eventTypeToggle,
          isSelected && { backgroundColor: config.color.light, borderColor: config.color.dark }
        ]}
        onPress={() => setSelectedEventType(isSelected ? null : type)}
      >
        <View style={styles.eventTypeContent}>
          <Text style={styles.eventTypeIcon}>{config.icon}</Text>
          <Text style={[
            styles.eventTypeLabel,
            isSelected && { color: config.color.dark, fontWeight: '600' }
          ]}>
            {config.label}
          </Text>
        </View>
        <View style={[
          styles.toggleSwitch,
          isSelected && { backgroundColor: config.color.dark }
        ]}>
          <View style={[
            styles.toggleThumb,
            isSelected && styles.toggleThumbActive
          ]} />
        </View>
      </TouchableOpacity>
    );
  };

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
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={32} color={WishYoBuddyColors.background} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color={WishYoBuddyColors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Contact"
            placeholderTextColor={WishYoBuddyColors.text.light}
            value={contactName}
            onChangeText={setContactName}
            autoFocus
          />
          <TouchableOpacity style={styles.contactButton}>
            <Ionicons name="people-outline" size={20} color={WishYoBuddyColors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Contact Name Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Contact Name</Text>
        <TextInput
          style={styles.nameInput}
          placeholder="Enter contact name"
          placeholderTextColor={WishYoBuddyColors.text.light}
          value={contactName}
          onChangeText={setContactName}
        />
      </View>

      {/* Event Type Selection */}
      <View style={styles.eventTypeContainer}>
        <Text style={styles.sectionTitle}>Select Event Type</Text>
        
        <Animatable.View animation="fadeInUp" delay={100}>
          {renderEventTypeToggle('birthday')}
        </Animatable.View>
        
        <Animatable.View animation="fadeInUp" delay={200}>
          {renderEventTypeToggle('anniversary')}
        </Animatable.View>
        
        <Animatable.View animation="fadeInUp" delay={300}>
          {renderEventTypeToggle('custom')}
        </Animatable.View>
      </View>

      {/* Help Text */}
      <Animatable.View 
        animation="fadeIn" 
        delay={500}
        style={styles.helpContainer}
      >
        <View style={styles.helpIcon}>
          <Ionicons name="information-circle-outline" size={20} color={WishYoBuddyColors.info} />
        </View>
        <Text style={styles.helpText}>
          Choose the type of event you want to set a reminder for. You can always edit the details in the next step.
        </Text>
      </Animatable.View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.discardButton}
          onPress={handleDiscard}
        >
          <Text style={styles.discardButtonText}>DISCARD</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.saveButton,
            (!contactName.trim() || !selectedEventType) && styles.saveButtonDisabled
          ]}
          onPress={handleSave}
          disabled={!contactName.trim() || !selectedEventType}
        >
          <Text style={[
            styles.saveButtonText,
            (!contactName.trim() || !selectedEventType) && styles.saveButtonTextDisabled
          ]}>
            SAVE
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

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
  searchContainer: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.md,
    backgroundColor: WishYoBuddyColors.surface,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WishYoBuddyColors.background,
    borderRadius: 12,
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.sm,
    borderWidth: 1,
    borderColor: WishYoBuddyColors.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: WishYoBuddySpacing.sm,
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
  },
  contactButton: {
    padding: WishYoBuddySpacing.xs,
  },
  inputContainer: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.lg,
  },
  inputLabel: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.text.primary,
    marginBottom: WishYoBuddySpacing.sm,
  },
  nameInput: {
    backgroundColor: WishYoBuddyColors.background,
    borderRadius: 12,
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.md,
    borderWidth: 1,
    borderColor: WishYoBuddyColors.border,
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
  },
  eventTypeContainer: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingBottom: WishYoBuddySpacing.lg,
  },
  sectionTitle: {
    ...WishYoBuddyTypography.h3,
    color: WishYoBuddyColors.text.primary,
    marginBottom: WishYoBuddySpacing.md,
  },
  eventTypeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: WishYoBuddyColors.surface,
    borderRadius: 12,
    padding: WishYoBuddySpacing.md,
    marginBottom: WishYoBuddySpacing.sm,
    borderWidth: 2,
    borderColor: WishYoBuddyColors.border,
  },
  eventTypeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventTypeIcon: {
    fontSize: 24,
    marginRight: WishYoBuddySpacing.sm,
  },
  eventTypeLabel: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.text.primary,
  },
  toggleSwitch: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: WishYoBuddyColors.border,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: WishYoBuddyColors.background,
    alignSelf: 'flex-start',
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  helpContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.lg,
  },
  helpIcon: {
    marginRight: WishYoBuddySpacing.sm,
    marginTop: 2,
  },
  helpText: {
    flex: 1,
    ...WishYoBuddyTypography.bodySmall,
    color: WishYoBuddyColors.text.secondary,
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.lg,
    paddingBottom: WishYoBuddySpacing.xl,
    justifyContent: 'space-between',
  },
  discardButton: {
    flex: 1,
    backgroundColor: WishYoBuddyColors.error,
    paddingVertical: WishYoBuddySpacing.md,
    borderRadius: 12,
    marginRight: WishYoBuddySpacing.sm,
    alignItems: 'center',
  },
  discardButtonText: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.background,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: WishYoBuddyColors.success,
    paddingVertical: WishYoBuddySpacing.md,
    borderRadius: 12,
    marginLeft: WishYoBuddySpacing.sm,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: WishYoBuddyColors.border,
  },
  saveButtonText: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.background,
    fontWeight: '600',
  },
  saveButtonTextDisabled: {
    color: WishYoBuddyColors.text.light,
  },
});

export default SearchNameScreen;
