import { db } from './firebase'
import { doc, setDoc, getDoc } from 'firebase/firestore'

const medicines = [
  { batchNumber: 'BATCH001', name: 'Paracetamol 500mg', manufacturer: 'Sun Pharma', expiryDate: '2026-12-31', authentic: true },
  { batchNumber: 'BATCH002', name: 'Amoxicillin 250mg', manufacturer: 'Cipla Ltd', expiryDate: '2027-03-31', authentic: true },
  { batchNumber: 'BATCH003', name: 'Metformin 500mg', manufacturer: 'Dr. Reddys', expiryDate: '2027-06-30', authentic: true },
  { batchNumber: 'BATCH004', name: 'Atorvastatin 10mg', manufacturer: 'Lupin Pharma', expiryDate: '2026-09-30', authentic: true },
  { batchNumber: 'BATCH005', name: 'Azithromycin 500mg', manufacturer: 'Zydus Cadila', expiryDate: '2027-01-31', authentic: true },
  { batchNumber: 'BATCH006', name: 'Cetirizine 10mg', manufacturer: 'Sun Pharma', expiryDate: '2026-11-30', authentic: true },
  { batchNumber: 'BATCH007', name: 'Omeprazole 20mg', manufacturer: 'Cipla Ltd', expiryDate: '2027-04-30', authentic: true },
  { batchNumber: 'BATCH008', name: 'Ibuprofen 400mg', manufacturer: 'Abbott India', expiryDate: '2026-08-31', authentic: true },
  { batchNumber: 'BATCH009', name: 'Dolo 650mg', manufacturer: 'Micro Labs', expiryDate: '2027-02-28', authentic: true },
  { batchNumber: 'BATCH010', name: 'Pantoprazole 40mg', manufacturer: 'Dr. Reddys', expiryDate: '2027-05-31', authentic: true },
  { batchNumber: 'BATCH011', name: 'Montelukast 10mg', manufacturer: 'Lupin Pharma', expiryDate: '2026-10-31', authentic: true },
  { batchNumber: 'BATCH012', name: 'Losartan 50mg', manufacturer: 'Zydus Cadila', expiryDate: '2027-07-31', authentic: true },
  { batchNumber: 'BATCH013', name: 'Amlodipine 5mg', manufacturer: 'Sun Pharma', expiryDate: '2026-07-31', authentic: true },
  { batchNumber: 'BATCH014', name: 'Clopidogrel 75mg', manufacturer: 'Cipla Ltd', expiryDate: '2027-08-31', authentic: true },
  { batchNumber: 'BATCH015', name: 'Vitamin D3 60000 IU', manufacturer: 'Abbott India', expiryDate: '2027-09-30', authentic: true },
]

export const seedMedicinesIfEmpty = async () => {
  try {
    const existing = await getDoc(doc(db, 'medicines', 'BATCH001'))
    if (false) {
  console.log('✅ Medicines already seeded!')
  return
}
    for (const med of medicines) {
      await setDoc(doc(db, 'medicines', med.batchNumber), med)
      console.log(`Added: ${med.name}`)
    }
    console.log('🎉 All 15 medicines seeded!')
  } catch (err) {
    console.error('Seed error:', err)
  }
}