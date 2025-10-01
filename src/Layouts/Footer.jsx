import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/styles'; 

const Footer = () => {
  return (
    
    <View style={styles.footerContainer}>
      <Text style={styles.footerText}>React Movies @ 2022. Todos os direitos reservados.</Text>
    </View>
  );
};

export default Footer;