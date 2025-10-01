import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity, StatusBar } from 'react-native';
import axios from 'axios';
import { useRoute, useNavigation } from '@react-navigation/native';
import styles from '../styles/styles'; 
import ImagePlaceholder from '../components/ImagePlaceholder'; 


const API_KEY = '7e8e9dec3441ab373109589f3caa2e15'; 
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const DARK_MODE_BACKGROUND = '#dfdbdbff'; 

const DetailsPage = () => {
    const route = useRoute();
    const navigation = useNavigation(); 
    const { movieId } = route.params; 

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchMovieDetails = async () => {
            if (!movieId) { setError(true); setLoading(false); return; }

            try {
                const response = await axios.get(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`);
                setMovie(response.data);
                setError(false);
            } catch (e) {
                console.error("Erro ao buscar detalhes do filme:", e);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchMovieDetails();
    }, [movieId]);

    if (loading) {
        return (
            <View style={[styles.loadingContainer, { backgroundColor: DARK_MODE_BACKGROUND }]}>
                
                <StatusBar barStyle="light-content" backgroundColor={DARK_MODE_BACKGROUND} /> 
                <ActivityIndicator size="large" color="#e50914" />
                <Text style={styles.loadingText}>Carregando Detalhes...</Text>
            </View>
        );
    }

    if (error || !movie) {
        return (
            <View style={[styles.loadingContainer, { backgroundColor: DARK_MODE_BACKGROUND }]}>
                
                <StatusBar barStyle="light-content" backgroundColor={DARK_MODE_BACKGROUND} /> 
                <Text style={styles.loadingText}>
                    Erro ao carregar detalhes do filme. Verifique sua chave API.
                </Text>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>Voltar</Text>
                </TouchableOpacity>
            </View>
        );
    }

   
    return (
        <ScrollView style={{ flex: 1, backgroundColor: DARK_MODE_BACKGROUND }}>
            
           
            <StatusBar barStyle="light-content" backgroundColor={DARK_MODE_BACKGROUND} /> 

            <View style={styles.detailCard}>
                
                <ImagePlaceholder 
                    uri={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : null}
                    style={styles.detailPoster}
                    placeholderStyle={styles.detailPoster}
                />

                <Text style={styles.detailTitle}>{movie.title}</Text>
                <Text style={styles.detailRating}>
                    ★ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                </Text>

                <View style={styles.detailContent}>
                    <Text style={styles.detailSynopsisTitle}>Sinopse</Text>
                    <Text style={styles.detailText}>
                        {movie.overview || 'Sinopse não disponível.'}
                    </Text>

                    <Text style={styles.detailSynopsisTitle}>Detalhes</Text>
                    <Text style={styles.detailText}>
                        <Text style={styles.detailBold}>Lançamento: </Text>
                        {movie.release_date || 'N/A'}
                    </Text>
                    <Text style={styles.detailText}>
                        <Text style={styles.detailBold}>Gêneros: </Text>
                        {movie.genres ? movie.genres.map(g => g.name).join(', ') : 'N/A'}
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
};

export default DetailsPage;