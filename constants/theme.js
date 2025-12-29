export const COLORS = {
    primary: '#1E2A45', // Deep Navy Blue from Header
    secondary: '#FFC107', // Gold/Amber for status/warnings
    accent: '#2F80ED', // Bright Blue for Map Button
    background: '#F8F9FA', // Light Gray/White Background
    card: '#FFFFFF',
    text: '#1F2937',
    textLight: '#6B7280',
    border: '#E5E7EB',
    success: '#22C55E', // Bright Green for "Live"
    error: '#EF4444',
    offline: '#9CA3AF',
    white: '#FFFFFF',
};

export const SHADOWS = {
    small: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    large: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
};

export const ALIGN = {
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    }
}
