import { router } from 'expo-router';
import { File } from 'expo-file-system';
import { fetch } from 'expo/fetch';
import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

export default function PhotoOCR() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
      setText('');
    }
  };

  const extractText = async () => {
    if (!image) {
      Alert.alert('Please select an image first');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      const file = new File(image.uri);

      formData.append('file', file);

      const response = await fetch(
        process.env.EXPO_PUBLIC_OCR_URL || 'http://10.0.2.2:8000/ocr',
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error(`OCR request failed: ${response.status}`);
      }

      const data = await response.json();
      setText(data.text);

    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>

        <View style={styles.backButton}>
          <Button
            title="Back to Main Menu"
            onPress={() => router.replace('/')}
            color="#64748B"
          />
        </View>

        <Text style={styles.title}>
          Photo Optical Character Recognition (OCR)
        </Text>

        <Button
          title="Select Photo"
          onPress={pickImage}
          disabled={loading}
        />

        {image && (
          <Image
            source={{ uri: image.uri }}
            style={styles.image}
          />
        )}

        <View style={styles.button}>
          <Button
            title="Extract Text"
            onPress={extractText}
            disabled={!image || loading}
          />
        </View>

        {loading && <ActivityIndicator size="large" />}

        {text !== '' && (
          <View style={styles.result}>
            <Text style={styles.subtitle}>
              Extracted Text
            </Text>

            <Text selectable>{text}</Text>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },
  container: {
    flexGrow: 1,
    padding: 20,
  },
  backButton: {
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1F2937',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    marginVertical: 20,
  },
  button: {
    marginVertical: 15,
  },
  result: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});