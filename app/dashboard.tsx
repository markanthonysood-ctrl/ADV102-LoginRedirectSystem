import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function Dashboard() {
  const router = useRouter();
  const { userEmail } = useLocalSearchParams();
  const [isLoggedIn, setIsLoggedIn] = useState(true); 

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace('/login');
    }
  }, [isLoggedIn]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Active Session</Text>
        <Text style={styles.welcome}>{userEmail || 'Guest'}</Text>
      </View>

      <TouchableOpacity 
        style={styles.btnSecondary} 
        onPress={() => router.push({
          pathname: '/profile',
          params: { userEmail }
        })}
      >
        <Text style={styles.btnTextDark}>View Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnLogout} onPress={() => setIsLoggedIn(false)}>
        <Text style={styles.btnText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: '#fff', justifyContent: 'center' },
  card: { backgroundColor: '#f1f3f5', padding: 20, borderRadius: 20, marginBottom: 30 },
  label: { color: '#868e96', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 },
  welcome: { fontSize: 22, fontWeight: '600', marginTop: 5 },
  btnSecondary: { backgroundColor: '#e9ecef', padding: 18, borderRadius: 12, marginBottom: 10 },
  btnLogout: { backgroundColor: '#ff6b6b', padding: 18, borderRadius: 12 },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  btnTextDark: { color: '#495057', textAlign: 'center', fontWeight: 'bold' }
});