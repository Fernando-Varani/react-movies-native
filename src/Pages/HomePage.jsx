import React, { useState } from 'react';
import { View } from 'react-native'; 
import Header from '../Layouts/Header';
import Footer from '../Layouts/Footer';
import MovieBanner from '../components/MovieBanner'; 
import MovieList from '../components/MovieList'; 
import styles from '../styles/styles'; 

const HomePage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState(null); 

    return (
       
        <View style={styles.appContainer || { flex: 1 }}> 
            
            
            <View style={styles.topContainerLight}>
              
                <Header 
                    title="Filmes" 
                    onSearch={setSearchTerm} 
                    onFilter={setActiveFilter} 
                />
                <MovieBanner />
            </View>
            
           
            <MovieList 
                searchTerm={searchTerm} 
                activeFilter={activeFilter} 
            />

            <Footer />
        </View>
    );
};

export default HomePage;