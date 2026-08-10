import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      {/* Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Ionicons name="school" size={40} color="#07f7f7" />
        </View>

        <Text style={styles.title}>QR Attendance</Text>
      </View>

      {/* Description */}
      <View style={styles.infoContainer}>
        <Text style={styles.heading}>School Event Attendance</Text>

        <Text style={styles.description}>
          Scan QR Codes to record attendance during school activities.
        </Text>
      </View>

      {/* Scan Button */}
      <TouchableOpacity style={styles.scanButton}>
        <Ionicons name="qr-code-outline" size={24} color="#11f3e0" />
        <Text style={styles.scanText}> Scan QR Code</Text>
      </TouchableOpacity>

      {/* History Button */}
      <TouchableOpacity style={styles.historyButton}>
        <Ionicons name="time-outline" size={22} color="#59c5f7" />
        <Text style={styles.historyText}> Attendance History</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#53ada1',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 100,
  },

  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#111',
  },

  infoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },

  heading: {
    fontSize: 24,
    fontWeight: '600',
    color: '#5dd3f7',
    marginBottom: 10,
  },

  description: {
    fontSize: 16, 
    color: '#555',
    textAlign: 'center',
  },

  scanButton: {
    width: '100%',
    height: 60,
    backgroundColor: '#81a2c9',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  scanText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  historyButton: {
    width: '100%',
    height: 60,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  historyText: {
    color: '#000',
    fontSize: 20,
    fontWeight: '500',
  },
});