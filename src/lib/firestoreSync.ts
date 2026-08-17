import { doc, getDoc, setDoc, collection, addDoc, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from './firebase';
import { EmergencyMedicalProfile, AnalysisResult } from '../types';

export const syncMedicalProfileToFirestore = async (userId: string, profile: EmergencyMedicalProfile) => {
  try {
    const profileRef = doc(db, 'users', userId, 'medicalProfile', 'profile');
    await setDoc(profileRef, {
      ...profile,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
    return true;
  } catch (error) {
    console.error('Error syncing medical profile to Firestore:', error);
    return false;
  }
};

export const getMedicalProfileFromFirestore = async (userId: string): Promise<EmergencyMedicalProfile | null> => {
  try {
    const profileRef = doc(db, 'users', userId, 'medicalProfile', 'profile');
    const docSnap = await getDoc(profileRef);
    if (docSnap.exists()) {
      return docSnap.data() as EmergencyMedicalProfile;
    }
    return null;
  } catch (error) {
    console.error('Error fetching medical profile from Firestore:', error);
    return null;
  }
};

export const saveHistoryRecordToFirestore = async (userId: string, record: any) => {
  try {
    const historyCol = collection(db, 'users', userId, 'firstAidHistory');
    await addDoc(historyCol, {
      ...record,
      createdAt: new Date().toISOString(),
    });
    return true;
  } catch (error) {
    console.error('Error saving history record to Firestore:', error);
    return false;
  }
};

export const getHistoryRecordsFromFirestore = async (userId: string) => {
  try {
    const historyCol = collection(db, 'users', userId, 'firstAidHistory');
    const q = query(historyCol, orderBy('timestamp', 'desc'), limit(50));
    const querySnapshot = await getDocs(q);
    const records: any[] = [];
    querySnapshot.forEach((doc) => {
      records.push({ id: doc.id, ...doc.data() });
    });
    return records;
  } catch (error) {
    console.error('Error fetching history records from Firestore:', error);
    return [];
  }
};
