import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, ActivityIndicator, SafeAreaView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { orderService } from '../../src/api/orderService';
import { ChevronLeft, Camera, Package, Truck, CreditCard, Info, Clock } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';

export default function OrderDetailsScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    const fetchOrderDetails = async () => {
        try {
            const data = await orderService.getOrderDetails(id as string);
            setOrder(data.data);
        } catch (error) {
            console.error('Failed to fetch order details:', error);
            Alert.alert('Ошибка', 'Не удалось загрузить данные заказа');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrderDetails();
    }, [id]);

    const handlePickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Ошибка', 'Нам нужно разрешение на доступ к вашей галерее');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 0.8,
        });

        if (!result.canceled) {
            handleUpload(result.assets[0].uri);
        }
    };

    const handleUpload = async (uri: string) => {
        setUploading(true);
        try {
            const formData = new FormData();
            const filename = uri.split('/').pop() || 'check.jpg';
            const match = /\.(\w+)$/.exec(filename);
            const type = match ? `image/${match[1]}` : `image`;

            formData.append('image', { uri, name: filename, type } as any);
            formData.append('order_group_id', order.order_group_id || order.id);
            formData.append('type', 'order');

            await orderService.addPaymentCheck(formData);
            Alert.alert('Успех', 'Чек успешно загружен и отправлен на проверку');
            fetchOrderDetails();
        } catch (error) {
            console.error('Upload failed:', error);
            Alert.alert('Ошибка', 'Не удалось загрузить чек');
        } finally {
            setUploading(false);
        }
    };

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <ActivityIndicator size="large" color="hsl(var(--primary))" />
            </View>
        );
    }

    if (!order) return null;

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-row items-center p-4 bg-background border-b border-border">
                <TouchableOpacity onPress={() => router.back()} className="p-2">
                    <ChevronLeft size={24} className="text-foreground" />
                </TouchableOpacity>
                <Text className="text-xl font-bold ml-2 text-foreground">Детали заказа</Text>
            </View>

            <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
                {/* Status Card */}
                <View className="bg-card p-6 rounded-3xl shadow-sm mb-4 border border-border">
                    <View className="flex-row items-center mb-4">
                        <View className="p-3 bg-primary/10 rounded-full mr-4">
                            <Clock size={24} className="text-primary" />
                        </View>
                        <View>
                            <Text className="text-muted-foreground text-xs uppercase font-bold tracking-wider">Текущий статус</Text>
                            <Text className="text-xl font-bold text-foreground">{order.status}</Text>
                        </View>
                    </View>
                    <Text className="text-muted-foreground text-sm">
                        Заказ #{order.unique_id || order.id} от {new Date(order.created_at).toLocaleDateString()}
                    </Text>
                </View>

                {/* Payment Action */}
                {!order.is_paid && (
                    <View className="bg-primary/5 p-6 rounded-3xl mb-4 border border-primary/20">
                        <View className="flex-row items-center mb-4">
                            <CreditCard size={24} className="text-primary" />
                            <Text className="ml-3 font-bold text-primary text-lg">Ожидает оплаты</Text>
                        </View>
                        <Text className="text-muted-foreground mb-6 leading-5">
                            Пожалуйста, оплатите заказ по реквизитам и загрузите скриншот чека для подтверждения.
                        </Text>
                        <TouchableOpacity
                            onPress={handlePickImage}
                            disabled={uploading}
                            className="bg-primary h-14 rounded-2xl flex-row items-center justify-center shadow-lg shadow-blue-900/20"
                        >
                            {uploading ? (
                                <ActivityIndicator color="hsl(var(--primary-foreground))" />
                            ) : (
                                <>
                                    <Camera size={20} className="text-primary-foreground" />
                                    <Text className="text-primary-foreground font-bold ml-2">Загрузить чек</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    </View>
                )}

                {/* Items List */}
                <View className="bg-card p-6 rounded-3xl shadow-sm mb-4 border border-border">
                    <Text className="text-lg font-bold mb-4 text-foreground">Товары в заказе</Text>
                    {order.items?.map((item: any, index: number) => (
                        <View key={index} className={`flex-row py-3 ${index !== 0 ? 'border-t border-border' : ''}`}>
                            <Image source={{ uri: item.image_url }} className="w-16 h-16 rounded-xl" />
                            <View className="flex-1 ml-3 justify-center">
                                <Text numberOfLines={1} className="font-medium text-foreground">{item.title}</Text>
                                <Text className="text-muted-foreground text-xs mt-1">{item.quantity} шт x {item.price} сум</Text>
                            </View>
                            <View className="justify-center">
                                <Text className="font-bold text-foreground">{item.price * item.quantity} сум</Text>
                            </View>
                        </View>
                    ))}
                    <View className="mt-4 pt-4 border-t border-border flex-row justify-between items-center">
                        <Text className="text-muted-foreground font-medium">Итого к оплате:</Text>
                        <Text className="text-xl font-bold text-primary">{order.total_price} сум</Text>
                    </View>
                </View>

                {/* Info Cards */}
                <View className="flex-row space-x-4 mb-8">
                    <View className="flex-1 bg-card p-4 rounded-2xl shadow-sm border border-border">
                        <Truck size={20} className="text-muted-foreground" />
                        <Text className="text-xs font-bold text-muted-foreground mt-2 uppercase">Доставка</Text>
                        <Text className="text-sm font-medium mt-1 text-foreground">Китай → Узбекистан</Text>
                    </View>
                    <View className="flex-1 bg-card p-4 rounded-2xl shadow-sm border border-border">
                        <Info size={20} className="text-muted-foreground" />
                        <Text className="text-xs font-bold text-muted-foreground mt-2 uppercase">Тип</Text>
                        <Text className="text-sm font-medium mt-1 text-foreground">{order.delivery_type || 'Стандарт'}</Text>
                    </View>
                </View>

                <View className="h-10" />
            </ScrollView>
        </SafeAreaView>
    );
}
