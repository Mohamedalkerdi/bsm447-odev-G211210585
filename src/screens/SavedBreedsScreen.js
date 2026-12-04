import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import BreedCount from '../components/BreedCount';
import SavedBreedsStatus from '../components/SavedBreedsStatus';
import { useSavedBreeds } from '../context/SavedBreedsContext';
import { colors } from '../theme';

export default function SavedBreedsScreen({ navigation }) {
  const { savedBreeds, requestBreedRemoval, pendingBreedNames, storageStatus, storageError } = useSavedBreeds();

  if (storageStatus !== 'ready') {
    return (
      <View style={styles.centered}>
        <SavedBreedsStatus />
      </View>
    );
  }

  return (
    <FlatList
      data={savedBreeds}
      keyExtractor={(breed) => breed.name}
      contentContainerStyle={styles.listContent}
      ListHeaderComponent={
        <View style={styles.listHeader}>
          <BreedCount count={savedBreeds.length} label="kayıtlı ırk" />
          {storageError !== '' && <SavedBreedsStatus />}
        </View>
      }
      ListEmptyComponent={
        <View style={styles.emptyCard}>
          <Image
            accessible={false}
            source={require('../../assets/android-icon-foreground.png')}
            style={styles.emptyIcon}
          />
          <Text accessibilityRole="header" style={styles.emptyTitle}>Henüz kayıt yok</Text>
          <Text style={styles.message}>Bir ırkın Detay ekranında Kaydet’e dokun.</Text>
        </View>
      }
      renderItem={({ item }) => {
        const pending = pendingBreedNames.has(item.name);

        return (
          <View style={styles.row}>
            <Pressable
              accessibilityRole="button"
              onPress={() => navigation.navigate('Detay', { breed: item })}
              style={({ pressed }) => [styles.details, pressed && styles.pressed]}
            >
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.count}>Alt ırk sayısı: {item.subBreedCount}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={pending ? `${item.name}: İşleniyor…` : `${item.name} kaydını çıkar`}
              accessibilityState={{ busy: pending, disabled: pending }}
              disabled={pending}
              onPress={() => requestBreedRemoval(item.name)}
              style={({ pressed }) => [styles.removeButton, pressed && styles.pressed]}
            >
              <Text style={styles.removeText}>{pending ? 'İşleniyor…' : 'Çıkar'}</Text>
            </Pressable>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 9,
  },
  listHeader: {
    gap: 8,
    paddingBottom: 4,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  emptyCard: {
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  emptyIcon: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: colors.soft,
    tintColor: colors.accent,
  },
  emptyTitle: {
    color: colors.forest,
    fontSize: 19,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    color: colors.muted,
    fontSize: 15,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.surface,
  },
  details: {
    flex: 1,
    paddingVertical: 14,
  },
  name: {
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
  removeButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: colors.soft,
  },
  removeText: {
    color: colors.forest,
    fontSize: 14,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.75,
  },
});
