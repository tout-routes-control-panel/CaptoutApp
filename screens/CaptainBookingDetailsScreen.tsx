import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  SafeAreaView,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const CaptainBookingDetailsScreen: React.FC<any> = ({ navigation, route }) => {
  const { selectedLanguage } = route.params || {};

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [hours, setHours] = useState('1');

  const getText = (en: string, ar: string) =>
    selectedLanguage === 'Arabic' ? ar : en;

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) setDate(selectedDate);
  };

  const onTimeChange = (event: any, selectedTime?: Date) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const newDate = new Date(date);
      newDate.setHours(selectedTime.getHours());
      newDate.setMinutes(selectedTime.getMinutes());
      setDate(newDate);
    }
  };

  const handleContinue = () => {
    navigation.navigate('DestinationSelection', {
      ...route.params,
      bookingDetails: {
        dateTime: date.toISOString(),
        hours: parseInt(hours),
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{getText('Captain Booking', 'حجز كابتن')}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>{getText('Select Date & Time', 'اختر التاريخ والوقت')}</Text>
        
        <TouchableOpacity style={styles.pickerButton} onPress={() => setShowDatePicker(true)}>
          <Text style={styles.pickerText}>{date.toDateString()}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.pickerButton} onPress={() => setShowTimePicker(true)}>
          <Text style={styles.pickerText}>
            {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onDateChange}
            minimumDate={new Date()}
          />
        )}

        {showTimePicker && (
          <DateTimePicker
            value={date}
            mode="time"
            display="default"
            onChange={onTimeChange}
          />
        )}

        <View style={styles.inputGroup}>
          <Text style={styles.label}>{getText('How many hours?', 'كم عدد الساعات؟')}</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={hours}
            onChangeText={setHours}
            placeholder="1"
          />
        </View>

        <TouchableOpacity style={styles.mainButton} onPress={handleContinue}>
          <Text style={styles.mainButtonText}>{getText('CONTINUE', 'استمرار')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F1E6' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 60,
  },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  backIcon: { fontSize: 28, color: '#001F3F' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#001F3F' },
  content: { padding: 20 },
  label: { fontSize: 16, fontWeight: 'bold', color: '#001F3F', marginBottom: 8, marginTop: 10 },
  pickerButton: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  pickerText: { fontSize: 16, color: '#001F3F' },
  inputGroup: { marginTop: 10 },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#001F3F',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  mainButton: {
    backgroundColor: '#001F3F',
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  mainButtonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
});

export default CaptainBookingDetailsScreen;