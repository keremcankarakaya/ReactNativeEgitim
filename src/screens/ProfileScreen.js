/*import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

function ProfileScreen({ route, navigation }) {
  const { user } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profil Ekranı</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Ad:</Text>
        <Text style={styles.value}>{user.name}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Bölüm:</Text>
        <Text style={styles.value}>{user.department}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Durum:</Text>
        <Text style={styles.value}>{user.status}</Text>
      </View>

      <View style={styles.buttonArea}>
        <Button title="Ana sayfaya dön" onPress={() => navigation.goBack()} />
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
*/

/*
import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

function ProfileScreen({ route, navigation }) {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profil Ekranı</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Ad:</Text>
        <Text style={styles.value}>{user.name}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Bölüm:</Text>
        <Text style={styles.value}>{user.department}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Durum:</Text>
        <Text style={styles.value}>{user.status}</Text>
      </View>

      <View style={styles.buttonArea}>
        <Button title="Geri dön" onPress={() => navigation.goBack()} />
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
*/

import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

function ProfileScreen({ route, navigation }) {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profil Ekranı</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Ad:</Text>
        <Text style={styles.value}>{user.name}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Kullanıcı Adı:</Text>
        <Text style={styles.value}>{user.username}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>E-posta:</Text>
        <Text style={styles.value}>{user.email}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Telefon:</Text>
        <Text style={styles.value}>{user.phone}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Website:</Text>
        <Text style={styles.value}>{user.website}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Şirket:</Text>
        <Text style={styles.value}>{user.company.name}</Text>
      </View>

      <View style={styles.buttonArea}>
        <Button title="Geri dön" onPress={() => navigation.goBack()} />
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
    fontSize: 18,
    fontWeight: '600',
    marginTop: 5,
  },
  buttonArea: {
    marginTop: 20,
  },
});

export default ProfileScreen;
