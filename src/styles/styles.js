import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const ITEM_MARGIN = 16;
const ITEM_PADDING = 20;

const styles = StyleSheet.create({
    
    appContainer: {
        flex: 1,
        backgroundColor: '#dfdbdbff', 
    },
    topContainerLight: {
        backgroundColor: '#dfdbdbff', 
    },
    mainContent: {        
        paddingHorizontal: ITEM_PADDING,
    },
    
  
    headerContainer: {
        backgroundColor: '#dfdbdbff', 
        width: '100%',
        paddingTop: 10, 
    },
    headerTitle: {
        color: '#000', 
        fontSize: 24,
        fontWeight: 'bold',
    },

    
    searchContainer: {
        marginBottom: 0, 
    },
    filterScrollView: {
        paddingVertical: 10,
        marginBottom: 10,
    },
    filterButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#f0f0f0', 
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    filterButtonActive: {
        backgroundColor: '#007AFF', 
        borderColor: '#007AFF',
    },
    filterButtonText: {
        color: '#000', 
        fontWeight: '600',
    },
    filterButtonTextActive: {
        color: 'white',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f0f0', 
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderWidth: 1,
        borderColor: '#ddd',
        marginBottom: 15,
    },
    searchInput: {
        flex: 1,
        color: '#000', 
        paddingVertical: 8,
        fontSize: 16,
        paddingLeft: 10,
    },
    searchIcon: {
        color: '#999',
        fontSize: 20,
    },

    
    movieListRow: {        
        justifyContent: 'space-between',
        marginBottom: ITEM_MARGIN,
    },
    movieListItem: {        
        width: (width - ITEM_PADDING * 2 - ITEM_MARGIN) / 2, 
        backgroundColor: '#1e1e1e', 
        borderRadius: 8,
        overflow: 'hidden', 
    },
    moviePosterSmall: {
        width: '100%',
        height: 280, 
        resizeMode: 'cover',
    },
    movieInfo: {
        padding: 8,
    },
    movieTitle: {
        color: '#f0f0f0',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
    },
    voteAverage: {
        color: '#e50914', 
        fontSize: 12,
        fontWeight: 'bold',
    },
    
    
    detailCard: {
        padding: 20,
        alignItems: 'center',
    },
    detailPoster: {
        width: '100%',
        height: width * 1.5, 
        borderRadius: 10,
        marginBottom: 20,
        resizeMode: 'cover',
        backgroundColor: 'transparent', 
    },
    detailTitle: {
        color: '#000',
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    detailRating: {
        color: '#e50914',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    detailContent: {
        width: '100%',
        paddingHorizontal: 10,
    },
    detailSynopsisTitle: {
        color: '#000',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 15,
        marginBottom: 5,
    },
    detailText: {
        color: '#5e5c5cff',
        fontSize: 16,
        lineHeight: 24,
        marginBottom: 5,
        textAlign: 'justify',
    },
    detailBold: {
        fontWeight: 'bold',
        color: '#000',
    },
   
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#121212',
    },
    loadingText: {
        color: '#fff',
        marginTop: 10,
    },
    backButton: {
        marginTop: 30,
        backgroundColor: '#e50914',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,
    },
    backButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});

export default styles;