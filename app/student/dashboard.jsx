import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View, StatusBar, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBusData } from '../../contexts/BusContext';
import { COLORS, SHADOWS } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export default function StudentDashboard() {
    const router = useRouter();
    const { getEnrichedBuses, loading } = useBusData();
    const [search, setSearch] = useState('');

    const buses = getEnrichedBuses();

    const filteredBuses = useMemo(() => {
        if (!search) return buses;
        const q = search.trim().toLowerCase().replace(/\s+/g, '');
        return buses.filter(bus => {
            const routeNo = (bus.routeNo || '').toString().replace(/\s+/g, '').toLowerCase();
            const routeName = (bus.routeName || '').replace(/\s+/g, '').toLowerCase();
            const routeStr = (bus.route || '').replace(/\s+/g, '').toLowerCase();
            if (routeNo.includes(q) || routeName.includes(q) || routeStr.includes(q)) return true;
            if (bus.routeDetails && Array.isArray(bus.routeDetails.stops)) {
                return bus.routeDetails.stops.some(stop => (stop.name || '').replace(/\s+/g, '').toLowerCase().includes(q));
            }
            return false;
        });
    }, [buses, search]);

    const renderBusItem = ({ item }) => {
        const isLive = item.status === 'ACTIVE';
        // Random progress for demo purposes if not available, else 0
        const progress = isLive ? 0.75 : 0;

        return (
            <TouchableOpacity
                style={styles.card}
                onPress={() => router.push({
                    pathname: "/(student)/bus-detail",
                    params: { id: item.busNumber }
                })}
                activeOpacity={0.9}
            >
                <View style={styles.cardRow}>
                    {/* Icon */}
                    <View style={styles.iconCircle}>
                        <Ionicons name="bus" size={24} color={COLORS.text} />
                    </View>

                    {/* Content */}
                    <View style={styles.cardContent}>
                        <View style={styles.cardHeaderRow}>
                            <Text style={styles.busTitle}>
                                {(item.routeNo ? item.routeNo + ' ' : '') + (item.routeName || item.route || item.busNumber)}
                            </Text>

                            <View style={[styles.statusPill, { backgroundColor: isLive ? COLORS.success : COLORS.offline }]}>
                                {isLive && <View style={styles.statusDot} />}
                                <Text style={styles.statusText}>{isLive ? 'Live' : 'Offline'}</Text>
                            </View>
                        </View>

                        <View style={styles.cardSubRow}>
                            <Text style={styles.busSubtitle}>
                                {isLive ? 'Running On Time' : 'Not Active'}
                            </Text>
                            <Text style={styles.seatsInfo}>
                                {item.availableSeats ?? 50}/{item.totalSeats ?? 50}
                            </Text>
                        </View>

                        {/* Progress Line */}
                        {isLive && (
                            <View style={styles.progressContainer}>
                                <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
                            </View>
                        )}
                        {!isLive && (
                            <View style={[styles.progressContainer, { backgroundColor: '#E5E7EB' }]}>
                                <View style={{ width: '30%', height: '100%', backgroundColor: '#D1D5DB' }} />
                            </View>
                        )}
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <View style={styles.logoCircle}>
                        <Image source={require('../../assets/images/cit_logo.png')} style={styles.logoImage} />
                    </View>
                    <View>
                        <Text style={styles.collegeName}>Chennai Institute of Technology</Text>
                        <Text style={styles.headerSubtitle}>Find your bus connection</Text>
                    </View>
                </View>
            </View>

            {/* Overlapping Search */}
            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search Bus No, Route, or Location..."
                        placeholderTextColor={COLORS.textLight}
                        value={search}
                        onChangeText={setSearch}
                    />
                    <Ionicons name="search" size={24} color={COLORS.primary} style={styles.searchIcon} />
                </View>
            </View>

            {/* List */}
            <FlatList
                data={filteredBuses}
                renderItem={renderBusItem}
                keyExtractor={item => item.busNumber}
                contentContainerStyle={styles.listContent}
                ListHeaderComponent={<View style={{ height: 20 }} />}
                ListFooterComponent={<View style={{ height: 80 }} />}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>
                            {loading ? 'Fetching live schedules...' : 'No buses found matching your search.'}
                        </Text>
                    </View>
                }
            />

            {/* Floating Map Button */}
            <View style={styles.floatingButtonContainer}>
                <TouchableOpacity style={styles.floatingButton}>
                    <Ionicons name="map-outline" size={20} color={COLORS.white} style={{ marginRight: 8 }} />
                    <Text style={styles.floatingButtonText}>Map View</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        backgroundColor: COLORS.primary,
        paddingTop: 60, // Safe Area top
        paddingBottom: 40, // Space for overlap
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30, // Subtle curve if desired, or straight
        borderBottomRightRadius: 30,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        overflow: 'hidden',
    },
    logoImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    logoText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 12,
    },
    collegeName: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    headerSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        marginTop: 2,
    },
    searchContainer: {
        paddingHorizontal: 20,
        marginTop: -25, // Overlap
        marginBottom: 10,
        zIndex: 1,
    },
    searchBar: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        ...SHADOWS.medium,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: COLORS.text,
    },
    searchIcon: {
        marginLeft: 10,
    },
    listContent: {
        paddingHorizontal: 20,
    },
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        ...SHADOWS.small,
    },
    cardRow: {
        flexDirection: 'row',
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    cardContent: {
        flex: 1,
        justifyContent: 'center',
    },
    cardHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    busTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
        textTransform: 'uppercase',
    },
    statusPill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.white,
        marginRight: 4,
    },
    statusText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: 'bold',
    },
    cardSubRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    busSubtitle: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    seatsInfo: {
        fontSize: 12,
        color: COLORS.textLight,
        fontWeight: '600',
    },
    progressContainer: {
        height: 4,
        backgroundColor: '#E5E7EB',
        borderRadius: 2,
        marginTop: 4,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: COLORS.success,
        borderRadius: 2,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        color: COLORS.textLight,
    },
    floatingButtonContainer: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    floatingButton: {
        flexDirection: 'row',
        backgroundColor: COLORS.accent,
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 24,
        alignItems: 'center',
        ...SHADOWS.large,
    },
    floatingButtonText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 16,
    }
});
