import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Platform, ScrollView, StyleSheet, Text, View, TouchableOpacity, StatusBar } from 'react-native';
import { useBusData } from '../../contexts/BusContext';
import { COLORS, SHADOWS } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';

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
    const router = useRouter();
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
        return (
            <View style={styles.center}>
                <Ionicons name="alert-circle-outline" size={48} color={COLORS.error} />
                <Text style={styles.errorText}>Bus not found</Text>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // Placeholder location if not live
    const busLocation = bus.location || {
        latitude: 13.0827, // Chennai default
        longitude: 80.2707,
    };

    return (
        <View style={styles.mainContainer}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Bus {bus.busNumber}</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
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
                        <View style={[styles.center, { backgroundColor: COLORS.background }]}>
                            <Ionicons name="map-outline" size={48} color={COLORS.textLight} />
                            <Text style={styles.mapPlaceholderText}>Live Map Tracking View</Text>
                            <Text style={styles.mapSubText}>
                                Open on Mobile App to view live location
                            </Text>
                        </View>
                    )}
                </View>

                <View style={styles.contentContainer}>
                    <View style={styles.detailsCard}>
                        <Text style={styles.sectionTitle}>Vehicle Details</Text>

                        <View style={styles.detailRow}>
                            <View style={styles.detailIcon}>
                                <Ionicons name="git-route" size={20} color={COLORS.primary} />
                            </View>
                            <View>
                                <Text style={styles.label}>Route Name</Text>
                                <Text style={styles.value}>{bus.routeName || 'N/A'}</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.detailRow}>
                            <View style={styles.detailIcon}>
                                <Ionicons name="person" size={20} color={COLORS.primary} />
                            </View>
                            <View>
                                <Text style={styles.label}>Driver</Text>
                                <Text style={styles.value}>{bus.driverName} ({bus.driverPhone})</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.detailRow}>
                            <View style={styles.detailIcon}>
                                <Ionicons name="school" size={20} color={COLORS.primary} />
                            </View>
                            <View>
                                <Text style={styles.label}>Faculty In-Charge</Text>
                                <Text style={styles.value}>{bus.facultyInCharge || 'Not Assigned'}</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.detailRow}>
                            <View style={styles.detailIcon}>
                                <Ionicons name="pulse" size={20} color={COLORS.primary} />
                            </View>
                            <View>
                                <Text style={styles.label}>Current Status</Text>
                                <View style={[styles.statusBadge, bus.status === 'ACTIVE' ? styles.activeBadge : styles.inactiveBadge]}>
                                    <Text style={[styles.statusText, bus.status === 'ACTIVE' ? styles.activeText : styles.inactiveText]}>
                                        {bus.status === 'ACTIVE' ? 'Active - On Route' : 'Not Driving'}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    <Text style={[styles.sectionTitle, { marginTop: 24, marginBottom: 16, marginLeft: 4 }]}>Route Timeline</Text>

                    <View style={styles.stopsContainer}>
                        {route && Array.isArray(route.stops) && route.stops.length > 0 ? (
                            route.stops.map((stop, index) => {
                                const covers = Array.isArray(stop.buses) ? stop.buses.some(b => b.busNumber === bus.busNumber) : true;
                                if (!covers) return null;
                                const busStop = Array.isArray(stop.buses) ? stop.buses.find(b => b.busNumber === bus.busNumber) : null;
                                const isLast = index === route.stops.length - 1;

                                return (
                                    <View key={index} style={styles.stopItem}>
                                        <View style={styles.timelineLeft}>
                                            <Text style={styles.timeText}>{busStop && busStop.time ? busStop.time : stop.time}</Text>
                                        </View>

                                        <View style={styles.timelineCenter}>
                                            <View style={styles.dot} />
                                            {!isLast && <View style={styles.line} />}
                                        </View>

                                        <View style={styles.timelineContent}>
                                            <Text style={styles.stopName}>{stop.name}</Text>
                                        </View>
                                    </View>
                                );
                            })
                        ) : (
                            <View style={styles.emptyStops}>
                                <Text style={{ color: COLORS.textLight }}>No route stop details available.</Text>
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 40 : 10,
        paddingBottom: 20,
        backgroundColor: COLORS.primary,
    },
    headerButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    errorText: { fontSize: 18, color: COLORS.text, marginTop: 10, marginBottom: 20 },
    backButton: { padding: 10, backgroundColor: COLORS.primary, borderRadius: 8 },
    backButtonText: { color: COLORS.white, fontWeight: 'bold' },

    mapContainer: {
        height: 250,
        width: '100%',
        backgroundColor: COLORS.background,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    map: { width: '100%', height: '100%' },
    mapPlaceholderText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
        marginTop: 10,
    },
    mapSubText: { fontSize: 13, color: COLORS.textLight, marginTop: 4 },

    contentContainer: {
        padding: 20,
    },
    detailsCard: {
        backgroundColor: COLORS.card,
        borderRadius: 16,
        padding: 20,
        ...SHADOWS.small,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 16,
        color: COLORS.textLight,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
    },
    detailIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: `${COLORS.primary}10`,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    label: {
        fontSize: 12,
        color: COLORS.textLight,
        marginBottom: 2,
    },
    value: {
        fontSize: 16,
        color: COLORS.text,
        fontWeight: '600'
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.itemBorder,
        width: '100%',
        marginLeft: 52, // Align with text
        marginVertical: 12,
        opacity: 0.5,
    },

    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        alignSelf: 'flex-start',
        marginTop: 4,
    },
    activeBadge: { backgroundColor: `${COLORS.success}15` },
    inactiveBadge: { backgroundColor: `${COLORS.error}15` },
    statusText: { fontSize: 14, fontWeight: '600' },
    activeText: { color: COLORS.success },
    inactiveText: { color: COLORS.error },

    stopsContainer: {
        backgroundColor: COLORS.card,
        borderRadius: 16,
        padding: 20,
        ...SHADOWS.small,
    },
    stopItem: {
        flexDirection: 'row',
        minHeight: 60,
    },
    timelineLeft: {
        width: 60,
        alignItems: 'flex-end',
        paddingRight: 12,
        paddingTop: 2,
    },
    timeText: {
        color: COLORS.primary,
        fontWeight: '700',
        fontSize: 14,
    },
    timelineCenter: {
        width: 20,
        alignItems: 'center',
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.secondary,
        borderWidth: 2,
        borderColor: COLORS.white,
        zIndex: 1,
        ...SHADOWS.small,
    },
    line: {
        width: 2,
        flex: 1,
        backgroundColor: COLORS.border,
        marginVertical: -2,
    },
    timelineContent: {
        flex: 1,
        paddingLeft: 12,
        paddingBottom: 24,
    },
    stopName: {
        fontSize: 16,
        color: COLORS.text,
        fontWeight: '500',
        marginTop: -2,
    },
    emptyStops: {
        alignItems: 'center',
        padding: 20,
    }
});
