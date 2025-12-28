import { Stack, useLocalSearchParams } from 'expo-router';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useBusData } from '../../contexts/BusContext';

let MapView, Marker;
if (Platform.OS !== 'web') {
    try {
        const Maps = require('react-native-maps');
        MapView = Maps.default;
        Marker = Maps.Marker;
    } catch (e) {
        console.warn("Maps module not found:", e);
    }
}

export default function BusDetail() {
    const { id } = useLocalSearchParams();
    const { getBusByNumber, getRouteByNumber, routes } = useBusData();

    const bus = getBusByNumber(id);
    let route = null;
    if (bus) {
        // Try by routeNo, then by routeName (case-insensitive, whitespace-insensitive)
        route = getRouteByNumber(bus.routeNo);
        if (!route && bus.routeName) {
            const busRouteNameNorm = (bus.routeName || '').replace(/\s+/g, '').toLowerCase();
            route = (routes || []).find(r =>
                (r.name || '').replace(/\s+/g, '').toLowerCase().includes(busRouteNameNorm)
            );
        }
    }

    if (!bus) {
        return <View style={styles.center}><Text>Bus not found</Text></View>;
    }

    // Placeholder location if not live
    const busLocation = bus.location || {
        latitude: 13.0827, // Chennai default
        longitude: 80.2707,
    };

    return (
        <ScrollView style={styles.container}>
            <Stack.Screen options={{ title: `Bus ${bus.busNumber}` }} />

            {/* Map Section */}
            <View style={styles.mapContainer}>
                {Platform.OS !== 'web' && MapView ? (
                    <MapView
                        style={styles.map}
                        initialRegion={{
                            latitude: busLocation.latitude,
                            longitude: busLocation.longitude,
                            latitudeDelta: 0.0922,
                            longitudeDelta: 0.0421,
                        }}
                    >
                        <Marker
                            coordinate={busLocation}
                            title={bus.busNumber}
                            description={bus.status}
                        />
                    </MapView>
                ) : (
                    <View style={[styles.center, { backgroundColor: '#eee' }]}>
                        <Text>Live Map Tracking (Mobile App Only)</Text>
                        <Text style={{ fontSize: 12, color: '#666', marginTop: 5 }}>
                            Open on Android/iOS to view map.
                        </Text>
                    </View>
                )}
            </View>

            <View style={styles.detailsContainer}>
                <Text style={styles.sectionTitle}>Details</Text>
                <View style={styles.row}>
                    <Text style={styles.label}>Route:</Text>
                    <Text style={styles.value}>{bus.routeName}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Driver:</Text>
                    <Text style={styles.value}>{bus.driverName} ({bus.driverPhone})</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Faculty In-Charge:</Text>
                    <Text style={styles.value}>{bus.facultyInCharge}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Status:</Text>
                    <Text style={[styles.value, { color: bus.status === 'ACTIVE' ? 'green' : 'red' }]}>
                        {bus.status === 'ACTIVE' ? 'Active' : 'Not Driving'}
                    </Text>
                </View>
            </View>

            <View style={styles.stopsContainer}>
                <Text style={styles.sectionTitle}>Route Stops</Text>
                {route && Array.isArray(route.stops) && route.stops.length > 0 ? (
                    route.stops.map((stop, index) => {
                        const covers = Array.isArray(stop.buses) ? stop.buses.some(b => b.busNumber === bus.busNumber) : true;
                        if (!covers) return null;
                        const busStop = Array.isArray(stop.buses) ? stop.buses.find(b => b.busNumber === bus.busNumber) : null;
                        return (
                            <View key={index} style={styles.stopItem}>
                                <View style={styles.stopTime}>
                                    <Text style={styles.timeText}>{busStop && busStop.time ? busStop.time : stop.time}</Text>
                                </View>
                                <View style={styles.stopContent}>
                                    <Text style={styles.stopName}>{stop.name}</Text>
                                </View>
                            </View>
                        );
                    })
                ) : (
                    <Text style={{ color: '#999' }}>No route details available.</Text>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    mapContainer: { height: 250, width: '100%' },
    map: { width: '100%', height: '100%' },
    detailsContainer: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#eee' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' },
    row: { flexDirection: 'row', marginBottom: 8 },
    label: { width: 100, color: '#666', fontWeight: '500' },
    value: { flex: 1, color: '#333', fontWeight: 'bold' },
    stopsContainer: { padding: 20 },
    stopItem: { flexDirection: 'row', marginBottom: 15 },
    stopTime: { width: 60, marginRight: 10 },
    timeText: { color: '#007AFF', fontWeight: 'bold' },
    stopContent: { flex: 1, paddingLeft: 10, borderLeftWidth: 2, borderLeftColor: '#eee' },
    stopName: { fontSize: 16, color: '#444' },
});
