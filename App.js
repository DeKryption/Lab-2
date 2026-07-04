import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';
import { View, Text } from 'react-native';

export default function App() {
  return (
    <View style={s.screen}>
      <Image
        source={{ uri: 'https://picsum.photos/150' }}
        style={s.photo}
      />
      <Text style={s.name}>Liston, Janssen Edu (Josol)</Text>
      <Text style={s.bio}>MMA Student · CS126</Text>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex:1, alignItems:'center', justifyContent:'center' },
  photo: { width:120, height:120, borderRadius:60 },
  name: { fontSize:22, fontWeight:'bold', marginTop:12 },
  bio: { fontSize:14, color:'#888' }
});