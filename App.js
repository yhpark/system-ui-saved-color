import { Text, View } from 'react-native';

// The root view is transparent, so the window background color shows through.
export default function App() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: 'white', fontSize: 20 }}>The window color is behind this text</Text>
    </View>
  );
}
