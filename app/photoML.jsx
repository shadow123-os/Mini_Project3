import { router } from 'expo-router';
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
import { File } from 'expo-file-system';
import { fetch } from 'expo/fetch';

export default function PhotoML() {
  const [image, setImage] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
      setPredictions([]);
    }
  };

  const classifyImage = async () => {
    if (!image) {
      Alert.alert('Please select an image first');
      return;
    }

    setLoading(true);
    setPredictions([]);

    try {
      const formData = new FormData();
      const file = new File(image.uri);

      formData.append('file', file);

      const response = await fetch(
        'http://10.0.2.2:8001/classify',
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error('Classification request failed');
      }

      const data = await response.json();
      setPredictions(data.predictions);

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
          MobileNetV3 Small - Pretrained Machine Learning Model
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
            title="Classify Image"
            onPress={classifyImage}
            disabled={!image || loading}
          />
        </View>

        {loading && (
          <ActivityIndicator size="large" />
        )}

        {predictions.length > 0 && (
          <View style={styles.result}>
            <Text style={styles.subtitle}>
              Classification Results
            </Text>

            {predictions.map((item, index) => (
              <View key={index} style={styles.prediction}>
                <Text style={styles.label}>
                  {index + 1}. {item.label}
                </Text>

                <Text style={styles.confidence}>
                  {item.confidence}%
                </Text>
              </View>
            ))}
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
    height: 250,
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
    marginBottom: 15,
  },
  prediction: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  label: {
    fontSize: 16,
    flex: 1,
    color: '#1F2937',
  },
  confidence: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2196F3',
  },
});