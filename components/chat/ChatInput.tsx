import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  onPickImage: () => void;
  onTakePhoto: () => void;
  isImageLoading?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ 
  onSendMessage, 
  onPickImage,
  onTakePhoto,
  isImageLoading = false 
}) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim().length === 0) return;
    onSendMessage(text.trim());
    setText('');
  };

  const handleImagePress = () => {
    Alert.alert(
      'Upload Gambar',
      'Pilih sumber gambar',
      [
        {
          text: 'Kamera',
          onPress: () => {
            onTakePhoto();
          },
        },
        {
          text: 'Galeri',
          onPress: () => {
            onPickImage();
          },
        },
        {
          text: 'Batal',
          style: 'cancel',
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.imageButton}
        onPress={handleImagePress}
        disabled={isImageLoading}
      >
        {isImageLoading ? (
          <ActivityIndicator size="small" color={Colors.primary} />
        ) : (
          <Ionicons name="image" size={24} color={Colors.primary} />
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Tulis pesan..."
        placeholderTextColor={Colors.text.secondary}
        multiline
        maxLength={500}
        returnKeyType="send"
        blurOnSubmit={false}
        onSubmitEditing={handleSend}
      />

      <TouchableOpacity 
        style={[
          styles.sendButton,
          text.trim().length === 0 && styles.sendButtonDisabled
        ]}
        onPress={handleSend}
        disabled={text.trim().length === 0}
      >
        <Ionicons 
          name="send" 
          size={20} 
          color={text.trim().length > 0 ? Colors.text.inverse : Colors.text.secondary} 
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
  },
  imageButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    marginBottom: 4,
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    backgroundColor: Colors.background,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    color: Colors.text.primary,
    paddingTop: 10,
  },
  sendButton: {
    width: 40,
    height: 40,
    backgroundColor: Colors.primary,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    marginBottom: 4,
  },
  sendButtonDisabled: {
    backgroundColor: Colors.background,
  },
});