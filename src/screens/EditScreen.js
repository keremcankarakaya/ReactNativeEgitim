/*import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button } from 'react-native';
import { UserContext } from '../context/UserContext';

function EditScreen({ route, navigation }) {
  const { userId } = route.params;
  const { users, updateUser } = useContext(UserContext);

  const user = users.find((item) => item.id === userId);

  const [name, setName] = useState(user ? user.name : '');
  const [email, setEmail] = useState(user ? user.email : '');

  const handleUpdate = () => {
    if (!user) return;

    const updatedUser = {
      ...user,
      name: name,
      email: email,
    };

    updateUser(updatedUser);
    navigation.goBack();
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Kullanıcı bulunamadı</Text>
        <Button title="Geri dön" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kullanıcı Düzenle</Text>

      <TextInput
        style={styles.input}
        placeholder="Ad girin"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="E-posta girin"
        value={email}
        onChangeText={setEmail}
      />

      <Button title="Kaydet" onPress={handleUpdate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    elevation: 2,
  },
});

export default EditScreen;

*/
import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, Alert } from 'react-native';
import { UserContext } from '../context/UserContext';

function EditScreen({ route, navigation }) {
  const { userId } = route.params;
  const { users, updateUser } = useContext(UserContext);

  const user = users.find((item) => item.id === userId);

  const [name, setName] = useState(user ? user.name : '');
  const [email, setEmail] = useState(user ? user.email : '');

  const handleUpdate = () => {
    if (!user) return;

    if (name.trim() === '' || email.trim() === '') {
      Alert.alert('Hata', 'Ad ve e-posta alanı boş bırakılamaz.');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Hata', 'Geçerli bir e-posta giriniz.');
      return;
    }

    const updatedUser = {
      ...user,
      name: name,
      email: email,
    };

    updateUser(updatedUser);
    Alert.alert('Başarılı', 'Kullanıcı bilgileri güncellendi.');
    navigation.goBack();
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Kullanıcı bulunamadı</Text>
        <Button title="Geri dön" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kullanıcı Düzenle</Text>

      <TextInput
        style={styles.input}
        placeholder="Ad girin"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="E-posta girin"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <Button title="Kaydet" onPress={handleUpdate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    elevation: 2,
  },
});

export default EditScreen;
