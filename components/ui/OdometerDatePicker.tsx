import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { WishYoBuddyColors, WishYoBuddySpacing, WishYoBuddyTypography } from '../../constants/wishyobuddy-theme';

const { height: screenHeight } = Dimensions.get('window');

interface OdometerDatePickerProps {
  value: { day: number; month: number };
  onValueChange: (value: { day: number; month: number }) => void;
  placeholder?: string;
}

const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

export const OdometerDatePicker: React.FC<OdometerDatePickerProps> = ({
  value,
  onValueChange,
  placeholder = 'DD-MMM'
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDay, setSelectedDay] = useState(value.day || 1);
  const [selectedMonth, setSelectedMonth] = useState(value.month || 1);

  useEffect(() => {
    if (value.day) setSelectedDay(value.day);
    if (value.month) setSelectedMonth(value.month);
  }, [value]);

  const handleConfirm = () => {
    onValueChange({ day: selectedDay, month: selectedMonth });
    setModalVisible(false);
  };

  const handleCancel = () => {
    setSelectedDay(value.day || 1);
    setSelectedMonth(value.month || 1);
    setModalVisible(false);
  };

  const generateNumbers = (max: number) => {
    return Array.from({ length: max }, (_, i) => i + 1);
  };

  const formatDisplayValue = () => {
    if (!value.day || !value.month) return placeholder;
    return `${value.day.toString().padStart(2, '0')}-${months[value.month - 1]}`;
  };

  const OdometerWheel: React.FC<{
    items: (string | number)[];
    selectedIndex: number;
    onSelect: (index: number) => void;
    label: string;
  }> = ({ items, selectedIndex, onSelect, label }) => (
    <View style={styles.wheelContainer}>
      <Text style={styles.wheelLabel}>{label}</Text>
      <ScrollView
        style={styles.wheel}
        showsVerticalScrollIndicator={false}
        snapToInterval={50}
        decelerationRate="fast"
        contentContainerStyle={styles.wheelContent}
      >
        {items.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.wheelItem,
              selectedIndex === index && styles.wheelItemSelected
            ]}
            onPress={() => onSelect(index)}
          >
            <Text style={[
              styles.wheelItemText,
              selectedIndex === index && styles.wheelItemTextSelected
            ]}>
              {typeof item === 'number' ? item.toString().padStart(2, '0') : item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.pickerButton}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="calendar-outline" size={20} color={WishYoBuddyColors.primary} />
        <Text style={styles.pickerButtonText}>{formatDisplayValue()}</Text>
        <Ionicons name="chevron-down" size={16} color={WishYoBuddyColors.text.secondary} />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCancel}
      >
        <View style={styles.modalOverlay}>
          <Animatable.View
            animation="slideInUp"
            style={styles.modalContent}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Date</Text>
              <TouchableOpacity onPress={handleCancel}>
                <Ionicons name="close" size={24} color={WishYoBuddyColors.text.secondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.pickerContainer}>
              <OdometerWheel
                items={generateNumbers(31)}
                selectedIndex={selectedDay - 1}
                onSelect={(index) => setSelectedDay(index + 1)}
                label="Day"
              />
              
              <OdometerWheel
                items={months}
                selectedIndex={selectedMonth - 1}
                onSelect={(index) => setSelectedMonth(index + 1)}
                label="Month"
              />
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleCancel}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmButtonText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </Animatable.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: WishYoBuddyColors.surface,
    borderRadius: 12,
    paddingVertical: WishYoBuddySpacing.md,
    paddingHorizontal: WishYoBuddySpacing.md,
    borderWidth: 1,
    borderColor: WishYoBuddyColors.border,
  },
  pickerButtonText: {
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.primary,
    marginLeft: WishYoBuddySpacing.sm,
    marginRight: WishYoBuddySpacing.sm,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: WishYoBuddyColors.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 34, // Safe area padding
    maxHeight: screenHeight * 0.7,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: WishYoBuddySpacing.lg,
    paddingVertical: WishYoBuddySpacing.md,
    borderBottomWidth: 1,
    borderBottomColor: WishYoBuddyColors.border,
  },
  modalTitle: {
    ...WishYoBuddyTypography.h3,
    color: WishYoBuddyColors.text.primary,
    fontWeight: '600',
  },
  pickerContainer: {
    flexDirection: 'row',
    paddingVertical: WishYoBuddySpacing.lg,
    paddingHorizontal: WishYoBuddySpacing.lg,
  },
  wheelContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: WishYoBuddySpacing.sm,
  },
  wheelLabel: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.text.secondary,
    marginBottom: WishYoBuddySpacing.sm,
  },
  wheel: {
    height: 200,
    width: '100%',
  },
  wheelContent: {
    paddingVertical: 75, // Half of wheel height for centering
  },
  wheelItem: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginVertical: 2,
  },
  wheelItemSelected: {
    backgroundColor: WishYoBuddyColors.primary + '20',
    borderWidth: 1,
    borderColor: WishYoBuddyColors.primary,
  },
  wheelItemText: {
    ...WishYoBuddyTypography.h3,
    color: WishYoBuddyColors.text.primary,
  },
  wheelItemTextSelected: {
    color: WishYoBuddyColors.primary,
    fontWeight: 'bold',
  },
  modalActions: {
    flexDirection: 'row',
    paddingHorizontal: WishYoBuddySpacing.lg,
    paddingTop: WishYoBuddySpacing.md,
    borderTopWidth: 1,
    borderTopColor: WishYoBuddyColors.border,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: WishYoBuddyColors.surface,
    paddingVertical: WishYoBuddySpacing.md,
    borderRadius: 12,
    marginRight: WishYoBuddySpacing.sm,
    alignItems: 'center',
  },
  cancelButtonText: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.text.secondary,
    fontWeight: '600',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: WishYoBuddyColors.primary,
    paddingVertical: WishYoBuddySpacing.md,
    borderRadius: 12,
    marginLeft: WishYoBuddySpacing.sm,
    alignItems: 'center',
  },
  confirmButtonText: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.background,
    fontWeight: '600',
  },
});

export default OdometerDatePicker;
