import React, { useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, SafeAreaView } from 'react-native';
import { useCartStore } from '../../src/store/useCartStore';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function CartScreen() {
    const { items, loading, fetchCart, removeItem, updateQuantity, getTotal } = useCartStore();
    const router = useRouter();

    useEffect(() => {
        fetchCart();
    }, []);

    if (loading && items.length === 0) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <ActivityIndicator size="large" color="hsl(var(--primary))" />
            </View>
        );
    }

    if (items.length === 0) {
        return (
            <SafeAreaView className="flex-1 bg-background justify-center items-center p-8">
                <View className="w-24 h-24 bg-card rounded-full items-center justify-center mb-6">
                    <ShoppingBag size={48} className="text-muted-foreground" />
                </View>
                <Text className="text-2xl font-bold text-foreground text-center mb-2">Ваша корзина пуста</Text>
                <Text className="text-muted-foreground text-center mb-8">Самое время добавить в неё что-нибудь интересное!</Text>
                <TouchableOpacity
                    onPress={() => router.push('/marketplace')}
                    className="bg-primary px-8 py-4 rounded-2xl w-full"
                >
                    <Text className="text-white font-bold text-center text-lg">Перейти к покупкам</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="p-4 bg-background border-b border-border">
                <Text className="text-2xl font-bold text-foreground">Корзина</Text>
                <Text className="text-muted-foreground">{items.length} товаров</Text>
            </View>

            <FlatList
                data={items}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
                renderItem={({ item }) => (
                    <View className="flex-row bg-card p-3 rounded-2xl shadow-sm mb-4 border border-border">
                        <Image
                            source={{ uri: item.image_url }}
                            className="w-24 h-24 rounded-xl"
                            resizeMode="cover"
                        />
                        <View className="flex-1 ml-4 justify-between">
                            <View>
                                <Text numberOfLines={2} className="font-medium text-foreground pr-6">
                                    {item.title}
                                </Text>
                                {item.skuId && (
                                    <Text className="text-xs text-muted-foreground mt-1">SKU: {item.skuId}</Text>
                                )}
                            </View>

                            <View className="flex-row justify-between items-center">
                                <Text className="text-primary font-bold text-lg">{item.price} сум</Text>
                                <View className="flex-row items-center bg-background rounded-lg p-1 border border-border">
                                    <TouchableOpacity
                                        onPress={() => updateQuantity(item.id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                        className="w-8 h-8 items-center justify-center"
                                    >
                                        <Minus size={16} className={item.quantity <= 1 ? "text-muted" : "text-foreground"} />
                                    </TouchableOpacity>
                                    <Text className="mx-3 font-bold text-foreground">{item.quantity}</Text>
                                    <TouchableOpacity
                                        onPress={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="w-8 h-8 items-center justify-center"
                                    >
                                        <Plus size={16} className="text-foreground" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={() => removeItem(item.id)}
                            className="absolute top-2 right-2 p-2"
                        >
                            <Trash2 size={18} color="#ff4444" />
                        </TouchableOpacity>
                    </View>
                )}
            />

            <View className="absolute bottom-0 left-0 right-0 bg-card p-4 border-t border-border shadow-2xl">
                <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-muted-foreground text-lg">Итого:</Text>
                    <Text className="text-2xl font-bold text-primary">{getTotal()} сум</Text>
                </View>
                <TouchableOpacity
                    onPress={() => router.push('/checkout')}
                    className="bg-primary h-14 rounded-2xl items-center justify-center"
                >
                    <Text className="text-primary-foreground font-bold text-lg pr-2">Оформить заказ</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
