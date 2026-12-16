import {getApps, initializeApp, type FirebaseApp} from 'firebase/app';
import {getAnalytics, isSupported} from 'firebase/analytics';
import {getDatabase, type Database} from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyDdXQlb1njMfqNuIFvQ_rxVePNHUPWHcmQ',
  authDomain: 'mafya-hake.firebaseapp.com',
  databaseURL: 'https://mafya-hake-default-rtdb.firebaseio.com',
  projectId: 'mafya-hake',
  storageBucket: 'mafya-hake.firebasestorage.app',
  messagingSenderId: '569481579716',
  appId: '1:569481579716:web:1b8b7ceaece43536d44d91',
  measurementId: 'G-VH5KW0HWB6',
};

export const firebaseApp: FirebaseApp =
  getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);

export const rtdb: Database = getDatabase(firebaseApp);

if (typeof window !== 'undefined') {
  void isSupported()
    .then((supported) => {
      if (supported) {
        getAnalytics(firebaseApp);
      }
    })
    .catch(() => {
      // Ignore analytics initialization errors in restricted iframes
    });
}
