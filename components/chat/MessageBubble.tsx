import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Message } from '../../types';
import { formatTime } from '../../utils/dateFormatter';
import { Colors } from '../../constants/Colors';

interface MessageBubbleProps {
  message: Message;
  isMyMessage: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isMyMessage }) => {
  return (
    <View style={[
      styles.container,
      isMyMessage ? styles.myMessage : styles.otherMessage
    ]}>
      <View style={[
        styles.bubble,
        isMyMessage ? styles.myBubble : styles.otherBubble
      ]}>
        {message.type === 'text' ? (
          <Text style={[
            styles.text,
            isMyMessage ? styles.myText : styles.otherText
          ]}>
            {message.text}
          </Text>
        ) : (
          <Image 
            source={{ uri: message.imageUri || `data:image/jpeg;base64,${message.imageData}` }}
            style={styles.image}
            resizeMode="cover"
          />
        )}
        
        <View style={styles.footer}>
          <Text style={[
            styles.sender,
            isMyMessage ? styles.mySender : styles.otherSender
          ]}>
            {message.sender}
          </Text>
          <Text style={[
            styles.time,
            isMyMessage ? styles.myTime : styles.otherTime
          ]}>
            {formatTime(message.timestamp)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 4,
    paddingHorizontal: 12,
  },
  myMessage: {
    justifyContent: 'flex-end',
  },
  otherMessage: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '75%',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  myBubble: {
    backgroundColor: Colors.chat.myBubble,
  },
  otherBubble: {
    backgroundColor: Colors.chat.otherBubble,
  },
  text: {
    fontSize: 16,
    lineHeight: 20,
  },
  myText: {
    color: Colors.chat.myText,
  },
  otherText: {
    color: Colors.chat.otherText,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 8,
    marginBottom: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  sender: {
    fontSize: 12,
    fontWeight: '600',
  },
  mySender: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  otherSender: {
    color: Colors.text.secondary,
  },
  time: {
    fontSize: 11,
  },
  myTime: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  otherTime: {
    color: Colors.text.secondary,
  },
});