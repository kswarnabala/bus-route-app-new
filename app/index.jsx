import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, StatusBar, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SHADOWS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export default function Index() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header Section */}
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <Image source={require('../assets/images/cit_logo.png')} style={styles.logoImage} resizeMode="contain" />
                    </View>
                    <Text style={styles.title}>Chennai Institute of Technology</Text>
                    <Text style={styles.subtitle}>Campus Transit System</Text>
                </View>

                {/* Portal Selection */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>SELECT PORTAL</Text>

                    {/* Student/Public Card */}
                    <TouchableOpacity
                        style={[styles.card, styles.studentCard]}
                        onPress={() => router.push('/student/dashboard')}
                        activeOpacity={0.9}
                    >
                        <View style={styles.cardLeft}>
                            <View style={[styles.iconCircle, { backgroundColor: '#E3F2FD' }]}>
                                <Ionicons name="people" size={24} color="#1565C0" />
                            </View>
                            <View style={styles.textContainer}>
                                <Text style={[styles.cardTitle, { color: '#1565C0' }]}>Student / Public</Text>
                                <Text style={styles.cardDesc}>View routes & live status</Text>
                            </View>
                        </View>
                        <View style={styles.cardRight}>
                            <View style={styles.liveBadge}>
                                <View style={styles.liveDot} />
                                <Text style={styles.liveText}>Live</Text>
                            </View>
                            <Text style={styles.statusCount}>59/59</Text>
                            <View style={styles.statusLine} />
                        </View>
                    </TouchableOpacity>

                    {/* Driver Portal Card */}
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => router.push({ pathname: '/auth/login', params: { role: 'driver' } })}
                        activeOpacity={0.9}
                    >
                        <View style={styles.cardLeft}>
                            <View style={[styles.iconCircle, { backgroundColor: '#FFF9C4' }]}>
                                <Ionicons name="navigate" size={24} color="#FBC02D" />
                            </View>
                            <View style={styles.textContainer}>
                                <Text style={styles.cardTitle}>Driver Portal</Text>
                                <Text style={styles.cardDesc}>Trips & Location Updates</Text>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="#BDBDBD" />
                    </TouchableOpacity>

                    {/* Admin Console Card */}
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => router.push({ pathname: '/auth/login', params: { role: 'admin' } })}
                        activeOpacity={0.9}
                    >
                        <View style={styles.cardLeft}>
                            <View style={[styles.iconCircle, { backgroundColor: '#EEEEEE' }]}>
                                <Ionicons name="settings" size={24} color="#616161" />
                            </View>
                            <View style={styles.textContainer}>
                                <Text style={styles.cardTitle}>Admin Console</Text>
                                <Text style={styles.cardDesc}>System & Fleet Config</Text>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="#BDBDBD" />
                    </TouchableOpacity>
                </View>

                {/* Footer Illustration Placeholder */}
                <View style={styles.footerContainer}>
                    {/* Simplified Building styling */}
                    <View style={styles.buildingOutline}>
                        <View style={styles.buildingDoor} />
                        <View style={styles.buildingWindowLeft} />
                        <View style={styles.buildingWindowRight} />
                    </View>
                    <View style={styles.footerPin}>
                        <Ionicons name="location" size={32} color={COLORS.primary} />
                    </View>
                    <Text style={styles.footerText}>© 2025 Campus Transit System</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    scrollContent: {
        flexGrow: 1,
        padding: 24,
        paddingTop: 60,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logoContainer: {
        width: 100,
        height: 100,
        marginBottom: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoImage: {
        width: '100%',
        height: '100%',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.primary,
        textAlign: 'center',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.textLight,
        textAlign: 'center',
    },
    section: {
        marginBottom: 40,
    },
    sectionHeader: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#9E9E9E',
        marginBottom: 16,
        letterSpacing: 1,
        marginLeft: 4,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        ...SHADOWS.small,
        borderLeftWidth: 4,
        borderLeftColor: 'transparent',
    },
    studentCard: {
        borderLeftColor: '#1565C0',
    },
    cardLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    textContainer: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 2,
    },
    cardDesc: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    cardRight: {
        alignItems: 'flex-end',
        marginLeft: 8,
    },
    liveBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#22C55E',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginBottom: 4,
    },
    liveDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.white,
        marginRight: 4,
    },
    liveText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: 'bold',
    },
    statusCount: {
        fontSize: 12,
        fontWeight: 'bold',
        color: COLORS.textLight,
        marginBottom: 2,
    },
    statusLine: {
        width: 40,
        height: 3,
        backgroundColor: '#22C55E',
        borderRadius: 2,
    },
    footerContainer: {
        alignItems: 'center',
        marginTop: 'auto',
        height: 150,
        justifyContent: 'flex-end',
    },
    footerPin: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        ...SHADOWS.medium,
        zIndex: 10,
    },
    footerText: {
        fontSize: 12,
        color: '#9E9E9E',
        zIndex: 10,
        marginBottom: 20,
    },
    buildingOutline: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: 100,
        alignItems: 'center',
        opacity: 0.1,
        borderTopWidth: 2,
        borderColor: COLORS.text,
    },
    buildingDoor: {
        position: 'absolute',
        bottom: 0,
        width: 40,
        height: 60,
        borderWidth: 2,
        borderColor: COLORS.text,
        borderBottomWidth: 0,
    },
    buildingWindowLeft: {
        position: 'absolute',
        bottom: 30,
        left: '20%',
        width: 30,
        height: 40,
        borderWidth: 2,
        borderColor: COLORS.text,
    },
    buildingWindowRight: {
        position: 'absolute',
        bottom: 30,
        right: '20%',
        width: 30,
        height: 40,
        borderWidth: 2,
        borderColor: COLORS.text,
    }
});
