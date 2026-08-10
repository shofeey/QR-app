import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import {
  Button,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const COLORS = {
  background: '#f5f9ff',
  card: 'rgba(255,255,255,0.9)',
  textPrimary: '#0f172a',
  textSecondary: '#64748b',
  primary: '#1565C0',
};

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [lastData, setLastData] = useState<string | null>(null);

  // Camera permission is still being checked
  if (!permission) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.permissionContainer}>
          <Text style={styles.title}>Checking Camera Permission...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Camera permission has not been granted
  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.permissionContainer}>
          <Text style={styles.title}>Camera Permission Needed</Text>

          <Text style={styles.subtitle}>
            We need access to your camera to scan QR codes.
          </Text>

          <Button
            title="Grant Permission"
            onPress={requestPermission}
          />
        </View>
      </SafeAreaView>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    setScanned(true);
    setLastData(data);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <CameraView
          style={styles.camera}
          facing="back"
          barcodeScannerSettings={{
            barcodeTypes: ['qr'],
          }}
          onBarcodeScanned={
            scanned ? undefined : handleBarCodeScanned
          }
        />

        <View style={styles.overlay}>
          <Text style={styles.overlayText}>
            {scanned
              ? 'QR Code detected!'
              : 'Point your camera at a QR code'}
          </Text>

          {scanned && lastData && (
            <Text style={styles.scanResult}>
              {lastData}
            </Text>
          )}

          {scanned && (
            <Button
              title="Scan Again"
              onPress={() => {
                setScanned(false);
                setLastData(null);
              }}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  camera: {
    ...StyleSheet.absoluteFillObject,
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },

  overlay: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 60,
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },

  overlayText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 6,
    textAlign: 'center',
  },

  scanResult: {
    fontSize: 14,
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 12,
  },
});