import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import CaptainAuthSelectionScreen from './screens/CaptainAuthSelectionScreen';
import CaptainBookingDetailsScreen from './screens/CaptainBookingDetailsScreen';
import CaptainCarDetailsScreen from './screens/CaptainCarDetailsScreen';
import CaptainDashboardScreen from './screens/CaptainDashboardScreen';
import CaptainGovernorateSelectionScreen from './screens/CaptainGovernorateSelectionScreen';
import CaptainHourlyRateScreen from './screens/CaptainHourlyRateScreen';
import CaptainLoginScreen from './screens/CaptainLoginScreen';
import CaptainRateSettingsScreen from './screens/CaptainRateSettingsScreen';
import CaptainRegisterScreen from './screens/CaptainRegisterScreen';
import CaptainReviewsScreen from './screens/CaptainReviewsScreen';
import CaptainScooterDashboardScreen from './screens/CaptainScooterDashboardScreen';
import CaptainServiceSelectionScreen from './screens/CaptainServiceSelectionScreen';
import CaptainTripHistoryScreen from './screens/CaptainTripHistoryScreen';
import CaptainVehicleTypeSelectionScreen from './screens/CaptainVehicleTypeSelectionScreen';
import DriverRegisterScreen from './screens/DriverRegisterScreen';

import PendingApprovalScreen from './screens/PendingApprovalScreen';
import TripInProgressScreen from './screens/TripInProgressScreen';

import ScooterIntroScreen from './screens/ScooterIntroScreen';


const Stack = createStackNavigator();

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="CaptainAuthSelectionScreen">
        <Stack.Screen name="CaptainAuthSelectionScreen" component={CaptainAuthSelectionScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainLoginScreen" component={CaptainLoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainRegisterScreen" component={CaptainRegisterScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainDashboardScreen" component={CaptainDashboardScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainBookingDetailsScreen" component={CaptainBookingDetailsScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainCarDetailsScreen" component={CaptainCarDetailsScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainGovernorateSelectionScreen" component={CaptainGovernorateSelectionScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainHourlyRateScreen" component={CaptainHourlyRateScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainRateSettingsScreen" component={CaptainRateSettingsScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainReviewsScreen" component={CaptainReviewsScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainScooterDashboardScreen" component={CaptainScooterDashboardScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainServiceSelectionScreen" component={CaptainServiceSelectionScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainTripHistoryScreen" component={CaptainTripHistoryScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CaptainVehicleTypeSelectionScreen" component={CaptainVehicleTypeSelectionScreen} options={{ headerShown: false }} />
        <Stack.Screen name="DriverRegisterScreen" component={DriverRegisterScreen} options={{ headerShown: false }} />

        <Stack.Screen name="PendingApprovalScreen" component={PendingApprovalScreen} options={{ headerShown: false }} />

        <Stack.Screen name="ScooterIntroScreen" component={ScooterIntroScreen} options={{ headerShown: false }} />
        <Stack.Screen name="TripInProgressScreen" component={TripInProgressScreen} options={{ headerShown: false }} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
