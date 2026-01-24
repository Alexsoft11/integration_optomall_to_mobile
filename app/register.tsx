import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { authService } from '../src/api/authService';

export default function RegisterScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async () => {
        if (!name || !email || !password || !phone) {
            Alert.alert('Ошибка', 'Пожалуйста, заполните все поля');
            return;
        }

        setLoading(true);
        try {
            await authService.register({ name, email, phone, password });
            Alert.alert('Успех', 'Регистрация прошла успешно. Пожалуйста, войдите.');
            router.replace('/login');
        } catch (error: any) {
            Alert.alert('Ошибка регистрации', error.response?.data?.message || 'Что-то пошло не так');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView className="flex-1 bg-background px-8 py-12">
            <Text className="text-3xl font-bold text-center mb-8 text-foreground">Регистрация</Text>

            <View className="space-y-4">
                <TextInput
                    placeholder="Имя"
                    placeholderTextColor="hsl(var(--muted-foreground))"
                    value={name}
                    onChangeText={setName}
                    className="bg-card p-4 rounded-xl border border-input text-foreground"
                />
                <TextInput
                    placeholder="Email"
                    placeholderTextColor="hsl(var(--muted-foreground))"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    className="bg-card p-4 rounded-xl border border-input mt-4 text-foreground"
                />
                <TextInput
                    placeholder="Телефон"
                    placeholderTextColor="hsl(var(--muted-foreground))"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    className="bg-card p-4 rounded-xl border border-input mt-4 text-foreground"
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
                    onPress={handleRegister}
                    disabled={loading}
                    className={`bg-primary p-4 rounded-xl mt-8 ${loading ? 'opacity-50' : ''}`}
                >
                    {loading ? (
                        <ActivityIndicator color="hsl(var(--primary-foreground))" />
                    ) : (
                        <Text className="text-primary-foreground text-center font-bold text-lg">Зарегистрироваться</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.back()} className="mt-4 mb-12">
                    <Text className="text-center text-muted-foreground">
                        Уже есть аккаунт? <Text className="text-primary font-bold">Войти</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}
