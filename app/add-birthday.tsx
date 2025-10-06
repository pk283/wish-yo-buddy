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
import { WishYoBuddyColors, WishYoBuddySpacing, WishYoBuddyTypography, RelationshipOptions } from '../constants/wishyobuddy-theme';
import { router } from 'expo-router';
import OdometerDatePicker from '../components/ui/OdometerDatePicker';
import OdometerCountPicker from '../components/ui/OdometerCountPicker';

function AddBirthdayScreen() {
  const [name, setName] = useState('');
  const [birthday, setBirthday] = useState<{ day: number; month: number } | null>(null);
  const [age, setAge] = useState<number | null>(null);
  const [selectedRelationship, setSelectedRelationship] = useState<string>('');
  const [notes, setNotes] = useState('');

  const calculateAge = (birthDate: { day: number; month: number }): number => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const birthYear = currentYear - (age || 25); // Default age if not provided
    
    // Create a date object for this year's birthday
    const thisYearBirthday = new Date(currentYear, birthDate.month - 1, birthDate.day);
    
    // If birthday hasn't occurred this year, subtract 1 from age
    const ageThisYear = today < thisYearBirthday ? (age || 25) - 1 : (age || 25);
    
    return ageThisYear;
  };

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a contact name');
      return;
    }

    if (!birthday) {
      Alert.alert('Error', 'Please select a birthday');
      return;
    }

    if (!selectedRelationship) {
      Alert.alert('Error', 'Please select a relationship');
      return;
    }

    // Here you would save to Supabase
    Alert.alert(
      'Success',
      'Birthday reminder saved successfully!',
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
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={20} color={WishYoBuddyColors.text.secondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search Contact"
              placeholderTextColor={WishYoBuddyColors.text.light}
              value={name}
              onChangeText={setName}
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
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Birthday Section */}
        <View style={styles.birthdayContainer}>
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
        </View>

        {/* Relationship Selection */}
        <View style={styles.relationshipContainer}>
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
        </View>

        {/* Notes Section */}
        <View style={styles.notesContainer}>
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
        </View>

        {/* Help Text */}
        <Animatable.View 
          animation="fadeIn" 
          delay={300}
          style={styles.helpContainer}
        >
          <View style={styles.helpIcon}>
            <Ionicons name="bulb-outline" size={20} color={WishYoBuddyColors.warning} />
          </View>
          <Text style={styles.helpText}>
            Adding notes helps our AI generate more personalized birthday wishes!
          </Text>
        </Animatable.View>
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
            (!name.trim() || !birthday || !selectedRelationship) && styles.saveButtonDisabled
          ]}
          onPress={handleSave}
          disabled={!name.trim() || !birthday || !selectedRelationship}
        >
          <Text style={[
            styles.saveButtonText,
            (!name.trim() || !birthday || !selectedRelationship) && styles.saveButtonTextDisabled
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
  birthdayContainer: {
    paddingHorizontal: WishYoBuddySpacing.md,
    paddingBottom: WishYoBuddySpacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: WishYoBuddySpacing.md,
  },
  sectionTitle: {
    ...WishYoBuddyTypography.h3,
    color: WishYoBuddyColors.text.primary,
  },
  activeToggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: WishYoBuddyColors.success,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: WishYoBuddyColors.background,
    alignSelf: 'flex-end',
  },
  dateAgeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: WishYoBuddySpacing.sm,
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

export default AddBirthdayScreen;
