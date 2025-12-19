import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Hello World, I am an Apple TV</Text>
      <Pressable
        hasTVPreferredFocus={true} 
        style={({ focused, pressed }) => [
          styles.buttonBase,
          focused && styles.buttonFocused,
          pressed && styles.buttonPressed
        ]}
        onPress={() => alert('Hello World!')}
      >
        {({ focused }) => (
          <Text style={[styles.buttonText, focused && styles.buttonTextFocused]}>
            Restaurant App
          </Text>
        )}
      </Pressable>

      <Pressable
        style={({ focused, pressed }) => [
          styles.buttonBase,
          focused && styles.buttonFocused,
          pressed && styles.buttonPressed
        ]}
        onPress={() => alert('Welcome to the Salon App!')}
      >
        {({ focused }) => (
          <Text style={[styles.buttonText, focused && styles.buttonTextFocused]}>
            Salon APP
          </Text>
        )}
      </Pressable>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    color: 'white',
    fontSize: 32,
    marginBottom: 40,
    fontWeight: '300',
  },
  buttonBase: {
    backgroundColor: '#333333',
    paddingVertical: 18,
    paddingHorizontal: 60,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    marginVertical: 15, 
    width: 350, 
    alignItems: 'center',
  },
  buttonFocused: {
    backgroundColor: '#FF6600',
    borderColor: '#FFFFFF',
    transform: [{ scale: 1.1 }], 
    elevation: 10,
  },
  buttonPressed: {
    backgroundColor: '#CC5200',
    transform: [{ scale: 1.0 }],
  },
  buttonText: {
    color: '#CCCCCC',
    fontSize: 24,
    fontWeight: 'bold',
  },
  buttonTextFocused: {
    color: '#FFFFFF',
  },
});