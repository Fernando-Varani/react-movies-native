import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/styles'; 
import { IMAGE_BASE_URL } from '../config'; 
import ImagePlaceholder from './ImagePlaceholder'; 

const MovieListItem = ({ movie }) => {
    
    const navigation = useNavigation();
    const handlePress = () => {        
        navigation.navigate('Details', { movieId: movie.id });
    };

    
    const posterUrl = movie.poster_path 
        ? { uri: `${IMAGE_BASE_URL}${movie.poster_path}` } : null;     
    const posterHeight = 250; 
    
    return (
        
        <TouchableOpacity 
            style={styles.movieListItem} 
            onPress={handlePress}
            activeOpacity={0.7} 
        >           
            
            {posterUrl ? (
                
                <Image 
                    source={posterUrl} 
                   
                    style={styles.moviePosterSmall} 
                    onError={(error) => console.log('Erro ao carregar imagem:', error.nativeEvent.error)}
                />
            ) : (
                
                <ImagePlaceholder 
                    width={'100%'} 
                    height={posterHeight} 
                />
            )}

           
            <View style={styles.movieInfo}>
             
                <Text style={styles.movieTitle} numberOfLines={2}>
                    {movie.title}
                </Text>
                
                <Text style={styles.voteAverage}>
                    ★ {movie.vote_average.toFixed(1)}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

export default MovieListItem;