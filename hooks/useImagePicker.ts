import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';

export const useImagePicker = () => {
  const [isLoading, setIsLoading] = useState(false);

  const pickImage = async (): Promise<{ uri: string; base64: string } | null> => {
    try {
      setIsLoading(true);
      
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (!permissionResult.granted) {
        alert('Permission to access camera roll is required!');
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
        base64: true,
      });

      if (!result.canceled && result.assets[0]) {
        return {
          uri: result.assets[0].uri,
          base64: result.assets[0].base64 || '',
        };
      }

      return null;
    } catch (error) {
      console.error('Error picking image:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const takePhoto = async (): Promise<{ uri: string; base64: string } | null> => {
    try {
      setIsLoading(true);
      
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
      
      if (!permissionResult.granted) {
        alert('Permission to access camera is required!');
        return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
        base64: true,
      });

      if (!result.canceled && result.assets[0]) {
        return {
          uri: result.assets[0].uri,
          base64: result.assets[0].base64 || '',
        };
      }

      return null;
    } catch (error) {
      console.error('Error taking photo:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    pickImage,
    takePhoto,
  };
};