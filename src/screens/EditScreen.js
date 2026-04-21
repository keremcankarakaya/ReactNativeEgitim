import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

function EditScreen({ route, navigation }) {
  const { user, updateUser } = route.params;

  const [name, setName] = useState(user.name);
  const [department, setDepartment] = useState(user.department);

  const handleSave = () => {
    if (name.trim() === '' || department.trim() === '') return;

    const updatedUser = {
      ...user,
      name,
      department,
    };

    updateUser(updatedUser);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kullanıcı Düzenle</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="İsim"
      />

      <TextInput
        style={styles.input}
        value={department}
        onChangeText={setDepartment}
        placeholder="Bölüm"
      />

      <Button title="Kaydet" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
});

export default EditScreen;