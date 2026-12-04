import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SavedBreedsStatus from '../components/SavedBreedsStatus';
import { useSavedBreeds } from '../context/SavedBreedsContext';
import { fetchBreedImages } from '../dogApi';
import { colors } from '../theme';

function BreedPhoto({ uri, label }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <View style={[styles.photo, styles.photoFallback]}>
        <Text accessibilityLiveRegion="polite" style={styles.feedbackText}>
          Bu fotoğraf yüklenemedi.
        </Text>
      </View>
    );
  }

  return (
    <Image
      accessibilityLabel={label}
      accessible
      source={{ uri }}
      resizeMode="cover"
      style={styles.photo}
      onError={() => setFailed(true)}
    />
  );
}

function BreedPhotos({ breedName }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadImages() {
      try {
        const result = await fetchBreedImages(breedName);
        if (active) setImages(result);
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadImages();
    return () => {
      active = false;
    };
  }, [breedName, attempt]);

  function retry() {
    setLoading(true);
    setError(false);
    setAttempt((current) => current + 1);
  }

  return (
    <View style={styles.gallery}>
      <Text accessibilityRole="header" style={styles.heading}>Fotoğraflar</Text>
      {loading && (
        <View style={styles.feedback}>
          <ActivityIndicator color={colors.accent} />
          <Text accessibilityLiveRegion="polite" style={styles.feedbackText}>
            Fotoğraflar yükleniyor…
          </Text>
        </View>
      )}
      {!loading && error && (
        <View style={styles.feedback}>
          <Text accessibilityRole="alert" style={styles.feedbackText}>
            Fotoğraflar yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={retry}
            style={({ pressed }) => [styles.retryButton, pressed && styles.retryPressed]}
          >
            <Text style={styles.retryText}>Tekrar dene</Text>
          </Pressable>
        </View>
      )}
      {!loading && !error && images.map((uri, index) => (
        <BreedPhoto key={`${index}-${uri}`} uri={uri} label={`${breedName} fotoğrafı ${index + 1}`} />
      ))}
    </View>
  );
}

export default function BreedDetailScreen({ route }) {
  const breed = route.params?.breed;
  const { bottom } = useSafeAreaInsets();
  const { saveBreed, requestBreedRemoval, isBreedSaved, pendingBreedNames, storageStatus, storageError } = useSavedBreeds();
  const saved = isBreedSaved(breed?.name);
  const pending = pendingBreedNames.has(breed?.name);
  const saveLabel = saved ? 'Kaydedilenlerden çıkar' : 'Kaydet';

  function toggleSaved() {
    if (saved) {
      requestBreedRemoval(breed.name);
    } else {
      saveBreed(breed);
    }
  }

  return (
    <ScrollView contentContainerStyle={[styles.container, { paddingBottom: 20 + bottom }]}>
      {breed ? (
        <>
          <View style={styles.summary}>
            <Text accessibilityRole="header" style={styles.name}>{breed.name}</Text>
            <Text style={styles.summaryCount}>Alt ırk sayısı: {breed.subBreedCount}</Text>
            {storageStatus === 'ready' && (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ busy: pending, disabled: pending }}
                disabled={pending}
                onPress={toggleSaved}
                style={({ pressed }) => [styles.saveButton, saved && styles.savedButton, pressed && styles.savePressed]}
              >
                <Text style={[styles.saveText, saved && styles.savedText]}>
                  {pending ? 'İşleniyor…' : saveLabel}
                </Text>
              </Pressable>
            )}
          </View>
          {(storageStatus !== 'ready' || storageError !== '') && (
            <View style={styles.card}>
              <SavedBreedsStatus />
            </View>
          )}
          <View style={styles.card}>
            <Text accessibilityRole="header" style={styles.heading}>Alt Irklar</Text>
            {breed.subBreeds.length > 0 ? (
              <View style={styles.subBreedList}>
                {breed.subBreeds.map((subBreed) => (
                  <Text key={subBreed} style={styles.subBreed}>{subBreed}</Text>
                ))}
              </View>
            ) : (
              <Text style={styles.count}>Bu ırkın alt ırkı bulunmamaktadır.</Text>
            )}
          </View>
          <BreedPhotos key={breed.name} breedName={breed.name} />
        </>
      ) : (
        <Text style={styles.count}>Irk bilgisi bulunamadı.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: 18,
  },
  summary: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: colors.forest,
  },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.surface,
  },
  name: {
    color: colors.background,
    fontSize: 30,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  summaryCount: {
    color: colors.soft,
    fontSize: 15,
    marginTop: 4,
  },
  count: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 6,
  },
  saveButton: {
    minHeight: 48,
    justifyContent: 'center',
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: colors.background,
  },
  savedButton: {
    backgroundColor: colors.soft,
  },
  savePressed: {
    opacity: 0.8,
  },
  saveText: {
    color: colors.forest,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  savedText: {
    color: colors.accent,
  },
  heading: {
    color: colors.forest,
    fontSize: 20,
    fontWeight: '700',
  },
  subBreedList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  subBreed: {
    borderRadius: 8,
    backgroundColor: colors.soft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    color: colors.text,
    fontSize: 15,
  },
  gallery: {
    gap: 12,
  },
  photo: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: 16,
    backgroundColor: colors.soft,
  },
  photoFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  feedback: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 14,
  },
  feedbackText: {
    color: colors.muted,
    fontSize: 15,
    textAlign: 'center',
  },
  retryButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: colors.accent,
  },
  retryPressed: {
    backgroundColor: colors.forest,
  },
  retryText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: '600',
  },
});
