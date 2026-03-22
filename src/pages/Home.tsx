import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import Banner from '../components/Banner';
import NewPlants from '../components/NewPlants';
import AdditionalSections from '../components/AdditionalSections';
import Loading from '../components/Loading';
import { Plant } from '../types';
import { handleFirestoreError, OperationType } from '../utils/firestore';

export default function Home() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const path = 'plants';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(6));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const plantList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Plant[];
      setPlants(plantList);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen">
      <Banner />
      <NewPlants plants={plants} />
      <AdditionalSections />
    </div>
  );
}
