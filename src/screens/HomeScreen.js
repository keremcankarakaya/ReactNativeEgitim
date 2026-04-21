/*import React from 'react';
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
*/
/*
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  FlatList,
  TouchableOpacity,
} from 'react-native';

function HomeScreen({ navigation }) {
  const users = [
    { id: '1', name: 'Ahmet', department: 'Yazılım Mühendisliği', status: 'Aktif' },
    { id: '2', name: 'Ayşe', department: 'Tıp Fakültesi', status: 'Pasif' },
    { id: '3', name: 'Mehmet', department: 'Makine Mühendisliği', status: 'Aktif' },
    { id: '4', name: 'Zeynep', department: 'Hukuk Fakültesi', status: 'Aktif' },
  ];

  const renderUser = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Profile', { user: item })}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.department}>{item.department}</Text>
      <Text style={styles.status}>Durum: {item.status}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ana Sayfa</Text>
      <Text style={styles.subtitle}>
        Kullanıcı listesi ve ekran geçişlerini öğreniyoruz
      </Text>

      <View style={styles.settingsButton}>
        <Button
          title="Ayarlar ekranına git"
          onPress={() => navigation.navigate('Settings')}
        />
      </View>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={renderUser}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
    color: '#444',
  },
  settingsButton: {
    marginBottom: 20,
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  department: {
    fontSize: 15,
    color: '#666',
    marginBottom: 5,
  },
  status: {
    fontSize: 14,
    color: '#222',
  },
});

export default HomeScreen;
*/
/*
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Button,
} from 'react-native';

function HomeScreen({ navigation }) {
  const [users, setUsers] = useState([
    { id: '1', name: 'Ahmet', department: 'Yazılım', status: 'Aktif' },
    { id: '2', name: 'Ayşe', department: 'Tıp', status: 'Pasif' },
  ]);

  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');

  // kullanıcı ekleme
  const addUser = () => {
    if (name === '' || department === '') return;

    const newUser = {
      id: Date.now().toString(),
      name: name,
      department: department,
      status: 'Aktif',
    };

    setUsers([...users, newUser]);

    setName('');
    setDepartment('');
  };

  const renderUser = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Profile', { user: item })}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.department}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kullanıcı Listesi</Text>

      {}
      <View style={styles.form}>
        <TextInput
          placeholder="İsim gir"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Bölüm gir"
          style={styles.input}
          value={department}
          onChangeText={setDepartment}
        />

        <Button title="Kullanıcı Ekle" onPress={addUser} />
      </View>

      {}
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={renderUser}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  form: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
*/

/*
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Button,
  Alert,
} from 'react-native';

function HomeScreen({ navigation }) {
  const [users, setUsers] = useState([
    { id: '1', name: 'Ahmet', department: 'Yazılım', status: 'Aktif' },
    { id: '2', name: 'Ayşe', department: 'Tıp', status: 'Pasif' },
  ]);

  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');

  const addUser = () => {
    if (name.trim() === '' || department.trim() === '') return;

    const newUser = {
      id: Date.now().toString(),
      name,
      department,
      status: 'Aktif',
    };

    setUsers([...users, newUser]);
    setName('');
    setDepartment('');
  };

  const deleteUser = (id) => {
    const filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
  };

  const confirmDelete = (id, userName) =>{
    Alert.alert(
      'Kullanıcı Sil',
      '${userName} adlı kullanıcıyı silmek istediğinize emin misiniz?',
      [
        {
          text: 'iptal',
          style: 'cancel',
        },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => deleteUser(id),
        },
      ]
    );
  };

  const toggleStatus = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id
        ? {
            ...user,
            status: user.status === 'Aktif' ? 'Pasif' : 'Aktif',
          }
        : user
    );

    setUsers(updatedUsers);
  };

  const renderUser = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={() => navigation.navigate('Profile', { user: item })}
      >
        <Text style={styles.name}>{item.name}</Text>
        <Text>Bölüm: {item.department}</Text>
        <Text>Durum: {item.status}</Text>
      </TouchableOpacity>

      <View style={styles.buttonRow}>
        <Button
          title="Durumu Değiştir"
          onPress={() => toggleStatus(item.id)}
        />
        <Button
          title="Sil"
          onPress={() => confirmDelete(item.id, item.name)}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kullanıcı Listesi</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="İsim gir"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Bölüm gir"
          style={styles.input}
          value={department}
          onChangeText={setDepartment}
        />

        <Button title="Kullanıcı Ekle" onPress={addUser} />
      </View>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={renderUser}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  form: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  buttonRow: {
    marginTop: 10,
    gap: 10,
  },
});

export default HomeScreen;
*/
/*
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Button,
  Alert,
} from 'react-native';

function HomeScreen({ navigation }) {
  const [users, setUsers] = useState([
    { id: '1', name: 'Ahmet', department: 'Yazılım', status: 'Aktif' },
    { id: '2', name: 'Ayşe', department: 'Tıp', status: 'Pasif' },
  ]);

  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');

  const addUser = () => {
    if (name.trim() === '' || department.trim() === '') return;

    const newUser = {
      id: Date.now().toString(),
      name,
      department,
      status: 'Aktif',
    };

    setUsers([...users, newUser]);
    setName('');
    setDepartment('');
  };

  const deleteUser = (id) => {
    const filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
  };

  const confirmDelete = (id, userName) => {
    Alert.alert(
      'Kullanıcı Sil',
      `${userName} adlı kullanıcıyı silmek istediğinize emin misiniz?`,
      [
        {
          text: 'İptal',
          style: 'cancel',
        },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => deleteUser(id),
        },
      ]
    ); };

  const toggleStatus = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id
        ? {
            ...user,
            status: user.status === 'Aktif' ? 'Pasif' : 'Aktif',
          }
        : user
    );

    setUsers(updatedUsers);
  };

  const renderUser = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={() => navigation.navigate('Profile', { user: item })}
      >
        <Text style={styles.name}>{item.name}</Text>
        <Text>Bölüm: {item.department}</Text>
        <Text>Durum: {item.status}</Text>
      </TouchableOpacity>

      <View style={styles.buttonRow}>
        <Button
          title="Durumu Değiştir"
          onPress={() => toggleStatus(item.id)}
        />
        <Button
          title="Sil"
          onPress={() => confirmDelete(item.id, item.name)}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kullanıcı Listesi</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="İsim gir"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Bölüm gir"
          style={styles.input}
          value={department}
          onChangeText={setDepartment}
        />

        <Button title="Kullanıcı Ekle" onPress={addUser} />
      </View>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={renderUser}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  form: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  buttonRow: {
    marginTop: 10,
    gap: 10,
  },
});

export default HomeScreen;
*/

/*
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Button,
  Alert,
} from 'react-native';

function HomeScreen({ navigation }) {
  const [users, setUsers] = useState([
    { id: '1', name: 'Ahmet', department: 'Yazılım', status: 'Aktif' },
    { id: '2', name: 'Ayşe', department: 'Tıp', status: 'Pasif' },
  ]);

  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');

  const addUser = () => {
    if (name.trim() === '' || department.trim() === '') return;

    const newUser = {
      id: Date.now().toString(),
      name,
      department,
      status: 'Aktif',
    };

    setUsers([...users, newUser]);
    setName('');
    setDepartment('');
  };

  const deleteUser = (id) => {
    const filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
  };

  const confirmDelete = (id, userName) => {
    Alert.alert(
      'Kullanıcı Sil',
      `${userName} adlı kullanıcıyı silmek istediğinize emin misiniz?`,
      [
        {
          text: 'İptal',
          style: 'cancel',
        },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => deleteUser(id),
        },
      ]
    ); };
  

  const toggleStatus = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id
        ? {
            ...user,
            status: user.status === 'Aktif' ? 'Pasif' : 'Aktif',
          }
        : user
    );

    setUsers(updatedUsers);
  };

  const updateUser = (updatedUser) => {
  const updatedUsers = users.map((user) =>
    user.id === updatedUser.id ? updatedUser : user
  );

  setUsers(updatedUsers);
};

  const renderUser = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={() => navigation.navigate('Edit', { user: item, updateUser: updateUser, })}
      >
        <Text style={styles.name}>{item.name}</Text>
        <Text>Bölüm: {item.department}</Text>
        <Text>Durum: {item.status}</Text>
      </TouchableOpacity>

      <View style={styles.buttonRow}>
        <Button
          title="Durumu Değiştir"
          onPress={() => toggleStatus(item.id)}
        />
        <Button
          title="Sil"
          onPress={() => confirmDelete(item.id, item.name)}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kullanıcı Listesi</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="İsim gir"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Bölüm gir"
          style={styles.input}
          value={department}
          onChangeText={setDepartment}
        />

        <Button title="Kullanıcı Ekle" onPress={addUser} />
      </View>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={renderUser}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  form: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  buttonRow: {
    marginTop: 10,
    gap: 10,
  },
});

export default HomeScreen;
*/

/*
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

function HomeScreen() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>API'den Gelen Kullanıcılar</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.email}</Text>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
*/
/*
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

function HomeScreen() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => setError('Veri alınamadı'))
      .finally(() => setLoading(false));
      
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Yükleniyor...</Text>
      </View>
    );
  }

  if (error !== '') {
    return (
      <View style={styles.container}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>API'den Gelen Kullanıcılar</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.email}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
*/
/*
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

function HomeScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.log('Hata:', error))
      .finally(() => setLoading(false));
  }, []);

  const renderUser = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Profile', { user: item })}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.email}</Text>
      <Text>{item.company.name}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>API'den Gelen Kullanıcılar</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderUser}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  loadingText: {
    fontSize: 22,
    textAlign: 'center',
    marginTop: 50,
  },
});

export default HomeScreen;
*/

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';

function HomeScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.log('Hata:', error))
      .finally(() => setLoading(false));
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderUser = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Profile', { user: item })}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.email}</Text>
      <Text>{item.company.name}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>API'den Gelen Kullanıcılar</Text>

      <TextInput
        style={styles.input}
        placeholder="Kullanıcı ara..."
        value={searchText}
        onChangeText={setSearchText}
      />

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderUser}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Eşleşen kullanıcı bulunamadı.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  loadingText: {
    fontSize: 22,
    textAlign: 'center',
    marginTop: 50,
  },
});

export default HomeScreen;
