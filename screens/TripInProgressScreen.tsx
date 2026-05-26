import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, TYPOGRAPHY, SPACING } from '../styles/theme';
import { API_ENDPOINTS } from '../services/api';

interface TripInProgressScreenProps {
  navigation: any;
  route: any;
}

const TripInProgressScreen: React.FC<TripInProgressScreenProps> = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { bookingId, token, selectedLanguage, captainId } = route.params as any;

  const [loading, setLoading] = useState(false);
  const [tripStatus, setTripStatus] = useState('started'); // 'started', 'completed', 'cancelled'

  const getText = (en: string, ar: string) => (selectedLanguage === 'Arabic' ? ar : en);

  useEffect(() => {
    // In a real app, you would fetch live trip data here
    // and update the map, ETA, etc.
    console.log(`Trip ${bookingId} is in progress.`);
  }, [bookingId]);

  const handleEndTrip = async () => {
    Alert.alert(
      getText('End Trip', 'إنهاء الرحلة'),
      getText('Are you sure you want to end this trip?', 'هل أنت متأكد أنك تريد إنهاء هذه الرحلة؟'),
      [
        { text: getText('Cancel', 'إلغاء'), style: 'cancel' },
        {
          text: getText('End', 'إنهاء'),
          onPress: async () => {
            setLoading(true);
            try {
              const response = await fetch(`${API_ENDPOINTS.BOOKING_STATUS(bookingId)}/complete`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ captain_id: captainId }),
              });

              if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to complete trip');
              }

              Alert.alert(getText('Success', 'نجاح'), getText('Trip completed successfully!', 'تم إنهاء الرحلة بنجاح!'));
              setTripStatus('completed');
              navigation.replace('CaptainDashboardScreen', { selectedLanguage, token, captainId });
            } catch (error: any) {
              Alert.alert(getText('Error', 'خطأ'), error.message);
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  const handleCancelTrip = async () => {
    Alert.alert(
      getText('Cancel Trip', 'إلغاء الرحلة'),
      getText('Are you sure you want to cancel this trip?', 'هل أنت متأكد أنك تريد إلغاء هذه الرحلة؟'),
      [
        { text: getText('No', 'لا'), style: 'cancel' },
        {
          text: getText('Yes', 'نعم'),
          onPress: async () => {
            setLoading(true);
            try {
              const response = await fetch(`${API_ENDPOINTS.BOOKING_STATUS(bookingId)}/cancel`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ captain_id: captainId }),
              });

              if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to cancel trip');
              }

              Alert.alert(getText('Success', 'نجاح'), getText('Trip cancelled successfully!', 'تم إلغاء الرحلة بنجاح!'));
              setTripStatus('cancelled');
              navigation.replace('CaptainDashboardScreen', { selectedLanguage, token, captainId });
            } catch (error: any) {
              Alert.alert(getText('Error', 'خطأ'), error.message);
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{getText('Trip in Progress', 'الرحلة جارية')}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.bookingIdText}>{getText('Booking ID:', 'معرف الحجز:')} {bookingId}</Text>
        {/* Placeholder for live map or trip details */}
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapText}>{getText('Live Map View (Coming Soon)', 'عرض الخريطة المباشر (قريباً)')}</Text>
        </View>

        <TouchableOpacity
          style={[styles.button, styles.endButton, loading && styles.disabledButton]}
          onPress={handleEndTrip}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.WHITE} />
          ) : (
            <Text style={styles.buttonText}>{getText('End Trip', 'إنهاء الرحلة')}</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.cancelButton, loading && styles.disabledButton]}
          onPress={handleCancelTrip}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.WHITE} />
          ) : (
            <Text style={styles.buttonText}>{getText('Cancel Trip', 'إلغاء الرحلة')}</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  header: {
    padding: SPACING.MEDIUM,
    backgroundColor: COLORS.PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...TYPOGRAPHY.H3,
    color: COLORS.WHITE,
  },
  content: {
    flex: 1,
    padding: SPACING.MEDIUM,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookingIdText: {
    ...TYPOGRAPHY.BODY_TEXT,
    marginBottom: SPACING.LARGE,
  },
  mapPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.NEUTRAL_LIGHT,
    borderRadius: BORDER_RADIUS.MEDIUM,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.LARGE,
  },
  mapText: {
    ...TYPOGRAPHY.BODY_TEXT,
    color: COLORS.NEUTRAL_DARK,
  },
  button: {
    width: '80%',
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.LARGE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.MEDIUM,
  },
  endButton: {
    backgroundColor: COLORS.SUCCESS,
  },
  cancelButton: {
    backgroundColor: COLORS.ERROR,
  },
  buttonText: {
    ...TYPOGRAPHY.BUTTON_TEXT,
    color: COLORS.WHITE,
  },
  disabledButton: {
    opacity: 0.7,
  },
});

export default TripInProgressScreen;
