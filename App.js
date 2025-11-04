import React from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
// import nommé depuis CardList.js
import { CardList } from './components/CardList';

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar style="auto" />
      <CardList />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f7fb' }
});
