// app/login.tsx
import { useRouter } from "expo-router";
import React, { JSX, useState } from "react";
import {
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const COLORS = {
    bg: "#171614",
    neon: "#F0F106",
    textPrimary: "#F7F7F7",
    textMuted: "#BDBDBD",
    fieldBg: "#1A1A1A",
};

export default function Login(): JSX.Element {
    const router = useRouter();
    const [phone, setPhone] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>Sign in</Text>
                    <Text style={styles.subtitle}>Use your staff credentials</Text>
                </View>

                <View style={styles.form}>
                    <Text style={styles.label}>Phone</Text>
                    <TextInput
                        placeholder="+91 99988 7766"
                        placeholderTextColor="#666"
                        style={styles.input}
                        keyboardType="phone-pad"
                        value={phone}
                        onChangeText={setPhone}
                    />

                    <Text style={[styles.label, { marginTop: 16 }]}>Password</Text>
                    <TextInput
                        placeholder="••••••••"
                        placeholderTextColor="#666"
                        style={styles.input}
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />

                    <TouchableOpacity
                        style={styles.loginBtn}
                        onPress={() => router.push("/")}
                    >
                        <Text style={styles.loginBtnText}>Log in</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => router.push("/")}
                        style={styles.link}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.linkText}>Create an account</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Need help? Contact support</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: COLORS.bg },
    container: { flex: 1, padding: 20, justifyContent: "space-between" },
    header: { marginTop: 16 },
    title: { color: COLORS.textPrimary, fontSize: 28, fontWeight: "800" },
    subtitle: { color: COLORS.textMuted, marginTop: 6 },

    form: {},
    label: { color: COLORS.textMuted, fontSize: 13, marginBottom: 6 },
    input: {
        backgroundColor: COLORS.fieldBg,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        color: COLORS.textPrimary,
    },
    loginBtn: {
        marginTop: 20,
        backgroundColor: COLORS.neon,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
    },
    loginBtnText: { color: "#0a0a0a", fontWeight: "800" },
    link: { marginTop: 12, alignItems: "center" },
    linkText: { color: COLORS.textMuted },

    footer: { alignItems: "center", paddingVertical: 10 },
    footerText: { color: COLORS.textMuted, fontSize: 12 },
});
