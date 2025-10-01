import React from 'react';
import { View } from 'react-native'; 
import styles from '../styles/styles'; 

const Main = ({ children }) => {
  return (
    
    <View style={styles.mainContainer}>
     
      <View style={styles.mainContent}>
        {children}
      </View>
    </View>
  );
};

export default Main;