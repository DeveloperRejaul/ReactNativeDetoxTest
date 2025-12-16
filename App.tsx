import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import LoginForm from './LoginForm'

export default function App() {
  const [isLoginVisible, setIsLoginVisible] = useState(false)

  if (isLoginVisible) {
    return (
      <LoginForm
        onLoginSuccess={() => {
          setIsLoginVisible(false)
        }}
      />
    )
  }

  return (
    <View testID="welcome" style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>React Native Detox Test</Text>
      
      <TouchableOpacity
        testID="goToLoginButton"
        style={styles.button}
        onPress={() => setIsLoginVisible(true)}
      >
        <Text style={styles.buttonText}>Go to Login</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
})