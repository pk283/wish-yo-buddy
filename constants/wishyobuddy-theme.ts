/**
 * Wish-Yo-Buddy App Theme
 * Based on the wireframe designs with teal primary color
 */

export const WishYoBuddyColors = {
  // Primary Colors (from wireframes)
  primary: '#20B2AA', // Teal color from header
  primaryDark: '#008B8B',
  primaryLight: '#48CAE4',
  
  // Event Type Colors
  birthday: {
    light: '#E3F2FD', // Light blue from wireframes
    dark: '#1976D2',
  },
  anniversary: {
    light: '#FFF3E0', // Orange-brown from wireframes
    dark: '#F57C00',
  },
  custom: {
    yellow: '#FFF59D',
    gray: '#BDBDBD',
    orange: '#FFB74D',
  },
  
  // UI Colors
  background: '#FFFFFF',
  surface: '#F8F9FA',
  text: {
    primary: '#212529',
    secondary: '#6C757D',
    light: '#ADB5BD',
  },
  
  // Status Colors
  success: '#28A745',
  error: '#DC3545',
  warning: '#FFC107',
  info: '#17A2B8',
  
  // Button Colors
  button: {
    primary: '#20B2AA',
    secondary: '#6C757D',
    danger: '#DC3545',
    success: '#28A745',
  },
  
  // Border and Divider
  border: '#E9ECEF',
  divider: '#DEE2E6',
  
  // Shadow
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const WishYoBuddySpacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const WishYoBuddyTypography = {
  // Headers
  h1: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    lineHeight: 36,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  
  // Body text
  body: {
    fontSize: 16,
    fontWeight: 'normal' as const,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: 'normal' as const,
    lineHeight: 20,
  },
  
  // Labels
  label: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
  labelSmall: {
    fontSize: 12,
    fontWeight: '600' as const,
    lineHeight: 16,
  },
  
  // Caption
  caption: {
    fontSize: 12,
    fontWeight: 'normal' as const,
    lineHeight: 16,
  },
};

export const WishYoBuddyShadows = {
  small: {
    shadowColor: WishYoBuddyColors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: WishYoBuddyColors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  large: {
    shadowColor: WishYoBuddyColors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
};

// Event type configurations
export const EventTypeConfig = {
  birthday: {
    icon: '🎂',
    color: WishYoBuddyColors.birthday,
    label: 'BIRTHDAY',
  },
  anniversary: {
    icon: '💍',
    color: WishYoBuddyColors.anniversary,
    label: 'ANNIVERSARY',
  },
  custom: {
    icon: '🎉',
    color: { light: WishYoBuddyColors.custom.yellow, dark: WishYoBuddyColors.custom.orange },
    label: 'CUSTOM',
  },
};

// Relationship options
export const RelationshipOptions = [
  { value: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦' },
  { value: 'friend', label: 'Friend', icon: '👫' },
  { value: 'colleague', label: 'Colleague', icon: '👔' },
  { value: 'others', label: 'Others', icon: '👤' },
];

// Tone options for AI wishes
export const ToneOptions = [
  { value: 'warm', label: 'Warm' },
  { value: 'funny', label: 'Funny' },
  { value: 'professional', label: 'Professional' },
  { value: 'loving', label: 'Loving' },
  { value: 'casual', label: 'Casual' },
];
