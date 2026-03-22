import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function Profile() {
  const router = useRouter();
  const { userEmail } = useLocalSearchParams(); 

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Details</Text>
      
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Email</Text>
        <Text style={styles.infoValue}>{userEmail}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Status</Text>
        <Text style={[styles.infoValue, {color: '#2ecc71'}]}>Verified</Text>
      </View>
      
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backBtnText}>← Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginTop: 60, marginBottom: 20 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  infoLabel: { color: '#adb5bd' },
  infoValue: { fontWeight: '500' },
  backBtn: { marginTop: 40 },
  backBtnText: { color: '#007AFF', fontSize: 16, fontWeight: '600' }
});