import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  TextInput,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { WishYoBuddyColors, WishYoBuddySpacing, WishYoBuddyTypography, EventTypeConfig } from '../../constants/wishyobuddy-theme';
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

export default function HomeScreen() {
  const [events, setEvents] = useState<Event[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);

  // Mock data - replace with actual data from Supabase
  useEffect(() => {
    const mockEvents: Event[] = [
      {
        id: '1',
        name: 'Ruli & Prashant',
        type: 'anniversary',
        date: '2025-09-17',
        relationship: 'friends',
        anniversaryCount: 3,
      },
      {
        id: '2',
        name: 'Vani',
        type: 'birthday',
        date: '2025-09-17',
        relationship: 'family',
        age: 29,
      },
      {
        id: '3',
        name: 'John',
        type: 'birthday',
        date: '2025-09-25',
        relationship: 'friend',
        age: 35,
      },
    ];
    setEvents(mockEvents);
    setFilteredEvents(mockEvents);
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredEvents(events);
    } else {
      const filtered = events.filter(event =>
        event.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredEvents(filtered);
    }
  }, [searchQuery, events]);

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const getDaysUntilEvent = (eventDate: string): string => {
    const today = new Date();
    const event = new Date(eventDate);
    const diffTime = event.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
    return `In ${diffDays} days`;
  };

  const renderEventCard = (event: Event, index: number) => {
    const eventConfig = EventTypeConfig[event.type];
    const daysUntil = getDaysUntilEvent(event.date);
    const isToday = daysUntil === 'Today';
    
    // Get colors based on event type
    const backgroundColor = eventConfig.color.light;
    const badgeColor = eventConfig.color.dark;
    
    return (
      <Animatable.View
        key={event.id}
        animation="fadeInUp"
        delay={index * 100}
        style={[
          styles.eventCard,
          { backgroundColor },
          isToday && styles.todayCard,
        ]}
      >
        <View style={styles.eventCardHeader}>
          <View style={styles.eventIcon}>
            <Text style={styles.eventIconText}>{eventConfig.icon}</Text>
          </View>
          <View style={styles.eventInfo}>
            <Text style={styles.eventName}>{event.name}</Text>
            <View style={[styles.eventTypeBadge, { backgroundColor: badgeColor }]}>
              <Text style={styles.eventTypeText}>
                {event.anniversaryCount ? `${event.anniversaryCount}th ` : ''}
                {event.type.toUpperCase()} {daysUntil}
              </Text>
            </View>
          </View>
          {isToday && (
            <Animatable.View
              animation="pulse"
              iterationCount="infinite"
              style={styles.todayIndicator}
            >
              <Ionicons name="notifications" size={20} color={WishYoBuddyColors.error} />
            </Animatable.View>
          )}
        </View>
        
        <View style={styles.eventDetails}>
          <Text style={styles.eventDate}>
            <Ionicons name="calendar-outline" size={16} color={WishYoBuddyColors.text.secondary} />
            {' '}{new Date(event.date).toLocaleDateString('en-US', { 
              day: 'numeric', 
              month: 'short', 
              year: 'numeric' 
            })}
          </Text>
          {event.age && (
            <Text style={styles.eventAge}>
              <Ionicons name="person-outline" size={16} color={WishYoBuddyColors.text.secondary} />
              {' '}Turning {event.age}
            </Text>
          )}
        </View>
        
        {isToday && (
          <TouchableOpacity
            style={styles.generateWishButton}
            onPress={() => router.push('/saved-cards' as any)}
          >
            <Ionicons name="sparkles" size={16} color={WishYoBuddyColors.background} />
            <Text style={styles.generateWishText}>Generate Wish</Text>
          </TouchableOpacity>
        )}
      </Animatable.View>
    );
  };

  const renderEmptyState = () => (
    <Animatable.View
      animation="fadeIn"
      style={styles.emptyState}
    >
      <Text style={styles.emptyStateIcon}>🎉</Text>
      <Text style={styles.emptyStateTitle}>No events yet!</Text>
      <Text style={styles.emptyStateSubtitle}>
        Start by adding your first birthday or anniversary reminder
      </Text>
      <TouchableOpacity
        style={styles.emptyStateButton}
        onPress={() => router.push('/search-name' as any)}
      >
        <Text style={styles.emptyStateButtonText}>Add Your First Event</Text>
      </TouchableOpacity>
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
        <TouchableOpacity style={styles.userIcon}>
          <Ionicons name="person-circle-outline" size={32} color={WishYoBuddyColors.background} />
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
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="filter-outline" size={20} color={WishYoBuddyColors.text.secondary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Events Timeline */}
      <ScrollView
        style={styles.timelineContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {filteredEvents.length === 0 ? (
          renderEmptyState()
        ) : (
          <View style={styles.timeline}>
            <View style={styles.timelineLine} />
            {filteredEvents.map((event, index) => renderEventCard(event, index))}
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <Animatable.View
        animation="bounceIn"
        delay={500}
        style={styles.fabContainer}
      >
        <TouchableOpacity
          style={styles.fab}
          onPress={() => router.push('/search-name' as any)}
        >
          <Ionicons name="add" size={24} color={WishYoBuddyColors.background} />
        </TouchableOpacity>
      </Animatable.View>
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
  filterButton: {
    padding: WishYoBuddySpacing.xs,
  },
  timelineContainer: {
    flex: 1,
    paddingHorizontal: WishYoBuddySpacing.md,
  },
  timeline: {
    position: 'relative',
    paddingBottom: 100, // Space for FAB
  },
  timelineLine: {
    position: 'absolute',
    left: 20,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: WishYoBuddyColors.primary,
    borderRadius: 1,
  },
  eventCard: {
    marginLeft: 40,
    marginBottom: WishYoBuddySpacing.lg,
    padding: WishYoBuddySpacing.md,
    borderRadius: 12,
    shadowColor: WishYoBuddyColors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  todayCard: {
    borderWidth: 2,
    borderColor: WishYoBuddyColors.primary,
  },
  eventCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: WishYoBuddySpacing.sm,
  },
  eventIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: WishYoBuddyColors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: WishYoBuddySpacing.sm,
  },
  eventIconText: {
    fontSize: 20,
  },
  eventInfo: {
    flex: 1,
  },
  eventName: {
    ...WishYoBuddyTypography.h3,
    color: WishYoBuddyColors.text.primary,
    marginBottom: 4,
  },
  eventTypeBadge: {
    paddingHorizontal: WishYoBuddySpacing.sm,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  eventTypeText: {
    ...WishYoBuddyTypography.labelSmall,
    color: WishYoBuddyColors.background,
    fontWeight: 'bold',
  },
  todayIndicator: {
    padding: WishYoBuddySpacing.xs,
  },
  eventDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventDate: {
    ...WishYoBuddyTypography.caption,
    color: WishYoBuddyColors.text.secondary,
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventAge: {
    ...WishYoBuddyTypography.caption,
    color: WishYoBuddyColors.text.secondary,
    flexDirection: 'row',
    alignItems: 'center',
  },
  generateWishButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: WishYoBuddyColors.primary,
    paddingVertical: WishYoBuddySpacing.sm,
    paddingHorizontal: WishYoBuddySpacing.md,
    borderRadius: 8,
    marginTop: WishYoBuddySpacing.sm,
  },
  generateWishText: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.background,
    marginLeft: WishYoBuddySpacing.xs,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: WishYoBuddySpacing.xl,
    paddingVertical: WishYoBuddySpacing.xxl,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: WishYoBuddySpacing.lg,
  },
  emptyStateTitle: {
    ...WishYoBuddyTypography.h2,
    color: WishYoBuddyColors.text.primary,
    marginBottom: WishYoBuddySpacing.sm,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    ...WishYoBuddyTypography.body,
    color: WishYoBuddyColors.text.secondary,
    textAlign: 'center',
    marginBottom: WishYoBuddySpacing.xl,
  },
  emptyStateButton: {
    backgroundColor: WishYoBuddyColors.primary,
    paddingHorizontal: WishYoBuddySpacing.xl,
    paddingVertical: WishYoBuddySpacing.md,
    borderRadius: 12,
  },
  emptyStateButtonText: {
    ...WishYoBuddyTypography.label,
    color: WishYoBuddyColors.background,
    fontWeight: '600',
  },
  fabContainer: {
    position: 'absolute',
    bottom: WishYoBuddySpacing.xl,
    right: WishYoBuddySpacing.md,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: WishYoBuddyColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: WishYoBuddyColors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
});
