import React, { useState } from 'react';
import { View, Image, ActivityIndicator, StyleSheet } from 'react-native';


const PLACEHOLDER_COLOR = '#1e1e1e'; 

const MovieImage = ({ uri, style, placeholderStyle }) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    if (!uri) {
        return (
            <View style={[styles.container, style, { backgroundColor: PLACEHOLDER_COLOR }]}>
                <View style={styles.errorIndicator}>
                    <ActivityIndicator size="small" color="#999" />
                </View>
            </View>
        );
    }

    return (
        <View style={[styles.container, style]}>            
            
            {!isLoaded && !hasError && (
                <View style={[styles.placeholder, placeholderStyle]}>
                    <ActivityIndicator size="small" color="#999" />
                </View>
            )}
            
            <Image
                source={{ uri }}
                style={[
                    style, 
                   
                    { opacity: isLoaded && !hasError ? 1 : 0 }
                ]}
                resizeMode="cover"
                onLoad={() => setIsLoaded(true)}
                onError={() => {
                    setIsLoaded(true);  
                    setHasError(true); 
                }}
            />

            {hasError && (
                 <View style={[styles.placeholder, placeholderStyle]}>
                    <View style={styles.errorIndicator}>
                        <ActivityIndicator size="small" color="#999" />
                    </View>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'transparent',
    },
    placeholder: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: PLACEHOLDER_COLOR, 
        borderRadius: 8,
    },
    errorIndicator: {
        padding: 10,
        borderRadius: 5,
        backgroundColor: PLACEHOLDER_COLOR,
    }
});

export default MovieImage;