import { useState } from "react";
import { View, Text, Button, TextInput, StyleSheet } from "react-native";

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 My Single Page App</Text>

      {/* Counter */}
      <Text style={styles.text}>Button pressed {count} times</Text>
      <Button title="Press Me" onPress={() => setCount(count + 1)} />

      {/* Divider */}
      <View style={styles.divider} />

      {/* Input Form */}
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />
      <Text style={styles.text}>
        {name ? `Hello, ${name} 👋` : "Type your name above"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginVertical: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "#ccc",
    width: "80%",
    marginVertical: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 10,
    width: "80%",
    backgroundColor: "#fff",
  },
});
