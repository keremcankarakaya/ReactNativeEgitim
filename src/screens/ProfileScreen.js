import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profil Ekranı</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Ad:</Text>
        <Text style={styles.value}>Keremcan</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Bölüm:</Text>
        <Text style={styles.value}>Yazılım Mühendisliği</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Durum:</Text>
        <Text style={styles.value}>Aktif</Text>
      </View>

      <View style={styles.buttonArea}>
        <Button title="Ana sayfaya dön" onPress={() => navigation.navigate('Home')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: 'gray',
  },
  value: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 5,
  },
  buttonArea: {
    marginTop: 20,
  },
});

export default ProfileScreen;
