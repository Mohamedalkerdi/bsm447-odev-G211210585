import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';
import BreedListScreen from '../screens/BreedListScreen';
import BreedDetailScreen from '../screens/BreedDetailScreen';
import SavedBreedsScreen from '../screens/SavedBreedsScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.accent,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
  },
};

const headerOptions = {
  headerShadowVisible: false,
  headerStyle: { backgroundColor: colors.background },
  headerTintColor: colors.forest,
  headerTitleStyle: { fontSize: 22, fontWeight: '700' },
};

function ListIcon({ color }) {
  return (
    <View importantForAccessibility="no" style={styles.listIcon}>
      {[1, 2, 3].map((row) => (
        <View key={row} style={styles.iconRow}>
          <View style={[styles.iconDot, { backgroundColor: color }]} />
          <View style={[styles.iconLine, { backgroundColor: color }]} />
        </View>
      ))}
    </View>
  );
}

function SavedIcon({ color }) {
  return (
    <View importantForAccessibility="no" style={[styles.bookmark, { backgroundColor: color }]}>
      <View style={styles.bookmarkNotch} />
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        ...headerOptions,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.forest,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      }}
    >
      <Tab.Screen
        name="Liste"
        component={BreedListScreen}
        options={{ headerTitle: 'PatiRehber', tabBarIcon: ({ color }) => <ListIcon color={color} /> }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedBreedsScreen}
        options={{ tabBarIcon: ({ color }) => <SavedIcon color={color} /> }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={headerOptions}>
        <Stack.Screen name="Sekmeler" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen
          name="Detay"
          component={BreedDetailScreen}
          options={{ headerBackButtonDisplayMode: 'minimal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  listIcon: {
    gap: 3,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  iconDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
  },
  iconLine: {
    width: 12,
    height: 2,
    borderRadius: 1,
  },
  bookmark: {
    width: 14,
    height: 17,
    alignItems: 'center',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    overflow: 'hidden',
  },
  bookmarkNotch: {
    position: 'absolute',
    bottom: -5,
    width: 10,
    height: 10,
    backgroundColor: colors.surface,
    transform: [{ rotate: '45deg' }],
  },
});
