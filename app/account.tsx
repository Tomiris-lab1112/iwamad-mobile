import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [minutes, setMinutes] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    setMinutes(null);

    if (user) {
      user.getIdToken()
        .then((token) => {
          const payload = decodeTokenPayload(token);

          const remaining = Math.round(
            (payload.exp * 1000 - Date.now()) / 60000
          );

          if (active) {
            setMinutes(remaining);
          }
        })
        .catch((error) => {
          console.log('TOKEN ERROR:', error);
        });
    }

    return () => {
      active = false;
    };
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>MY ACCOUNT</Text>

        <Text style={styles.subtitle}>
          Signed in as {user.email}
        </Text>

        {minutes !== null && (
          <Text style={styles.token}>
            Token expires in {minutes} min
          </Text>
        )}
      </View>

      <Pressable
        style={styles.button}
        onPress={() => signOutUser()}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 20,
    paddingTop: 40,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  label: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 17,
    color: '#172554',
    marginBottom: 12,
  },
  token: {
    fontSize: 15,
    color: '#2563EB',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 18,
    borderRadius: 12,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
