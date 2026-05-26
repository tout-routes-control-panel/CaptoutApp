/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import notifee, { EventType } from '@notifee/react-native';

/**
 * ================= BACKGROUND MESSAGE HANDLER =================
 * This handler runs when the app is in the background or closed.
 * It processes incoming FCM notifications for ride requests.
 */
messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  console.log('Message handled in the background!', remoteMessage);

  try {
    // Extract notification data
    const { notification, data } = remoteMessage;
    const title = notification?.title || data?.title || 'New Ride Request';
    const body = notification?.body || data?.body || 'You have a new ride request';
    const rideId = data?.ride_id || data?.booking_id || null;
    const riderName = data?.rider_name || 'A rider';
    const pickupLocation = data?.pickup_location || 'Pickup location';
    const fare = data?.fare || 'N/A';

    // Display local notification using Notifee
    await notifee.displayNotification({
      title: title,
      body: body,
      android: {
        channelId: 'ride_requests',
        smallIcon: 'ic_launcher', // Make sure this icon exists in your drawable folder
        pressAction: {
          id: 'default',
        },
        // Add big text for more details
        style: {
          type: 1, // BigTextStyle
          text: `${body}\n\nRider: ${riderName}\nPickup: ${pickupLocation}\nFare: ${fare}`,
        },
        // Priority and importance for high visibility
        importance: 4, // IMPORTANCE_MAX
        priority: 'high',
      },
      ios: {
        sound: 'default',
      },
      data: {
        ride_id: rideId,
        rider_name: riderName,
        pickup_location: pickupLocation,
        fare: fare,
      },
    });

    // Log the notification for debugging
    console.log('Background notification displayed:', {
      title,
      body,
      rideId,
      riderName,
    });
  } catch (error) {
    console.error('Error handling background message:', error);
  }
});

/**
 * ================= FOREGROUND MESSAGE HANDLER =================
 * This handler runs when the app is in the foreground.
 * It displays notifications even when the app is open.
 */
messaging().onMessage(async (remoteMessage) => {
  console.log('Message received in foreground!', remoteMessage);

  try {
    const { notification, data } = remoteMessage;
    const title = notification?.title || data?.title || 'New Ride Request';
    const body = notification?.body || data?.body || 'You have a new ride request';
    const rideId = data?.ride_id || data?.booking_id || null;
    const riderName = data?.rider_name || 'A rider';
    const pickupLocation = data?.pickup_location || 'Pickup location';
    const fare = data?.fare || 'N/A';

    // Display notification using Notifee
    await notifee.displayNotification({
      title: title,
      body: body,
      android: {
        channelId: 'ride_requests',
        smallIcon: 'ic_launcher',
        pressAction: {
          id: 'default',
        },
        style: {
          type: 1, // BigTextStyle
          text: `${body}\n\nRider: ${riderName}\nPickup: ${pickupLocation}\nFare: ${fare}`,
        },
        importance: 4,
        priority: 'high',
      },
      ios: {
        sound: 'default',
      },
      data: {
        ride_id: rideId,
        rider_name: riderName,
        pickup_location: pickupLocation,
        fare: fare,
      },
    });

    console.log('Foreground notification displayed:', {
      title,
      body,
      rideId,
    });
  } catch (error) {
    console.error('Error handling foreground message:', error);
  }
});

/**
 * ================= NOTIFICATION PRESS HANDLER =================
 * This handler runs when the user taps on a notification.
 * It can navigate to the ride details screen or perform other actions.
 */
notifee.onForegroundEvent(({ type, detail }) => {
  if (type === EventType.PRESS) {
    console.log('Notification pressed:', detail.notification);
    // You can navigate to the ride details screen here if needed
    // This will be handled by the App component via deep linking
  }
});

/**
 * ================= PERSISTENT ONLINE STATUS INITIALIZATION =================
 * This ensures that the Captain's online status is restored when the app restarts.
 */
const initializePersistentOnlineStatus = async () => {
  try {
    const savedOnlineStatus = await AsyncStorage.getItem('captain_online_status');
    const captainToken = await AsyncStorage.getItem('captain_token');
    const captainId = await AsyncStorage.getItem('captain_id');

    if (savedOnlineStatus === 'true' && captainToken && captainId) {
      console.log('Restoring Captain online status on app start...');
      
      // Optionally, you can sync with the server to confirm the status
      // This prevents inconsistency if the server state differs
      try {
        const response = await fetch('https://toutsroutes.com/api/captains/me/online-status', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${captainToken}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          const serverOnlineStatus = data?.data?.is_online || data?.is_online;
          
          // If server shows offline but we had it saved as online, update it
          if (!serverOnlineStatus) {
            console.log('Server shows offline, updating to online...');
            await fetch('https://toutsroutes.com/api/captains/me/online-status', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${captainToken}`,
              },
              body: JSON.stringify({ is_online: true }),
            });
          }
        }
      } catch (syncError) {
        console.log('Could not sync online status with server:', syncError);
      }
    }
  } catch (error) {
    console.error('Error initializing persistent online status:', error);
  }
};

// Initialize persistent online status when the app starts
initializePersistentOnlineStatus();

/**
 * ================= HEARTBEAT SERVICE =================
 * This service periodically sends a heartbeat to the server to maintain the online status.
 * It runs in the background and keeps the Captain online even if the app is minimized.
 */
const startHeartbeatService = async () => {
  try {
    const captainToken = await AsyncStorage.getItem('captain_token');
    const savedOnlineStatus = await AsyncStorage.getItem('captain_online_status');

    if (savedOnlineStatus === 'true' && captainToken) {
      // Send heartbeat every 30 seconds
      setInterval(async () => {
        try {
          await fetch('https://toutsroutes.com/api/captains/me/heartbeat', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${captainToken}`,
            },
            body: JSON.stringify({ timestamp: new Date().toISOString() }),
          });
          console.log('Heartbeat sent');
        } catch (error) {
          console.error('Heartbeat failed:', error);
        }
      }, 30000); // 30 seconds
    }
  } catch (error) {
    console.error('Error starting heartbeat service:', error);
  }
};

// Start the heartbeat service
startHeartbeatService();

AppRegistry.registerComponent(appName, () => App);
