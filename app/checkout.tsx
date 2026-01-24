import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { useCartStore } from '../src/store/useCartStore';
import { useAuthStore } from '../src/store/useAuthStore';
import { orderService } from '../src/api/orderService';
import { useRouter } from 'expo-router';
import { ChevronLeft, MapPin, Phone, User as UserIcon, CreditCard } from 'lucide-react-native';

export default function CheckoutScreen() {
    const { items, getTotal, clearCart } = useCartStore();
    const { user } = useAuthStore();
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: user?.name || '',
        phone: user?.phone || '',
        region: '',
        district: '',
        street: '',
        house: '',
        post_index: '',
    });

    const handleCheckout = async () => {
        if (!form.region || !form.district || !form.street || !form.house) {
            Alert.alert('Ошибка', 'Пожалуйста, заполните все обязательные поля адреса');
            return;
        }

        setLoading(true);
        try {
            const orderData = {
                items: items,
                total_price: getTotal(),
                delivery_china: 0, // Placeholder, usually calculated on backend or step before
                address: form // The backend might expect this in a specific format
            };

            const response = await orderService.createOrder(orderData);
            clearCart();
            router.replace('/order-success');
        } catch (error: any) {
            console.error('Checkout failed:', error);
            Alert.alert('Ошибка', error.response?.data?.message || 'Не удалось оформить заказ');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <View className="flex-row items-center p-4 border-b border-border">
                    <TouchableOpacity onPress={() => router.back()} className="p-2">
                        <ChevronLeft size={24} className="text-foreground" />
                    </TouchableOpacity>
                    <Text className="text-xl font-bold ml-2 text-foreground">Оформление заказа</Text>
                </View>

                <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
                    {/* Items Summary */}
                    <View className="mb-8">
                        <Text className="text-lg font-bold mb-4 text-foreground">Ваш заказ</Text>
                        {items.map((item) => (
                            <View key={item.id} className="flex-row justify-between mb-2">
                                <Text className="text-muted-foreground flex-1 mr-4" numberOfLines={1}>{item.title}</Text>
                                <Text className="font-medium text-foreground">{item.quantity} x {item.price} сум</Text>
                            </View>
                        ))}
                        <View className="border-t border-border mt-2 pt-2 flex-row justify-between">
                            <Text className="font-bold text-lg text-foreground">Итого:</Text>
                            <Text className="font-bold text-lg text-primary">{getTotal()} сум</Text>
                        </View>
                    </View>

                    {/* Delivery Form */}
                    <View className="space-y-6">
                        <Text className="text-lg font-bold mb-2 text-foreground">Данные доставки</Text>

                        <View className="space-y-1 mb-4">
                            <Text className="text-muted-foreground ml-1 mb-1">ФИО получателя *</Text>
                            <View className="flex-row items-center bg-card p-4 rounded-2xl border border-input">
                                <UserIcon size={20} className="text-muted-foreground" />
                                <TextInput
                                    value={form.name}
                                    onChangeText={(val) => setForm({ ...form, name: val })}
                                    placeholder="Имя Фамилия"
                                    placeholderTextColor="hsl(var(--muted-foreground))"
                                    className="flex-1 ml-3 text-foreground"
                                />
                            </View>
                        </View>

                        <View className="space-y-1 mb-4">
                            <Text className="text-muted-foreground ml-1 mb-1">Номер телефона *</Text>
                            <View className="flex-row items-center bg-card p-4 rounded-2xl border border-input">
                                <Phone size={20} className="text-muted-foreground" />
                                <TextInput
                                    value={form.phone}
                                    onChangeText={(val) => setForm({ ...form, phone: val })}
                                    placeholder="+998"
                                    placeholderTextColor="hsl(var(--muted-foreground))"
                                    keyboardType="phone-pad"
                                    className="flex-1 ml-3 text-foreground"
                                />
                            </View>
                        </View>

                        <View className="space-y-1 mb-4">
                            <Text className="text-muted-foreground ml-1 mb-1">Регион / Область *</Text>
                            <View className="flex-row items-center bg-card p-4 rounded-2xl border border-input">
                                <MapPin size={20} className="text-muted-foreground" />
                                <TextInput
                                    value={form.region}
                                    onChangeText={(val) => setForm({ ...form, region: val })}
                                    placeholder="Например: Ташкент"
                                    placeholderTextColor="hsl(var(--muted-foreground))"
                                    className="flex-1 ml-3 text-foreground"
                                />
                            </View>
                        </View>

                        <View className="flex-row space-x-4 mb-4">
                            <View className="flex-1 space-y-1">
                                <Text className="text-muted-foreground ml-1 mb-1">Район *</Text>
                                <TextInput
                                    value={form.district}
                                    onChangeText={(val) => setForm({ ...form, district: val })}
                                    placeholder="Район"
                                    placeholderTextColor="hsl(var(--muted-foreground))"
                                    className="bg-card p-4 rounded-2xl border border-input text-foreground"
                                />
                            </View>
                            <View className="flex-1 space-y-1">
                                <Text className="text-muted-foreground ml-1 mb-1">Улица *</Text>
                                <TextInput
                                    value={form.street}
                                    onChangeText={(val) => setForm({ ...form, street: val })}
                                    placeholder="Улица"
                                    placeholderTextColor="hsl(var(--muted-foreground))"
                                    className="bg-card p-4 rounded-2xl border border-input text-foreground"
                                />
                            </View>
                        </View>

                        <View className="flex-row space-x-4 mb-8">
                            <View className="flex-1 space-y-1">
                                <Text className="text-muted-foreground ml-1 mb-1">Дом/Кв *</Text>
                                <TextInput
                                    value={form.house}
                                    onChangeText={(val) => setForm({ ...form, house: val })}
                                    placeholder="Дом"
                                    placeholderTextColor="hsl(var(--muted-foreground))"
                                    className="bg-card p-4 rounded-2xl border border-input text-foreground"
                                />
                            </View>
                            <View className="flex-1 space-y-1">
                                <Text className="text-muted-foreground ml-1 mb-1">Почт. индекс</Text>
                                <TextInput
                                    value={form.post_index}
                                    onChangeText={(val) => setForm({ ...form, post_index: val })}
                                    placeholder="100xxx"
                                    placeholderTextColor="hsl(var(--muted-foreground))"
                                    keyboardType="numeric"
                                    className="bg-card p-4 rounded-2xl border border-input text-foreground"
                                />
                            </View>
                        </View>
                    </View>

                    <View className="h-10" />
                </ScrollView>

                <View className="p-4 border-t border-border bg-card shadow-xl">
                    <TouchableOpacity
                        onPress={handleCheckout}
                        disabled={loading}
                        className={`h-16 rounded-2xl items-center justify-center flex-row ${loading ? 'bg-muted' : 'bg-primary'}`}
                    >
                        {loading ? (
                            <ActivityIndicator color="hsl(var(--primary-foreground))" />
                        ) : (
                            <>
                                <CreditCard size={20} className="text-primary-foreground mr-2" />
                                <Text className="text-primary-foreground font-bold text-lg">Подтвердить заказ</Text>
                            </>
                        )}
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
