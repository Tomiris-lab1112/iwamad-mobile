import AsyncStorage from '@react-native-async-storage/async-storage';

// @ts-expect-error Firebase React Native export is missing from web typings
import { getReactNativePersistence } from 'firebase/auth';

export const persistence = getReactNativePersistence(AsyncStorage);