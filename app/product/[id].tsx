import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, SafeAreaView, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { productService } from '../../src/api/productService';
import { ImageCarousel } from '../../src/components/ImageCarousel';
import { SkuSelector } from '../../src/components/SkuSelector';
import { ChevronLeft, Share2, Heart, ShoppingCart } from 'lucide-react-native';
import { BlurView } from 'expo-blur';

export default function ProductDetailScreen() {
    const { id, provider } = useLocalSearchParams();
    const router = useRouter();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedSku, setSelectedSku] = useState<any>(null);
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const data = await productService.getProductDetail(id as string, (provider as string) || 'taobao');
                setProduct(data.data);
            } catch (error) {
                console.error('Failed to fetch product detail:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id]);

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <ActivityIndicator size="large" color="hsl(var(--primary))" />
            </View>
        );
    }

    if (!product) {
        return (
            <View className="flex-1 justify-center items-center bg-background p-4">
                <Text className="text-xl font-bold text-foreground">Товар не найден</Text>
                <TouchableOpacity onPress={() => router.back()} className="mt-4 bg-primary px-6 py-2 rounded-xl">
                    <Text className="text-primary-foreground font-bold">Назад</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const images = product.images || [product.image_url];
    const displayPrice = selectedSku ? selectedSku.price : product.price;

    return (
        <View className="flex-1 bg-background">
            <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
                {/* Header/Gallery */}
                <View className="relative">
                    <ImageCarousel images={images} />

                    <SafeAreaView className="absolute top-0 left-0 right-0 p-4 flex-row justify-between items-center">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            className="w-10 h-10 bg-background/50 rounded-full items-center justify-center backdrop-blur-md border border-white/20"
                        >
                            <ChevronLeft size={24} className="text-foreground" />
                        </TouchableOpacity>

                        <View className="flex-row space-x-2">
                            <TouchableOpacity className="w-10 h-10 bg-background/50 rounded-full items-center justify-center backdrop-blur-md border border-white/20">
                                <Share2 size={20} className="text-foreground" />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => setIsFavorite(!isFavorite)}
                                className="w-10 h-10 bg-background/50 rounded-full items-center justify-center backdrop-blur-md border border-white/20"
                            >
                                <Heart size={20} className={isFavorite ? "text-red-500" : "text-foreground"} fill={isFavorite ? "#ef4444" : "none"} />
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>
                </View>

                {/* Content */}
                <View className="p-4">
                    <View className="flex-row justify-between items-start mb-2">
                        <Text className="text-2xl font-bold text-primary">{displayPrice} сум</Text>
                        <View className="bg-orange-500/10 px-2 py-1 rounded-md border border-orange-500/20">
                            <Text className="text-orange-500 font-bold text-xs">TAOBAO</Text>
                        </View>
                    </View>

                    <Text className="text-lg font-bold text-foreground mb-4" numberOfLines={3}>
                        {product.title}
                    </Text>

                    {/* Sku Selector */}
                    {product.properties && product.properties.length > 0 && (
                        <SkuSelector
                            properties={product.properties}
                            skus={product.skus || []}
                            onSkuSelected={setSelectedSku}
                        />
                    )}

                    {/* Description Placeholder */}
                    <View className="mt-4 border-t border-border pt-4">
                        <Text className="text-xl font-bold text-foreground mb-2">Описание</Text>
                        <Text className="text-muted-foreground leading-6">
                            {product.description || "Информация о товаре загружается или отсутствует."}
                        </Text>
                    </View>

                    <View className="h-32" /> {/* Space for sticky footer */}
                </View>
            </ScrollView>

            {/* Sticky Footer */}
            <BlurView intensity={80} tint="dark" className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-4 pb-8 bg-background/80">
                <View className="flex-row items-center space-x-4">
                    <View className="flex-1">
                        <Text className="text-muted-foreground text-xs">Итого:</Text>
                        <Text className="text-xl font-bold text-foreground">{displayPrice} сум</Text>
                    </View>

                    <TouchableOpacity
                        className="flex-[2] bg-primary h-14 rounded-2xl flex-row items-center justify-center"
                        onPress={() => {
                            if (product.properties?.length > 0 && !selectedSku) {
                                alert("Пожалуйста, выберите параметры товара");
                                return;
                            }
                            alert("Добавлено в корзину");
                        }}
                    >
                        <ShoppingCart size={20} className="text-primary-foreground" />
                        <Text className="text-primary-foreground font-bold ml-2 text-lg">В корзину</Text>
                    </TouchableOpacity>
                </View>
            </BlurView>
        </View>
    );
}
