import MapView, { Markar } from 'react-native-maps';

import{
    requestForegroundPermissionsAsync,
    getCurrentPositionAsync,
    watchPositionAsync,
    LocationAccuracy,
} from 'expo-location';
import { useEffect, useState } from 'react';

export default function TempoReal(){
    const [location, setLocation] = useState(null);
    const mapRef = useRef(null);

    async function requestLocationPermissions(){
        const {grated} = await requestForegroundPermissionsAsync();
        
        if (grated){
            const currentPosition = await getCurrentPositionAsync();
            setLocation(currentPosition);
            console.log('Localização atual: ', currentPosition);
        }
    }

    useEffect(()=> {
        requestLocationPermissions();
    }, []);
    useEffect(()=> {
        const subscribe = async() => {
            await watchPositionAsync(
                {
                    accuracy: LocationAccuracy.Highest,
                    timeInterval: 100,
                    distanceInterval: 1,
                },
                (response)=> {
                    console.log('Nova localização: ', response);
                    setLocation(response);
                    mapRef.
                }
            )
        }
    })
        
}