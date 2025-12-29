import { FirebaseRecaptchaVerifierModal } from 'expo-firebase-recaptcha';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { PhoneAuthProvider, signInWithCredential, signInWithPhoneNumber } from 'firebase/auth';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View, StatusBar } from 'react-native';
import { auth } from '../../firebase';
import { COLORS, SHADOWS } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export default function Login() {
    const router = useRouter();
    const { role } = useLocalSearchParams();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [verificationCode, setVerificationCode] = useState('');
    const [verificationId, setVerificationId] = useState(null);
    const [loading, setLoading] = useState(false);
    const recaptchaVerifier = useRef(null);

    const handleSendCode = async () => {
        if (!phoneNumber) {
            Alert.alert('Error', 'Please enter a valid phone number');
            return;
        }
        setLoading(true);
        try {
            const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;
            const vid = await signInWithPhoneNumber(auth, formattedPhone, recaptchaVerifier.current);
            setVerificationId(vid);
            Alert.alert('Success', 'OTP sent to your phone');
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to send OTP: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyCode = async () => {
        if (!verificationCode || !verificationId) {
            Alert.alert('Error', 'Please enter the code');
            return;
        }
        setLoading(true);
        try {
            const credential = PhoneAuthProvider.credential(verificationId.verificationId, verificationCode);
            await signInWithCredential(auth, credential);
            Alert.alert('Success', 'Logged in successfully!');

            if (role === 'admin') router.replace('/(admin)/dashboard');
            else router.replace('/(driver)/dashboard');
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Invalid OTP');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
            <FirebaseRecaptchaVerifierModal
                ref={recaptchaVerifier}
                firebaseConfig={auth.app.options}
            />

            <View style={styles.headerContainer}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
                </TouchableOpacity>

                <View style={styles.iconContainer}>
                    <Ionicons name={role === 'admin' ? "settings-sharp" : "bus"} size={40} color={COLORS.primary} />
                </View>

                <Text style={styles.headerTitle}>{role === 'admin' ? 'Admin' : 'Driver'} Login</Text>
                <Text style={styles.headerSubtitle}>
                    {role === 'admin' ? 'Manage fleet & routes' : 'Login to start your trip'}
                </Text>
            </View>

            <View style={styles.formContainer}>
                {!verificationId ? (
                    <>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Phone Number</Text>
                            <View style={styles.inputContainer}>
                                <Ionicons name="call-outline" size={20} color={COLORS.textLight} style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="+91 99999 99999"
                                    value={phoneNumber}
                                    onChangeText={setPhoneNumber}
                                    keyboardType="phone-pad"
                                    autoComplete="tel"
                                    placeholderTextColor={COLORS.textLight}
                                />
                            </View>
                        </View>

                        <TouchableOpacity style={styles.button} onPress={handleSendCode} disabled={loading} activeOpacity={0.8}>
                            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Send OTP</Text>}
                        </TouchableOpacity>
                    </>
                ) : (
                    <>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Enter OTP</Text>
                            <View style={styles.inputContainer}>
                                <Ionicons name="keypad-outline" size={20} color={COLORS.textLight} style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="123456"
                                    value={verificationCode}
                                    onChangeText={setVerificationCode}
                                    keyboardType="number-pad"
                                    placeholderTextColor={COLORS.textLight}
                                />
                            </View>
                        </View>

                        <TouchableOpacity style={styles.button} onPress={handleVerifyCode} disabled={loading} activeOpacity={0.8}>
                            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Verify OTP</Text>}
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setVerificationId(null)} style={styles.retryButton}>
                            <Text style={styles.retryText}>Wrong number? Try again</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    headerContainer: {
        alignItems: 'center',
        marginTop: 60,
        marginBottom: 40,
        paddingHorizontal: 20,
    },
    backButton: {
        position: 'absolute',
        left: 20,
        top: 0,
        padding: 8,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        ...SHADOWS.medium,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 16,
        color: COLORS.textLight,
    },
    formContainer: {
        paddingHorizontal: 30,
    },
    inputGroup: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        color: COLORS.text,
        marginLeft: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        paddingHorizontal: 12,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        paddingVertical: 14,
        fontSize: 16,
        color: COLORS.text,
    },
    button: {
        backgroundColor: COLORS.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
        ...SHADOWS.small,
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    retryButton: {
        alignItems: 'center',
        marginTop: 20,
    },
    retryText: {
        color: COLORS.textLight,
        fontSize: 14,
    }
});
