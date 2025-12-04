import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { LoginScreen } from '../screens/LoginScreen';
import { ChatScreen } from '../screens/ChatScreen';
import { useAuth } from '../../hooks/useAuth';
import { Colors } from '../../constants/Colors';

export default function App() {
  const { isAuthenticated, currentUser, isLoading, login, register, logout } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <>
      {isAuthenticated && currentUser ? (
        <ChatScreen username={currentUser} onLogout={logout} />
      ) : (
        <LoginScreen onLogin={login} onRegister={register} />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
});