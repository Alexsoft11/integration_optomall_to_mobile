import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, SafeAreaView, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { orderService } from '../src/api/orderService';
import { ChevronLeft, Package, Clock, ChevronRight } from 'lucide-react-native';

export default function OrderHistoryScreen() {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const router = useRouter();

    const fetchOrders = async () => {
        try {
            const data = await orderService.getUserOrders();
            setOrders(data.data || []);
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchOrders();
    };

    if (loading && !refreshing) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <ActivityIndicator size="large" color="hsl(var(--primary))" />
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-row items-center p-4 bg-background border-b border-border">
                <TouchableOpacity onPress={() => router.back()} className="p-2">
                    <ChevronLeft size={24} className="text-foreground" />
                </TouchableOpacity>
                <Text className="text-xl font-bold ml-2 text-foreground">Мои заказы</Text>
            </View>

            <FlatList
                data={orders}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ padding: 16 }}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#ff6b00" />
                }
                ListEmptyComponent={
                    <View className="items-center justify-center pt-20">
                        <Package size={64} className="text-muted-foreground" />
                        <Text className="text-muted-foreground mt-4 text-lg">У вас пока нет заказов</Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => router.push(`/order/${item.id}`)}
                        className="bg-card p-4 rounded-2xl mb-4 shadow-sm border border-border"
                    >
                        <View className="flex-row justify-between items-start mb-3">
                            <View>
                                <Text className="font-bold text-lg text-foreground">Заказ #{item.unique_id || item.id}</Text>
                                <Text className="text-muted-foreground text-xs flex-row items-center">
                                    {new Date(item.created_at).toLocaleDateString()}
                                </Text>
                            </View>
                            <View
                                className="px-3 py-1 rounded-full"
                                style={{ backgroundColor: `${item.status_color}20` || '#f3f4f6' }}
                            >
                                <Text
                                    className="text-xs font-bold"
                                    style={{ color: item.status_color || '#6b7280' }}
                                >
                                    {item.status}
                                </Text>
                            </View>
                        </View>

                        <View className="flex-row justify-between items-center pt-3 border-t border-border">
                            <View className="flex-row items-center">
                                <Text className="text-muted-foreground text-sm">Сумма:</Text>
                                <Text className="ml-2 font-bold text-foreground">{item.total_price} сум</Text>
                            </View>
                            <ChevronRight size={20} className="text-muted-foreground" />
                        </View>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
}
