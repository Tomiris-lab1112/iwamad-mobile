import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../src/context/AuthContext';

export default function HomeScreen() {
  const broken: number = 'text';
  const [likes, setLikes] = useState(0);
  const { user, status } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, World!</Text>
      <Text style={styles.title}>Oraz Tomiris</Text>

      <Text style={styles.likes}>Likes: {likes}</Text>

      <Pressable
        onPress={() => setLikes((current) => current + 1)}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Like</Text>
      </Pressable>

      <Link href="/events" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Events</Text>
        </Pressable>
      </Link>

      {status === 'loading' ? (
        <Text style={styles.status}>
          Checking sign-in...
        </Text>
      ) : user ? (
        <Text style={styles.status}>
          Signed in as {user.email}
        </Text>
      ) : (
        <Text style={styles.status}>
          Not signed in
        </Text>
      )}

      <Link href="/account" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Account</Text>
        </Pressable>
      </Link>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    textAlign: 'center',
  },
  likes: {
    fontSize: 24,
    marginTop: 24,
  },
  button: {
    minHeight: 44,
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
  },
  status: {
    marginTop: 20,
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
  },
});
