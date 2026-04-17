import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ana Sayfa</Text>
      <Text style={styles.subtitle}>Layout ve ekran geçişlerini öğreniyoruz</Text>

      <View style={styles.buttonBox}>
        <Button
          title="Profil ekranına git"
          onPress={() => navigation.navigate('Profile')}
        />
      </View>

      <View style={styles.buttonBox}>
        <Button
          title="Ayarlar ekranına git"
          onPress={() => navigation.navigate('Settings')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
  },
  buttonBox: {
    width: '80%',
    marginBottom: 15,
  },
});

export default HomeScreen;
