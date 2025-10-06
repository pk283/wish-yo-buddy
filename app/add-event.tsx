import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { WishYoBuddyColors, WishYoBuddySpacing, WishYoBuddyTypography, RelationshipOptions, EventTypeConfig } from '../constants/wishyobuddy-theme';
import { router } from 'expo-router';
import OdometerDatePicker from '../components/ui/OdometerDatePicker';
import OdometerCountPicker from '../components/ui/OdometerCountPicker';

type EventType = 'birthday' | 'anniversary' | 'custom' | null;

export default function AddEventScreen() {
  const [contactName, setContactName] = useState('');
  const [selectedEventType, setSelectedEventType] = useState<EventType>(null);
  const [notes, setNotes] = useState('');
  
  // Birthday specific state
  const [birthday, setBirthday] = useState<{ day: number; month: number } | null>(null);
  const [age, setAge] = useState<number | null>(null);
  
  // Anniversary specific state
  const [anniversaryDate, setAnniversaryDate] = useState<{ day: number; month: number } | null>(null);
  const [anniversaryCount, setAnniversaryCount] = useState<number | null>(null);
  const [partnerName, setPartnerName] = useState('');
  const [partnerToggle, setPartnerToggle] = useState(true);
  
  // Custom event specific state
  const [customEventName, setCustomEventName] = useState('');
  const [eventDate, setEventDate] = useState<{ day: number; month: number } | null>(null);
  const [selectedColor, setSelectedColor] = useState<'yellow' | 'gray' | 'orange'>('yellow');
  
  // Common state
  const [selectedRelationship, setSelectedRelationship] = useState<string>('');

  const colorOptions = [
    { key: 'yellow', color: WishYoBuddyColors.custom.yellow, label: 'Yellow' },
    { key: 'gray', color: WishYoBuddyColors.custom.gray, label: 'Gray' },
    { key: 'orange', color: WishYoBuddyColors.custom.orange, label: 'Orange' },
  ];

  const handleEventTypeToggle = (type: EventType) => {
    if (selectedEventType === type) {
      setSelectedEventType(null);
    } else {
      setSelectedEventType(type);
    }
  };

  const handleSave = () => {
    if (!contactName.trim()) {
      Alert.alert('Error', 'Please enter a contact name');
      return;
    }

    if (!selectedEventType) {
      Alert.alert('Error', 'Please select an event type');
      return;
    }

    if (!selectedRelationship) {
      Alert.alert('Error', 'Please select a relationship');
      return;
    }

    // Validate based on event type
    switch (selectedEventType) {
      case 'birthday':
        if (!birthday) {
          Alert.alert('Error', 'Please select a birthday');
          return;
        }
        break;
      case 'anniversary':
        if (!anniversaryDate) {
          Alert.alert('Error', 'Please select an anniversary date');
          return;
        }
        if (partnerToggle && !partnerName.trim()) {
          Alert.alert('Error', 'Please enter partner name');
          return;
        }
        break;
      case 'custom':
        if (!customEventName.trim()) {
          Alert.alert('Error', 'Please enter a custom event name');
          return;
        }
        if (!eventDate) {
          Alert.alert('Error', 'Please select an event date');
          return;
        }
        break;
    }

    // Here you would save to Supabase
    Alert.alert(
      'Success',
      `${selectedEventType?.charAt(0).toUpperCase() + selectedEventType?.slice(1)} reminder saved successfully!`,
      [
        {
          text: 'OK',
          onPress: () => router.push('/(tabs)')
        }
      ]
    );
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
          onPress: () => router.back()
        },
      ]
    );
  };

  const renderEventTypeToggle = (type: EventType) => {
    const config = EventTypeConfig[type!];
    const isSelected = selectedEventType === type;
    
    return (
      <TouchableOpacity
        key={type}
        style={[
          styles.eventTypeToggle,
          isSelected && { backgroundColor: config.color.light, borderColor: config.color.dark }
        ]}
        onPress={() => handleEventTypeToggle(type)}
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

  const renderBirthdaySection = () => (
    <Animatable.View animation="fadeInDown" style={styles.eventSection}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>🎂 BIRTHDAY</Text>
        <View style={styles.activeToggle}>
          <View style={styles.toggleThumb} />
        </View>
      </View>

      <View style={styles.dateAgeContainer}>
        <OdometerDatePicker
          value={birthday || { day: 1, month: 1 }}
          onValueChange={setBirthday}
          placeholder="DD-MMM"
        />

        <OdometerCountPicker
          value={age || 25}
          onValueChange={setAge}
          placeholder="Age"
          label="Age"
          maxValue={99}
        />
      </View>
    </Animatable.View>
  );

  const renderAnniversarySection = () => (
    <Animatable.View animation="fadeInDown" style={styles.eventSection}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>💍 ANNIVERSARY</Text>
        <View style={styles.activeToggle}>
          <View style={styles.toggleThumb} />
        </View>
      </View>

      <View style={styles.dateCountContainer}>
        <OdometerDatePicker
          value={anniversaryDate || { day: 1, month: 1 }}
          onValueChange={setAnniversaryDate}
          placeholder="DD-MMM"
        />

        <OdometerCountPicker
          value={anniversaryCount || 1}
          onValueChange={setAnniversaryCount}
          placeholder="Count"
          label="Anniversary Count"
          maxValue={99}
        />
      </View>

      {/* Partner Details Section */}
      <View style={styles.partnerContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Partner's Details</Text>
          <TouchableOpacity
            style={styles.toggleContainer}
            onPress={() => setPartnerToggle(!partnerToggle)}
          >
            <View style={[
              styles.toggleSwitch,
              partnerToggle && { backgroundColor: WishYoBuddyColors.success }
            ]}>
              <View style={[
                styles.toggleThumb,
                partnerToggle && styles.toggleThumbActive
              ]} />
            </View>
          </TouchableOpacity>
        </View>

        {partnerToggle && (
          <Animatable.View animation="fadeInDown">
            <View style={styles.partnerSearchContainer}>
              <View style={styles.partnerSearchBar}>
                <Ionicons name="search-outline" size={20} color={WishYoBuddyColors.text.secondary} />
                <TextInput
                  style={styles.partnerSearchInput}
                  placeholder="Search Partner"
                  placeholderTextColor={WishYoBuddyColors.text.light}
                  value={partnerName}
                  onChangeText={setPartnerName}
                />
                <TouchableOpacity style={styles.contactButton}>
                  <Ionicons name="people-outline" size={20} color={WishYoBuddyColors.primary} />
                </TouchableOpacity>
              </View>
            </View>

            <TextInput
              style={styles.partnerNameInput}
              placeholder="Enter partner name"
              placeholderTextColor={WishYoBuddyColors.text.light}
              value={partnerName}
              onChangeText={setPartnerName}
            />
          </Animatable.View>
        )}
      </View>
    </Animatable.View>
  );

  const renderCustomSection = () => (
    <Animatable.View animation="fadeInDown" style={styles.eventSection}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>🎉 CUSTOM</Text>
        <View style={styles.activeToggle}>
          <View style={styles.toggleThumb} />
        </View>
      </View>

      {/* Custom Event Name */}
      <TextInput
        style={styles.customEventInput}
        placeholder="Enter custom event name"
        placeholderTextColor={WishYoBuddyColors.text.light}
        value={customEventName}
        onChangeText={setCustomEventName}
      />

      {/* Color Selection */}
      <View style={styles.colorSelectionContainer}>
        <Text style={styles.colorLabel}>Select color:</Text>
        <View style={styles.colorOptions}>
          {colorOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.colorOption,
                { backgroundColor: option.color },
                selectedColor === option.key && styles.colorOptionSelected
              ]}
              onPress={() => setSelectedColor(option.key as 'yellow' | 'gray' | 'orange')}
            >
              {selectedColor === option.key && (
                <Ionicons name="checkmark" size={16} color={WishYoBuddyColors.background} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Date and Age */}
      <View style={styles.dateAgeContainer}>
        <OdometerDatePicker
          value={eventDate || { day: 1, month: 1 }}
          onValueChange={setEventDate}
          placeholder="DD-MMM"
        />

        <OdometerCountPicker
          value={age || 25}
          onValueChange={setAge}
          placeholder="Age"
          label="Approx Age"
          maxValue={99}
        />
      </View>
    </Animatable.View>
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
        {/* Contact Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={20} color={WishYoBuddyColors.text.secondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search Contact"
              placeholderTextColor={WishYoBuddyColors.text.light}
              value={contactName}
              onChangeText={setContactName}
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

        {/* Dynamic Event Sections */}
        {selectedEventType === 'birthday' && renderBirthdaySection()}
        {selectedEventType === 'anniversary' && renderAnniversarySection()}
        {selectedEventType === 'custom' && renderCustomSection()}

        {/* Relationship Selection */}
        {selectedEventType && (
          <Animatable.View animation="fadeInUp" style={styles.relationshipContainer}>
            <Text style={styles.sectionTitle}>Relationship</Text>
            <View style={styles.relationshipGrid}>
              {RelationshipOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.relationshipOption,
                    selectedRelationship === option.value && styles.relationshipOptionSelected
                  ]}
                  onPress={() => setSelectedRelationship(option.value)}
                >
                  <Text style={styles.relationshipIcon}>{option.icon}</Text>
                  <Text style={[
                    styles.relationshipLabel,
                    selectedRelationship === option.value && styles.relationshipLabelSelected
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animatable.View>
        )}

        {/* Notes Section */}
        {selectedEventType && (
          <Animatable.View animation="fadeInUp" style={styles.notesContainer}>
            <Text style={styles.sectionTitle}>Things to remember about them</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Add notes about their interests, preferences, etc..."
              placeholderTextColor={WishYoBuddyColors.text.light}
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </Animatable.View>
        )}

        {/* Help Text */}
        {selectedEventType && (
          <Animatable.View 
            animation="fadeIn" 
            delay={500}
            style={styles.helpContainer}
          >
            <View style={styles.helpIcon}>
              <Ionicons name="bulb-outline" size={20} color={WishYoBuddyColors.warning} />
            </View>
            <Text style={styles.helpText}>
              Adding notes helps our AI generate more personalized wishes!
            </Text>
          </Animatable.View>
        )}
      </ScrollView>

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
            (!contactName.trim() || !selectedEventType || !selectedRelationship) && styles.saveButtonDisabled
          ]}
          onPress={handleSave}
          disabled={!contactName.trim() || !selectedEventType || !selectedRelationship}
        >
          <Text style={[
            styles.saveButtonText,
            (!contactName.trim() || !selectedEventType || !selectedRelationship) && styles.saveButtonTextDisabled
          ]}>
            SAVE
          </Text>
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
  eventSection: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingBottom: WishYoBuddySpacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: WishYoBuddySpacing.md,
  },
  activeToggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: WishYoBuddyColors.success,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  dateAgeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: WishYoBuddySpacing.sm,
  },
  dateCountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: WishYoBuddySpacing.sm,
  },
  partnerContainer: {
    marginTop: WishYoBuddySpacing.lg,
  },
  toggleContainer: {
    alignItems: 'center',
  },
  partnerSearchContainer: {
    marginBottom: WishYoBuddySpacing.md,
  },
  partnerSearchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WishYoBuddyColors.background,
    borderRadius: 12,
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.sm,
    borderWidth: 1,
    borderColor: WishYoBuddyColors.border,
  },
  partnerSearchInput: {
    flex: 1,
    marginLeft: WishYoBuddySpacing.sm,
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
  },
  partnerNameInput: {
    backgroundColor: WishYoBuddyColors.background,
    borderRadius: 12,
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.md,
    borderWidth: 1,
    borderColor: WishYoBuddyColors.border,
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
  },
  customEventInput: {
    backgroundColor: WishYoBuddyColors.background,
    borderRadius: 12,
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.md,
    borderWidth: 1,
    borderColor: WishYoBuddyColors.border,
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
    marginBottom: WishYoBuddySpacing.md,
  },
  colorSelectionContainer: {
    marginBottom: WishYoBuddySpacing.md,
  },
  colorLabel: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.text.primary,
    marginBottom: WishYoBuddySpacing.sm,
  },
  colorOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  colorOption: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  colorOptionSelected: {
    borderColor: WishYoBuddyColors.primary,
    transform: [{ scale: 1.1 }],
  },
  relationshipContainer: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingBottom: WishYoBuddySpacing.lg,
  },
  relationshipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  relationshipOption: {
    width: '48%',
    backgroundColor: WishYoBuddyColors.surface,
    borderRadius: 12,
    padding: WishYoBuddySpacing.md,
    marginBottom: WishYoBuddySpacing.sm,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: WishYoBuddyColors.border,
  },
  relationshipOptionSelected: {
    borderColor: WishYoBuddyColors.primary,
    backgroundColor: WishYoBuddyColors.primary + '10',
  },
  relationshipIcon: {
    fontSize: 24,
    marginBottom: WishYoBuddySpacing.xs,
  },
  relationshipLabel: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.text.primary,
    textAlign: 'center',
  },
  relationshipLabelSelected: {
    color: WishYoBuddyColors.primary,
    fontWeight: '600',
  },
  notesContainer: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingBottom: WishYoBuddySpacing.lg,
  },
  notesInput: {
    backgroundColor: WishYoBuddyColors.background,
    borderRadius: 12,
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingVertical: WishYoBuddySpacing.md,
    borderWidth: 1,
    borderColor: WishYoBuddyColors.border,
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
    minHeight: 100,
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
