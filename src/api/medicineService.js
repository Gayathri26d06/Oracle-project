import { db } from './firebase';
import { doc, getDoc, collection, addDoc } from 'firebase/firestore';

// Verify medicine by batch number
export const verifyMedicine = async (batchNumber) => {
  const docRef = doc(db, 'medicines', batchNumber);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { authentic: true, data: docSnap.data() };
  } else {
    return { authentic: false };
  }
};

// Submit a fake medicine report
export const reportFakeMedicine = async (data) => {
  await addDoc(collection(db, 'reports'), data);
};