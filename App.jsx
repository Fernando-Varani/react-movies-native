import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from './src/Pages/HomePage';
import DetailsPage from './src/Pages/DetailsPage'; 

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        
        screenOptions={{
            headerShown: false, 
        }} 
      >
        <Stack.Screen name="Home" component={HomePage} />
       
        <Stack.Screen 
            name="Details" 
            component={DetailsPage}
            options={{ 
                headerShown: true, 
                title: 'Detalhes do Filme',
                headerStyle: { backgroundColor: '#202020' }, // Dark Mode
                headerTintColor: '#fff',
            }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;