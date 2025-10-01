import React, { useState, useEffect, useRef } from 'react';
import { View, TextInput, ScrollView, Text, TouchableOpacity, StyleSheet, Animated, Easing, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import styles from '../styles/styles'; 

const { width } = Dimensions.get('window');


const categories = [
    { id: 1, name: 'PÓS-APOCALÍPTICO', hasNotification: true },
    { id: 2, name: 'ASSALTO' },
    { id: 3, name: 'SUPER-HERÓI' },
    { id: 4, name: 'COMÉDIA' },
    { id: 5, name: 'AÇÃO' },
    { id: 6, name: 'TERROR' },
];


const RippleDot = () => {
    const scaleAnim = useRef(new Animated.Value(0.5)).current; 
    const opacityAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        const rippleSequence = Animated.sequence([
            Animated.parallel([
                Animated.timing(scaleAnim, {
                    toValue: 2.5,
                    duration: 1500,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 0,
                    duration: 1500,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: true,
                }),
            ]),
            Animated.timing(scaleAnim, { toValue: 0.5, duration: 0, useNativeDriver: true }),
            Animated.timing(opacityAnim, { toValue: 1, duration: 0, useNativeDriver: true }),
        ]);

        const wave = Animated.loop(rippleSequence);
        wave.start();

        return () => {
            wave.stop();
        };
    }, []);

    return (
        <View style={localStyles.dotContainer}>
            <Animated.View 
                style={[
                    localStyles.rippleCircle, 
                    { 
                        transform: [{ scale: scaleAnim }],
                        opacity: opacityAnim,
                    }
                ]} 
            />
            <View style={localStyles.centerDot} />
        </View>
    );
};


const FilterChip = ({ category, isActive, onPress }) => {
    return (
        <TouchableOpacity
            style={{ marginRight: 10 }}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                
                <View 
                    style={[
                        localStyles.chipBody,
                        isActive && localStyles.chipBodyActive,
                    ]}
                >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        {/* Ponto de Notificação (Onda) */}
                        {category.hasNotification && <RippleDot />} 
                        <Text style={[
                            localStyles.chipText,
                            isActive && localStyles.chipTextActive,
                        ]}>
                            {category.name}
                        </Text>
                    </View>
                </View>

              
                <View 
                    style={[
                        localStyles.chipArrow,
                        isActive && localStyles.chipArrowActive,
                    ]} 
                />
            </View>
        </TouchableOpacity>
    );
};



const SearchFilterBar = ({ onSearch, onFilter }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState(null); 

    const handleSearch = (text) => {
        setSearchTerm(text);
        onSearch(text); 
    };

    const handleFilterPress = (category) => {
        const newFilter = activeFilter === category.id ? null : category.id;
        setActiveFilter(newFilter);
        onFilter(newFilter ? category.name : null); 
    };

    return (
        <View style={styles.searchContainer}>
            
            <ScrollView 
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[styles.filterScrollView, { paddingHorizontal: 20 }]}
            >
                {categories.map((category) => {
                    const isActive = activeFilter === category.id;
                    return (
                        <FilterChip
                            key={category.id}
                            category={category}
                            isActive={isActive}
                            onPress={() => handleFilterPress(category)}
                        />
                    );
                })}
            </ScrollView>

            <View style={{ paddingHorizontal: 20 }}> 
                <View style={styles.searchBar}>
                    
                    <Ionicons name="search" style={styles.searchIcon} />
                    
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Pesquisar um filme..."
                        placeholderTextColor="#999"
                        value={searchTerm}
                        onChangeText={handleSearch}
                    />

                    <View style={localStyles.searchDotWrapper}>
                        <RippleDot />
                    </View>
                </View>
            </View>
        </View>
    );
};


const localStyles = StyleSheet.create({
    
    dotContainer: {
        width: 8,
        height: 8,
        marginRight: 6,
        justifyContent: 'center', 
        alignItems: 'center',
    },
    centerDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#007AFF',
        zIndex: 2,
    },
    rippleCircle: {
        position: 'absolute',
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(0, 122, 255, 0.4)',
        zIndex: 1,
    },
    searchDotWrapper: {
        position: 'absolute',
        top: 0,
        right: 0,
        paddingRight: 10, 
        paddingTop: 5,
    },

  
    chipBody: {
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 15,        
        paddingVertical: 5,         
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        borderTopRightRadius: 0, 
        borderBottomRightRadius: 0, 
        height: 30,
        justifyContent: 'center',
    },
    chipBodyActive: {
        backgroundColor: '#007AFF', 
    },
    chipText: {
        color: '#000',
        fontWeight: '600',
        fontSize: 13, 
    },
    chipTextActive: {
        color: 'white',
    },
    chipArrow: {
        width: 0,
        height: 0,       
        borderTopWidth: 15, 
        borderBottomWidth: 15,         
        borderLeftWidth: 8, 
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: '#f0f0f0', 
        backgroundColor: 'transparent',
    },
    chipArrowActive: {
        borderLeftColor: '#007AFF', 
    },
});

export default SearchFilterBar;