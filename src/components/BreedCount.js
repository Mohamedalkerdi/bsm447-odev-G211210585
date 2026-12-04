import { StyleSheet, Text } from 'react-native';
import { colors } from '../theme';

export default function BreedCount({ count, label = 'ırk' }) {
  return (
    <Text accessibilityLiveRegion="polite" style={styles.count}>
      {count} {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  count: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.soft,
    color: colors.forest,
    fontSize: 14,
    fontWeight: '700',
  },
});
