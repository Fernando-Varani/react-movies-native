import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context'; 
import { View, Text, StatusBar, StyleSheet } from 'react-native';
import styles from '../styles/styles'; 
import SearchFilterBar from '../components/SearchFilterBar'; 

const Header = ({ title, onSearch, onFilter, useSafeArea = true }) => { 
  
  const HeaderContent = (
    
    <View style={localStyles.contentWrapper}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" /> 
        
        <View style={localStyles.titleWrapper}>
            <View style={localStyles.radioCircle} /> 
            <Text style={styles.headerTitle}>{title}</Text>
        </View>
        
        <SearchFilterBar 
            onSearch={onSearch} 
            onFilter={onFilter} 
        />
    </View>
  );

  if (useSafeArea) {
    
    return <SafeAreaView style={localStyles.safeAreaContainer}>{HeaderContent}</SafeAreaView>;
  }
  
  return HeaderContent;
};

const localStyles = StyleSheet.create({
    safeAreaContainer: {
        backgroundColor: '#dfdbdbff', 
    },
    contentWrapper: {
        backgroundColor: '#dfdbdbff',
    },
    titleWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    radioCircle: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#007AFF',
        marginRight: 10,
    }
});

export default Header;