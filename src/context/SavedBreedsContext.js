import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState } from 'react';

const SAVED_BREEDS_KEY = '@bsm447/saved-breeds';
const SavedBreedsContext = createContext(null);

function isValidBreed(breed) {
  return (
    typeof breed?.name === 'string' &&
    /^[e-k]/i.test(breed.name) &&
    breed.name === breed.name.trim() &&
    Array.isArray(breed.subBreeds) &&
    breed.subBreeds.every((name) => typeof name === 'string' && name.trim() !== '') &&
    new Set(breed.subBreeds).size === breed.subBreeds.length &&
    breed.subBreedCount === breed.subBreeds.length
  );
}

function parseSavedBreeds(value) {
  if (value === null) return { breeds: [], invalid: false };

  let records;
  try {
    records = JSON.parse(value);
  } catch {
    return { breeds: [], invalid: true };
  }

  if (!Array.isArray(records)) return { breeds: [], invalid: true };

  const breeds = [];
  const names = new Set();
  for (const record of records) {
    if (!isValidBreed(record) || names.has(record.name)) continue;
    const { name, subBreeds, subBreedCount } = record;
    names.add(name);
    breeds.push({ name, subBreeds, subBreedCount });
  }

  return { breeds, invalid: breeds.length !== records.length };
}

export function SavedBreedsProvider({ children }) {
  const [savedBreeds, setSavedBreeds] = useState([]);
  const [storageStatus, setStorageStatus] = useState('loading');
  const [storageError, setStorageError] = useState('');
  const [loadAttempt, setLoadAttempt] = useState(0);
  const writeQueue = useRef(Promise.resolve([]));

  useEffect(() => {
    let active = true;

    async function restoreSavedBreeds() {
      try {
        const value = await AsyncStorage.getItem(SAVED_BREEDS_KEY);
        const { breeds, invalid } = parseSavedBreeds(value);
        if (!active) return;

        writeQueue.current = Promise.resolve(breeds);
        setSavedBreeds(breeds);
        if (invalid) setStorageError('Geçersiz kayıtlar bulundu. Yalnızca geçerli kayıtlar gösteriliyor.');
        setStorageStatus('ready');
      } catch {
        if (!active) return;
        setStorageError('Kaydedilen ırklar okunamadı. Kayıtları tekrar yükleyin.');
        setStorageStatus('readError');
      }
    }

    restoreSavedBreeds();
    return () => {
      active = false;
    };
  }, [loadAttempt]);

  function retryRestore() {
    if (storageStatus !== 'readError') return;
    setStorageStatus('loading');
    setStorageError('');
    setLoadAttempt((attempt) => attempt + 1);
  }

  function updateSavedBreeds(update) {
    if (storageStatus !== 'ready') return;
    setStorageError('');

    // Each operation receives the latest successfully written list.
    writeQueue.current = writeQueue.current.then(async (current) => {
      const next = update(current);
      if (next === current) return current;

      try {
        await AsyncStorage.setItem(SAVED_BREEDS_KEY, JSON.stringify(next));
        setSavedBreeds(next);
        return next;
      } catch {
        setStorageError('Değişiklik kaydedilemedi. Lütfen tekrar deneyin.');
        return current;
      }
    });
  }

  function saveBreed(breed) {
    updateSavedBreeds((current) => {
      if (current.some((savedBreed) => savedBreed.name === breed.name)) {
        return current;
      }

      return [...current, breed];
    });
  }

  function removeBreed(name) {
    updateSavedBreeds((current) => {
      const next = current.filter((breed) => breed.name !== name);
      return next.length === current.length ? current : next;
    });
  }

  function isBreedSaved(name) {
    return savedBreeds.some((breed) => breed.name === name);
  }

  return (
    <SavedBreedsContext.Provider
      value={{ savedBreeds, saveBreed, removeBreed, isBreedSaved, storageStatus, storageError, retryRestore }}
    >
      {children}
    </SavedBreedsContext.Provider>
  );
}

export function useSavedBreeds() {
  return useContext(SavedBreedsContext);
}
