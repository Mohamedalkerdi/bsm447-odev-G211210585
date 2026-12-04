import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import BreedCount from '../components/BreedCount';
import { fetchBreeds } from '../dogApi';
import { colors } from '../theme';

export default function BreedListScreen({ navigation }) {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadBreeds() {
      try {
        const result = await fetchBreeds();
        if (active) setBreeds(result);
      } catch {
        if (active) setError('Köpek ırkları yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBreeds();
    return () => {
      active = false;
    };
  }, [attempt]);

  function retry() {
    setLoading(true);
    setError('');
    setAttempt((current) => current + 1);
  }

  const searchTerm = query.trim().toLowerCase();
  const visibleBreeds = breeds.filter((breed) => breed.name.toLowerCase().includes(searchTerm));

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.feedback}>
          <ActivityIndicator color={colors.accent} />
          <Text style={styles.feedbackText}>Yükleniyor…</Text>
        </View>
      )}
      {error !== '' && (
        <View style={styles.feedback}>
          <Text accessibilityRole="alert" style={styles.feedbackText}>{error}</Text>
          <Pressable accessibilityRole="button" onPress={retry} style={styles.retryButton}>
            <Text style={styles.retryText}>Tekrar dene</Text>
          </Pressable>
        </View>
      )}
      {!loading && error === '' && (
        <>
          <View style={styles.searchField}>
            <View style={styles.searchIcon} importantForAccessibility="no">
              <View style={styles.searchRing} />
              <View style={styles.searchHandle} />
            </View>
            <TextInput
              accessibilityLabel="Köpek ırkı ara"
              placeholder="Köpek ırkı ara..."
              placeholderTextColor={colors.muted}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              value={query}
              onChangeText={setQuery}
              style={styles.searchInput}
            />
            {query !== '' && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Aramayı temizle"
                onPress={() => setQuery('')}
                style={styles.clearSearch}
              >
                <Text style={styles.clearText}>×</Text>
              </Pressable>
            )}
          </View>
          <View style={styles.listHeading}>
            <Text accessibilityRole="header" style={styles.headingText}>Köpek ırkları (E–K)</Text>
            <BreedCount count={visibleBreeds.length} />
          </View>
          <FlatList
            data={visibleBreeds}
            keyExtractor={(breed) => breed.name}
            keyboardDismissMode="on-drag"
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <Text accessibilityLiveRegion="polite" style={[styles.feedback, styles.feedbackText]}>
                {searchTerm ? 'Sonuç bulunamadı' : 'Bu aralıkta ırk bulunamadı.'}
              </Text>
            }
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${item.name}, ${item.subBreedCount} alt ırk`}
                onPress={() => navigation.navigate('Detay', { breed: item })}
                style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
              >
                <View style={styles.rowText}>
                  <Text style={styles.breedName}>{item.name}</Text>
                  <Text style={styles.count}>Alt ırk sayısı: {item.subBreedCount}</Text>
                </View>
                <Text importantForAccessibility="no" style={styles.chevron}>›</Text>
              </Pressable>
            )}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  searchField: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 54,
    paddingLeft: 14,
    borderWidth: 1,
    borderColor: '#A8BAAE',
    borderRadius: 16,
    backgroundColor: colors.surface,
  },
  searchInput: {
    flex: 1,
    minHeight: 52,
    paddingHorizontal: 10,
    paddingVertical: 9,
    color: colors.text,
    fontSize: 16,
  },
  searchIcon: {
    width: 19,
    height: 19,
  },
  searchRing: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.accent,
  },
  searchHandle: {
    position: 'absolute',
    top: 13,
    left: 11,
    width: 7,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.accent,
    transform: [{ rotate: '45deg' }],
  },
  clearSearch: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    color: colors.accent,
    fontSize: 24,
  },
  listHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 18,
    marginBottom: 10,
  },
  headingText: {
    flex: 1,
    color: colors.forest,
    fontSize: 21,
    fontWeight: '700',
  },
  feedback: {
    alignItems: 'center',
    gap: 8,
    marginVertical: 24,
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
  retryText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: '600',
  },
  listContent: {
    gap: 9,
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.surface,
  },
  rowPressed: {
    backgroundColor: colors.soft,
  },
  rowText: {
    flex: 1,
  },
  chevron: {
    color: colors.accent,
    fontSize: 26,
  },
  breedName: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  count: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 4,
  },
});
