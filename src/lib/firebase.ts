import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: "AIzaSyC-MbEqGQWXwWyXkcif77CgP2C-AOl_Axg",
  authDomain: 'iwamad-chat-167e8.firebaseapp.com',
  databaseURL:
    'https://iwamad-chat-167e8-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-167e8',
  storageBucket: 'iwamad-chat-167e8.firebasestorage.app',
  messagingSenderId: '454243121511',
  appId: '1:454243121511:web:6fa7ccc2482199efd8d7c2',
};

export const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);

export const auth = initializeAuth(app, {
  persistence,
});
