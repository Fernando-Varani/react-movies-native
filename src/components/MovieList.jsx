import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ActivityIndicator, FlatList, View, Text } from 'react-native';
import MovieListItem from './MovieListItem'; 
import { TMDB_API_KEY, TMDB_BASE_URL } from '../config'; 
import styles from '../styles/styles'; 

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        
        if (!TMDB_API_KEY || TMDB_API_KEY === '7e8e9dec3441ab373109589f3caa2e15') {
             throw new Error("Chave de API inválida ou ausente no arquivo config.js.");
        }        
        
        const url = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=pt-BR&page=1`;        
        const response = await axios.get(url);        
        setMovies(response.data.results);
        setLoading(false);
      } catch (err) {
        console.error("Erro na requisição Axios:", err.message);
        setError(err.message.includes("API") 
                 ? err.message 
                 : "Não foi possível carregar os filmes. Verifique sua conexão ou a chave de API.");
        setLoading(false);
      }
    };

    fetchMovies();
  }, []); 
  if (loading) {
    
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e50914" />
        <Text style={styles.loadingText}>Carregando filmes...</Text>
      </View>
    );
  }
  
  if (error) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>{error}</Text>
      </View>
    );
  }
  
  return (
    
    <View style={{ flex: 1, backgroundColor: styles.appContainer.backgroundColor }}>
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <MovieListItem movie={item} />}        
        numColumns={2} 
        columnWrapperStyle={styles.movieListRow}     
        contentContainerStyle={{ 
            paddingHorizontal: 20, 
            paddingTop: 10,
            paddingBottom: 20 
        }} 
        showsVerticalScrollIndicator={false}
      />
    </View>
);
};


export default MovieList;