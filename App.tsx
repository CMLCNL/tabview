/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  Dimensions,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  TabView as NativeTabView,
  NavigationState,
  TabBar,
  SceneRendererProps,
  Route,
} from 'react-native-tab-view';

type TabRoute = Route & {
  key: string;
  title: string;
};

type State = NavigationState<TabRoute>;

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [index, setIndex] = useState(0);
  const [routes] = useState<TabRoute[]>([
    { key: 'first', title: 'First' },
    { key: 'second', title: 'Second' },
    { key: 'third', title: 'Third' },
  ]);

  const renderScene = ({ route }: { route: TabRoute }) => {
    switch (route.key) {
      case 'first':
        return (
          <View style={styles.scene}>
            <Text style={styles.sceneText}>First Content</Text>
            <Text style={styles.subText}>You can add any components here</Text>
          </View>
        );
      case 'second':
        return (
          <View style={styles.sceneSecond}>
            <Text style={styles.sceneText}>Second Content</Text>
            <Text style={styles.subText}>Different content for each tab</Text>
          </View>
        );
      case 'third':
        return (
          <View style={styles.sceneThird}>
            <Text style={styles.sceneText}>Third Content</Text>
            <Text style={styles.subText}>Created with React Native Tab View</Text>
          </View>
        );
      default:
        return null;
    }
  };

  const renderTabBar = (
    props: SceneRendererProps & { navigationState: State }
  ) => (
    <TabBar
      {...props}
      indicatorStyle={styles.indicator}
      style={styles.tabBar}
      labelStyle={styles.label}
      activeColor="#007AFF"
      inactiveColor="#8E8E93"
    />
  );

  return (
    <View style={styles.container}>
      <NativeTabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        renderTabBar={renderTabBar}
        swipeEnabled={false}
        onIndexChange={setIndex}
        initialLayout={{ width: Dimensions.get('window').width }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 100,
  },
  scene: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  sceneSecond: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  sceneThird: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e8e8e8',
  },
  sceneText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subText: {
    fontSize: 16,
    color: '#666',
  },
  tabBar: {
    backgroundColor: '#fff',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  indicator: {
    backgroundColor: '#007AFF',
    height: 3,
  },
  label: {
    fontWeight: '600',
    fontSize: 14,
  },
});

export default App;
