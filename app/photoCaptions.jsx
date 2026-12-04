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

export default function PhotoCaptions() {
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
      setCaption('');
    }
  };

  const generateCaption = async () => {
    if (!image) {
      Alert.alert('Please select an image first');
      return;
    }

    setLoading(true);
    setCaption('');

    try {
      const formData = new FormData();
      const file = new File(image.uri);

      formData.append('file', file);

      const response = await fetch(
        'http://10.0.2.2:8002/caption',
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error(
          `Caption request failed: ${response.status}`
        );
      }

      const data = await response.json();
      setCaption(data.caption);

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
          Photo Captions - BLIP Model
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
            title="Generate Caption"
            onPress={generateCaption}
            disabled={!image || loading}
          />
        </View>

        {loading && (
          <View style={styles.loading}>
            <ActivityIndicator size="large" />
            <Text>Generating caption...</Text>
          </View>
        )}

        {caption !== '' && (
          <View style={styles.result}>
            <Text style={styles.subtitle}>
              Generated Caption
            </Text>

            <Text style={styles.caption} selectable>
              {caption}
            </Text>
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
  loading: {
    alignItems: 'center',
    marginVertical: 20,
    gap: 10,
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
  caption: {
    fontSize: 17,
    lineHeight: 25,
    color: '#1F2937',
  },
});