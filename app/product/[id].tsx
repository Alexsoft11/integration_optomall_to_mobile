import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, SafeAreaView, Dimensions, Image } from 'react-native';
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
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    useEffect(() => {
        const fetchDetail = async () => {
            setErrorMsg(null);
            try {
                const data = await productService.getProductDetail(id as string, (provider as string) || 'taobao');
                setProduct(data.detail || data.data);
            } catch (error: any) {
                console.error('Failed to fetch product detail:', error);
                const msg = error?.response?.data?.message || error?.message || 'Не удалось загрузить товар';
                setErrorMsg(msg.includes('Insufficient') ? 'Временно недоступно (технические работы)' : msg);
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id, provider]);

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <ActivityIndicator size="large" color="hsl(var(--primary))" />
            </View>
        );
    }

    if (!product || errorMsg) {
        return (
            <View className="flex-1 justify-center items-center bg-background p-6">
                <Text className="text-xl font-bold text-foreground text-center">
                    {errorMsg || 'Товар не найден'}
                </Text>
                <Text className="text-muted-foreground text-center mt-2">
                    Попробуйте позже или свяжитесь с поддержкой
                </Text>
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="mt-8 bg-primary px-10 py-4 rounded-2xl shadow-lg shadow-primary/20"
                >
                    <Text className="text-primary-foreground font-bold text-lg">Вернуться назад</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const images = product.images ||
        (product.pictures ? product.pictures.map((p: any) => p.image_url) : null) ||
        [product.image_url || product.image];
    const displayPrice = selectedSku ? selectedSku.price : product.price;

    return (
        <View className="flex-1 bg-background">
            <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
                {/* Header/Gallery */}
                <View className="relative">
                    <ImageCarousel images={images} />

                    <View className="absolute top-12 left-0 right-0 p-4 flex-row justify-between items-center">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            className="w-10 h-10 bg-background/50 rounded-lg items-center justify-center border border-white/20"
                        >
                            <ChevronLeft size={24} className="text-foreground" />
                        </TouchableOpacity>

                        <View className="flex-row gap-2">
                            <TouchableOpacity className="w-10 h-10 bg-background/50 rounded-lg items-center justify-center border border-white/20">
                                <Share2 size={20} className="text-foreground" />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => setIsFavorite(!isFavorite)}
                                className="w-10 h-10 bg-background/50 rounded-lg items-center justify-center border border-white/20"
                            >
                                <Heart size={20} className={isFavorite ? "text-red-500" : "text-foreground"} fill={isFavorite ? "#ef4444" : "none"} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Content */}
                <View className="p-4">
                    {/* Price & Provider */}
                    <View className="flex-row justify-between items-start mb-4">
                        <View>
                            <Text className="text-3xl font-bold text-primary">{displayPrice} сум</Text>
                            {product.orginal_price && product.orginal_price !== product.price && (
                                <Text className="text-sm text-muted-foreground line-through">
                                    {product.orginal_price} сум
                                </Text>
                            )}
                        </View>
                        <View className="bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
                            <Text className="text-orange-500 font-bold text-xs uppercase">
                                {product.provider || 'TAOBAO'}
                            </Text>
                        </View>
                    </View>

                    <Text className="text-xl font-semibold text-foreground mb-6 leading-7">
                        {product.title}
                    </Text>

                    {/* Quantity Price Ranges (Wholesale) */}
                    {product.quantityRanges && product.quantityRanges.length > 0 && (
                        <View className="mb-6 bg-card p-4 rounded-2xl border border-border">
                            <Text className="text-sm font-bold text-foreground mb-3">Оптовые цены:</Text>
                            <View className="flex-row justify-between">
                                {product.quantityRanges.map((range: any, idx: number) => (
                                    <View key={idx} className="items-center flex-1">
                                        <Text className="text-xs text-muted-foreground">от {range.minQuantity} шт.</Text>
                                        <Text className="text-sm font-bold text-primary">{range.price} сум</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Sku Selector */}
                    {(product.properties || product.props_list) && (
                        <View className="mb-6">
                            <SkuSelector
                                properties={product.properties || []}
                                skus={product.skus || []}
                                onSkuSelected={setSelectedSku}
                            />
                        </View>
                    )}

                    {/* Attributes / Composition */}
                    {product.composition && (Array.isArray(product.composition) ? product.composition.length > 0 : Object.keys(product.composition).length > 0) && (
                        <View className="mb-6">
                            <Text className="text-lg font-bold text-foreground mb-3">Характеристики</Text>
                            <View className="bg-card rounded-2xl border border-border overflow-hidden">
                                {Array.isArray(product.composition)
                                    ? product.composition.map((item: any, idx: number) => (
                                        <View key={idx} className={`flex-row p-3 ${idx % 2 === 0 ? 'bg-muted/30' : ''}`}>
                                            <Text className="flex-1 text-sm text-muted-foreground">{item.key || item.name}</Text>
                                            <Text className="flex-1 text-sm text-foreground font-medium">{item.value}</Text>
                                        </View>
                                    ))
                                    : Object.entries(product.composition).map(([key, value]: [string, any], idx) => (
                                        <View key={idx} className={`flex-row p-3 ${idx % 2 === 0 ? 'bg-muted/30' : ''}`}>
                                            <Text className="flex-1 text-sm text-muted-foreground">{key}</Text>
                                            <Text className="flex-1 text-sm text-foreground font-medium">{String(value)}</Text>
                                        </View>
                                    ))
                                }
                            </View>
                        </View>
                    )}

                    {/* Description */}
                    <View className="mt-4 border-t border-border pt-6">
                        <Text className="text-xl font-bold text-foreground mb-4">Описание товара</Text>
                        <Text className="text-foreground/80 leading-6 mb-4">
                            {product.description && product.description !== 'undefined'
                                ? product.description
                                : "Подробное описание товара доступно ниже в виде изображений."}
                        </Text>

                        {/* Description Images */}
                        <View className="gap-2">
                            {(product.description_images || product.pictures)?.map((img: any, idx: number) => {
                                const url = typeof img === 'string' ? img : (img.image_url || img.url);
                                if (!url) return null;
                                return (
                                    <Image
                                        key={idx}
                                        source={{ uri: url.startsWith('//') ? `https:${url}` : url }}
                                        style={{ width: '100%', height: 400, borderRadius: 12 }}
                                        resizeMode="contain"
                                    />
                                );
                            })}
                        </View>
                    </View>

                    <View className="h-40" />
                </View>
            </ScrollView>

            {/* Sticky Footer */}
            <BlurView intensity={90} tint="light" className="absolute bottom-0 left-0 right-0 border-t border-border p-4 pb-8 bg-white/80 dark:bg-black/80">
                <View className="flex-row items-center gap-4">
                    <View className="flex-1">
                        <Text className="text-muted-foreground text-xs">Цена за единицу:</Text>
                        <Text className="text-xl font-bold text-primary">{displayPrice} сум</Text>
                    </View>

                    <TouchableOpacity
                        className="flex-[2] bg-primary h-14 rounded-2xl flex-row items-center justify-center shadow-lg shadow-primary/20"
                        onPress={() => {
                            if ((product.properties?.length > 0 || product.props_list) && !selectedSku) {
                                alert("Пожалуйста, выберите параметры товара (цвет, размер)");
                                return;
                            }
                            alert("Товар добавлен в корзину!");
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
