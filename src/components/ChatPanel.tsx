import { useEffect, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { sendMessage } from '../lib/chat';
import { useChat } from '../hooks/useChat';
import { askNotificationPermission } from '../lib/notifications';
import { useAuth } from '../context/AuthContext';

type Props = {
  eventId: number;
  eventTitle: string;
};

export default function ChatPanel({
  eventId,
  eventTitle,
}: Props) {
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const { messages, status } = useChat(eventId, eventTitle);
  const { user, status: authStatus } = useAuth();

  useEffect(() => {
    void askNotificationPermission();
  }, []);

  async function handleSend() {
    const trimmed = text.trim();

    if (!trimmed || sending || !user) return;

    setSending(true);
    setSendError('');

    try {
      await sendMessage(eventId, trimmed);
      setText('');
    } catch (error) {
      console.error('Failed to send message:', error);
      setSendError('Could not send message. Try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live chat</Text>

      {authStatus === 'loading' ? (
        <Text style={styles.info}>Checking sign-in</Text>
      ) : user ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Write a message"
            value={text}
            onChangeText={setText}
            maxLength={200}
          />

          <Pressable
            style={[
              styles.button,
              (!text.trim() || sending) && styles.disabled,
            ]}
            onPress={handleSend}
            disabled={!text.trim() || sending}
          >
            <Text style={styles.buttonText}>Send</Text>
          </Pressable>

          {sendError ? (
            <Text style={styles.error}>{sendError}</Text>
          ) : null}
        </>
      ) : (
        <Pressable
          style={styles.button}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.buttonText}>
            Sign in to chat
          </Text>
        </Pressable>
      )}

      {status === 'connecting' && (
        <Text style={styles.info}>Connecting...</Text>
      )}

      {status === 'error' && (
        <Text style={styles.info}>No messages yet</Text>
      )}

      {status === 'live' && messages.length === 0 && (
        <Text style={styles.info}>No messages yet</Text>
      )}

      {status === 'live' &&
        [...messages].reverse().map((message) => (
          <Text key={message.id} style={styles.message}>
            {message.author}: {message.text}
          </Text>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  button: {
    minHeight: 44,
    backgroundColor: '#2563EB',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 12,
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  message: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    color: '#1E293B',
  },
  info: {
    color: '#64748B',
    marginBottom: 10,
  },
  error: {
    color: '#DC2626',
    marginBottom: 10,
  },
});
