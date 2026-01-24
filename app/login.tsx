import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../src/store/useAuthStore';
import { authService } from '../src/api/authService';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { setToken, setUser } = useAuthStore();

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Ошибка', 'Пожалуйста, заполните все поля');
            return;
        }

        setLoading(true);
        try {
            const response = await authService.login({ email, password });
            await setToken(response.token);
            setUser(response.user);
            router.replace('/(tabs)');
        } catch (error: any) {
            Alert.alert('Ошибка входа', error.response?.data?.message || 'Что-то пошло не так');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-background justify-center px-8">
            <Text className="text-3xl font-bold text-center mb-8 text-foreground">Optomall</Text>

            <View className="space-y-4">
                <TextInput
                    placeholder="Email"
                    placeholderTextColor="hsl(var(--muted-foreground))"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    className="bg-card p-4 rounded-xl border border-input text-foreground"
                />
                <TextInput
                    placeholder="Пароль"
                    placeholderTextColor="hsl(var(--muted-foreground))"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    className="bg-card p-4 rounded-xl border border-input mt-4 text-foreground"
                />

                <TouchableOpacity
                    onPress={handleLogin}
                    disabled={loading}
                    className={`bg-primary p-4 rounded-xl mt-6 ${loading ? 'opacity-50' : ''}`}
                >
                    {loading ? (
                        <ActivityIndicator color="hsl(var(--primary-foreground))" />
                    ) : (
                        <Text className="text-primary-foreground text-center font-bold text-lg">Войти</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push('/register')} className="mt-4">
                    <Text className="text-center text-muted-foreground">
                        Нет аккаунта? <Text className="text-primary font-bold">Зарегистрироваться</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
