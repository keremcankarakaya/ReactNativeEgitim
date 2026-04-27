import React, { useContext } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { UserContext } from '../context/UserContext';

function ProfileScreen({ route, navigation }) {
  const { userId } = route.params;
  const { users } = useContext(UserContext);

  const user = users.find((item) => item.id === userId);

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Kullanıcı bulunamadı</Text>
        <Button title="Geri dön" onPress={() => navigation.goBack()} />
      </View>
    );
  }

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
        <Text style={styles.value}>{user.company?.name}</Text>
      </View>
      <Button
  title="Düzenle"
  onPress={() => navigation.navigate('Edit', { userId: user.id })}
/>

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