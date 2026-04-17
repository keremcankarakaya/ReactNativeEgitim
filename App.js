/* import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
function App() {
 return (
 <SafeAreaView style={styles.container}>
 <Text style={styles.text}>Merhaba Code23 🚀</Text>
 </SafeAreaView>
 );
}
const styles = StyleSheet.create({
 container: {
 flex: 1,
 justifyContent: 'center',
 alignItems: 'center',
 },
 text: {
 fontSize: 24,
 fontWeight: 'bold',
 },
});
export default App; */


/* import React, { useState } from 'react';
import { SafeAreaView, Text, StyleSheet, Button } from 'react-native';
function App() {
const [count, setCount] = useState(0);
return (
<SafeAreaView style={styles.container}>
<Text style={styles.text}>Sayaç: {count}</Text>
<Button title="Artır" onPress={() => setCount(count + 1)} />
</SafeAreaView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
},
text: {
fontSize: 24,
marginBottom: 20,
},
});
export default App; */

/* import React, { useState } from 'react';
import { SafeAreaView, Text, StyleSheet, Button } from 'react-native';
function App() {
const [count, setCount] = useState(0);
return (
<SafeAreaView style={styles.container}>
<Text style={styles.text}>Sayaç: {count}</Text>
{count >= 10 ? (
<Text style={{ color: 'green' }}>Harika! 🔥</Text>
) : (
<Text style={{ color: 'red' }}>Devam et 👇</Text>
)}
<Button title="Artır" onPress={() => setCount(count + 1)} />
</SafeAreaView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
},
text: {
fontSize: 24,
marginBottom: 20,
},
});
export default App; */

/*
import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
function App() {
const names = ["Ahmet", "Ayşe", "Mehmet"];
return (
<SafeAreaView style={styles.container}>
{names.map((item, index) => (
<Text key={index} style={styles.text}>{item}</Text>
))}
</SafeAreaView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center', // dikey ortalama
alignItems: 'center', // yatay ortalama
},
text: {
fontSize: 24,
marginBottom: 10,
},
});
export default App; */

/* 
import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
function Hello() {
return <Text style={styles.text}>Merhaba</Text>;
}
function App() {
return (
<SafeAreaView style={styles.container}>
<Hello />
<Hello />
<Hello />
</SafeAreaView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center', // dikey ortala
alignItems: 'center', // yatay ortala
},
text: {
fontSize: 24,
marginBottom: 10,
},
});
export default App; */

/*
import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
// 📌 Veri
const users = [
{ id: 1, name: "Ahmet" },
{ id: 2, name: "Ayşe" },
{ id: 3, name: "Mehmet" }
];
// 📌 Component (props alıyor)
function User({ name }) {
return (
<Text style={styles.text}>
{name}
</Text>
);
}
// 📌 Ana component
function App() {
return (
<SafeAreaView style={styles.container}>
{users.map(user => (
  <User key={user.id} name={user.name} />
))}
</SafeAreaView>
);
}
// 📌 Stil
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center', // dikey ortala
alignItems: 'center', // yatay ortala
},
text: {
fontSize: 22,
marginBottom: 10,
},
});
export default App;
*/

/*
import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
function App() {
const numbers = [2, 7, 12, 5, 20, 3];
return (
<SafeAreaView style={styles.container}>
{numbers.map((num, index) => (
num > 10 ? (
<Text key={index} style={styles.text}>
{num} - Büyük sayı
</Text>
) : null
))}
</SafeAreaView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
},
text: {
fontSize: 20,
marginBottom: 10,
},
});
export default App; */

/*
import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
function App() {
const numbers = [2, 7, 12, 5, 20, 3];
// 10’dan büyükleri filtrele
const filteredNumbers = numbers.filter(num => num > 10);
return (
<SafeAreaView style={styles.container}>
{filteredNumbers.map((item, index) => (
<Text key={index} style={styles.text}>
{item} - Büyük sayı
</Text>
))}
</SafeAreaView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center', // dikey ortala
alignItems: 'center', // yatay ortala
},
text: {
fontSize: 20,
marginBottom: 10,
},
});
export default App;
*/

/*
import React, { useState } from 'react';
import { SafeAreaView, Text, StyleSheet, Button } from 'react-native';

function App() {
const users = [
{ id: 1, name: "Ahmet" },
{ id: 2, name: "Ayşe" },
{ id: 3, name: "Mehmet" }
];

const [showUsers, setShowUsers] = useState(false);
return (
<SafeAreaView style={styles.container}>
<Button
title={showUsers ? "Gizle" : "Göster"}
onPress={() => setShowUsers(!showUsers)}
/>
{}
{showUsers && (
users.map(user => (
<Text key={user.id} style={styles.text}>
{user.name}
</Text>
))
)}
</SafeAreaView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
},
text: {
fontSize: 22,
marginTop: 10,
},
});
export default App;
*/

/*
import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
function App() {
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);
return (
<SafeAreaView style={styles.container}>
{evenNumbers.map((num, index) => (
<Text key={index} style={styles.text}>
{num} - Çift
</Text>
))}
</SafeAreaView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
},
text: {
fontSize: 20,
marginBottom: 10,
},
});
export default App;
*/

/*
import React, { useState } from 'react';
import { Text, TextInput, StyleSheet, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
function App() {
const [name, setName] = useState('');
const [savedName, setSavedName] = useState('');
return (
<SafeAreaView style={styles.container}>
<TextInput
style={styles.input}
placeholder="İsmini yaz"
value={name}
onChangeText={setName}
/>
<Button title="Kaydet" onPress={() => setSavedName(name)} />
<Text style={styles.text}>Kaydedilen isim: {savedName}</Text>
</SafeAreaView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
padding: 20,
},
input: {
width: '80%',
borderWidth: 1,
padding: 10,
marginBottom: 20,
},
text: {
fontSize: 20,
marginTop: 20,
},
});
export default App;
*/

/*
import React, { useState } from 'react';
import { Text, TextInput, StyleSheet, Button, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
function App() {
const [name, setName] = useState('');
const [message, setMessage] = useState('');
// Kaydet butonu
function handleSave() {
if (name.trim() === '') {
setMessage('Lütfen bir isim girin');
} else {
setMessage(`Merhaba, ${name}`);
}
}
// Temizle butonu
function handleClear() {
setName('');
setMessage('');
}
return (
<SafeAreaView style={styles.container}>
<TextInput
style={styles.input}
placeholder="İsmini yaz"
value={name}
onChangeText={setName}
/>
{}
<View style={styles.buttonContainer}>
<Button title="Kaydet" onPress={handleSave} />
<Button title="Temizle" onPress={handleClear} />
</View>
<Text style={styles.text}>{message}</Text>
</SafeAreaView>
);
}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
padding: 20,
},
input: {
width: '80%',
borderWidth: 1,
padding: 10,
marginBottom: 20,
},
text: {
fontSize: 20,
marginTop: 20,
},
});
export default App;
*/

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';
const Stack = createNativeStackNavigator();
function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} 
        options={{ title: 'Ana Sayfa' }} />
        <Stack.Screen name="Profile" component={ProfileScreen} 
        options={{ title: 'Profil' }} />
        <Stack.Screen name="Settings" component={SettingsScreen}
        options={{ title: 'Ayarlar' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
export default App;
