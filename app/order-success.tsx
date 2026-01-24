import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2, ArrowRight, Home } from 'lucide-react-native';

export default function OrderSuccessScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-background justify-center items-center p-8">
            <View className="items-center mb-12">
                <View className="bg-green-500/10 p-6 rounded-full mb-6">
                    <CheckCircle2 size={80} color="#22c55e" />
                </View>
                <Text className="text-3xl font-bold text-foreground text-center mb-4">Заказ оформлен!</Text>
                <Text className="text-muted-foreground text-center text-lg leading-6 px-4">
                    Спасибо за ваш заказ. Мы свяжемся с вами в ближайшее время для уточнения деталей.
                </Text>
            </View>

            <View className="w-full space-y-4">
                <TouchableOpacity
                    onPress={() => router.replace('/(tabs)/profile')}
                    className="bg-primary h-14 rounded-2xl flex-row items-center justify-center"
                >
                    <Text className="text-primary-foreground font-bold text-lg">Перейти к заказам</Text>
                    <ArrowRight size={20} className="text-primary-foreground ml-2" />
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => router.replace('/(tabs)')}
                    className="h-14 rounded-2xl items-center justify-center"
                >
                    <Text className="text-primary font-bold text-lg flex-row items-center">
                        Вернуться на главную
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
