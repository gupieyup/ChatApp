import React from 'react';
import { 
  View, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity, 
  Text, 
  Alert, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MessageList } from '../../components/chat/MessageList';
import { ChatInput } from '../../components/chat/ChatInput';
import { useChat } from '../../hooks/useChat';
import { useImagePicker } from '../../hooks/useImagePicker';
import { Colors } from '../../constants/Colors';

interface ChatScreenProps {
  username: string;
  onLogout: () => void;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({ username, onLogout }) => {
  const { messages, sendMessage, sendImage, clearMessages } = useChat(username);
  const { pickImage, takePhoto, isLoading: isImageLoading } = useImagePicker();

  const handleSendMessage = (text: string) => {
    sendMessage(text);
  };

  const handlePickImage = async () => {
    const result = await pickImage();
    if (result) {
      await sendImage(result.uri, result.base64);
    }
  };

  const handleTakePhoto = async () => {
    const result = await takePhoto();
    if (result) {
      await sendImage(result.uri, result.base64);
    }
  };

  const handleClearChat = () => {
    Alert.alert(
      'Hapus Semua Pesan',
      'Apakah Anda yakin ingin menghapus semua riwayat chat?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => clearMessages(),
        },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Keluar',
      'Apakah Anda yakin ingin keluar?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: onLogout,
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Chat App</Text>
          <Text style={styles.headerSubtitle}>{username}</Text>
        </View>
        
        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={styles.headerButton}
            onPress={handleClearChat}
          >
            <Ionicons name="trash-outline" size={22} color={Colors.text.inverse} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.headerButton}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={22} color={Colors.text.inverse} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages with KeyboardAvoidingView */}
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <View style={styles.messagesContainer}>
          <MessageList messages={messages} currentUsername={username} />
        </View>

        {/* Input */}
        <ChatInput
          onSendMessage={handleSendMessage}
          onPickImage={handlePickImage}
          onTakePhoto={handleTakePhoto}
          isImageLoading={isImageLoading}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.inverse,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
});