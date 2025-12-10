// app/index.tsx
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { JSX } from "react";
import {
    Dimensions,
    Image,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

// Colors sampled from provided image
const COLORS = {
    bg: "#171614",
    neon: "#F0F106",
    textPrimary: "#F7F7F7",
    textMuted: "#BDBDBD",
    card: "#0E0E0E",
};

export default function Home(): JSX.Element {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
            <View style={styles.container}>
                {/* Logo / Hero */}
                <View style={styles.heroWrap}>
                    {/* Put your neon logo in assets/logo.png */}
                    <Image
                        source={require("../assets/fitness_world_gym_logo.png")}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <Text style={styles.tagline}>THE ELITE GYM</Text>
                </View>

                {/* CTA Buttons */}
                <View style={styles.ctaWrap}>
                    <LinearGradient
                        colors={[COLORS.neon, "#E7E700"]}
                        start={[0, 0]}
                        end={[1, 0]}
                        style={styles.primaryBtn}
                    >
                        <TouchableOpacity
                            activeOpacity={0.85}
                            style={styles.primaryTouch}
                            onPress={() => router.push("/login")}
                        >
                            <Text style={styles.primaryText}>GET STARTED</Text>
                        </TouchableOpacity>
                    </LinearGradient>

                    <TouchableOpacity
                        style={styles.ghostBtn}
                        activeOpacity={0.75}
                        onPress={() => router.push("/login")}
                    >
                        <Text style={styles.ghostText}>I already have an account</Text>
                    </TouchableOpacity>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Powered by Fitness World — Manage members & fees
                    </Text>
                </View>

                {/* Decorative glow at bottom-right */}
                <View style={styles.neonAccent} pointerEvents="none" />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },
    container: {
        flex: 1,
        paddingHorizontal: 22,
        justifyContent: "space-between",
        alignItems: "center",
    },
    heroWrap: {
        width: "100%",
        alignItems: "center",
        marginTop: 36,
        shadowColor: COLORS.neon,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 24,
        elevation: 6,
    },
    logo: {
        width: Math.min(420, width - 48),
        height: Math.min(240, (width - 48) * 0.45),
    },
    tagline: {
        marginTop: 10,
        color: COLORS.textPrimary,
        fontWeight: "800",
        letterSpacing: 1.2,
        fontSize: 14,
        textShadowColor: "rgba(240,241,6,0.18)",
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 8,
    },
    ctaWrap: {
        width: "100%",
        alignItems: "center",
        marginTop: 10,
    },
    primaryBtn: {
        width: "100%",
        borderRadius: 40,
        padding: 2,
        shadowColor: COLORS.neon,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.22,
        shadowRadius: 30,
        elevation: 6,
    },
    primaryTouch: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 18,
        borderRadius: 38,
        backgroundColor: "transparent",
    },
    primaryText: {
        color: "#0a0a0a",
        fontWeight: "900",
        fontSize: 16,
        letterSpacing: 1.6,
    },
    ghostBtn: {
        marginTop: 14,
        width: "100%",
        borderRadius: 36,
        paddingVertical: 14,
        alignItems: "center",
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.08)",
    },
    ghostText: {
        color: COLORS.textMuted,
        fontSize: 15,
    },
    footer: {
        width: "100%",
        alignItems: "center",
        paddingVertical: 26,
    },
    footerText: {
        color: COLORS.textMuted,
        fontSize: 12,
    },
    neonAccent: {
        position: "absolute",
        right: 18,
        bottom: 20,
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "transparent",
        shadowColor: COLORS.neon,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.12,
        shadowRadius: 30,
        elevation: 4,
    },
});
