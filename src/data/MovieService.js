import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/styles';
import { IMAGE_BASE_URL } from '../data/MovieService'; 


const MovieListItem = ({ movie }) => {
    
    const navigation = useNavigation();

    
    const handlePress = () => {
      
        navigation.navigate('Details', { movieId: movie.id });
    };

    
    const imageUrl = movie.poster_path 
        ? { uri: `${IMAGE_BASE_URL}${movie.poster_path}` }
        : require('../../assets/placeholder.png'); 

    return (
        <TouchableOpacity 
            style={styles.listItem} 
            onPress={handlePress}
            activeOpacity={0.7} 
        >
           
            <Image 
                source={imageUrl} 
                style={styles.listItemImage} 
               
                onError={(error) => console.log('Erro ao carregar imagem:', error.nativeEvent.error)}
            />

            
            <View style={styles.listItemDetails}>
                <Text style={styles.listItemTitle} numberOfLines={2}>
                    {movie.title}
                </Text>
                <Text style={styles.listItemRating}>
                    Nota: {movie.vote_average.toFixed(1)} / 10
                </Text>
            </View>
        </TouchableOpacity>
    );
};

export default MovieListItem;
