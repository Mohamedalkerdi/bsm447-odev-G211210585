import { createContext, useContext, useState } from 'react';

const SavedBreedsContext = createContext(null);

export function SavedBreedsProvider({ children }) {
  const [savedBreeds, setSavedBreeds] = useState([]);

  function saveBreed(breed) {
    setSavedBreeds((current) => {
      if (current.some((savedBreed) => savedBreed.name === breed.name)) {
        return current;
      }

      return [...current, breed];
    });
  }

  function removeBreed(name) {
    setSavedBreeds((current) => current.filter((breed) => breed.name !== name));
  }

  function isBreedSaved(name) {
    return savedBreeds.some((breed) => breed.name === name);
  }

  return (
    <SavedBreedsContext.Provider value={{ savedBreeds, saveBreed, removeBreed, isBreedSaved }}>
      {children}
    </SavedBreedsContext.Provider>
  );
}

export function useSavedBreeds() {
  return useContext(SavedBreedsContext);
}
