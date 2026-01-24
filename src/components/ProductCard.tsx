import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Heart, ShoppingCart } from 'lucide-react-native';
import GlassCard from './GlassCard';
import { useCartStore } from '../store/useCartStore';
import { useFavoritesStore } from '../store/useFavoritesStore';

interface ProductCardProps {
    product: {
        id: string;
        name: string;
        price: number;
        images?: string[];
        category?: string;
        rating?: number;
        reviews?: number;
        provider?: string;
    };
    variant?: 'grid' | 'featured';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'grid' }) => {
    const router = useRouter();
    const { addItem } = useCartStore();
    const { toggleFavorite, isFavorite } = useFavoritesStore();

    if (variant === 'featured') {
        // Featured product card (horizontal scroll, 200px width)
        return (
            <TouchableOpacity
                onPress={() => router.push(`/product/${product.id}?provider=${product.provider || 'taobao'}`)}
                className="w-[200px]"
            >
                <GlassCard className="overflow-hidden h-full">
                    <View className="h-40 bg-gradient-to-b from-muted to-card relative overflow-hidden">
                        {product.images?.[0] && (
                            <Image
                                source={{ uri: product.images[0] }}
                                className="w-full h-full"
                                resizeMode="cover"
                            />
                        )}
                        <TouchableOpacity
                            onPress={(e) => {
                                e.stopPropagation();
                                toggleFavorite(product.id);
                            }}
                            className="absolute top-2 right-2 w-8 h-8 rounded-lg items-center justify-center bg-white/80 dark:bg-white/20 border border-white/20"
                        >
                            <Heart
                                size={16}
                                color={isFavorite(product.id) ? '#ef4444' : '#64748b'}
                                fill={isFavorite(product.id) ? '#ef4444' : 'none'}
                            />
                        </TouchableOpacity>
                    </View>

                    <View className="p-3">
                        <Text className="text-[10px] text-foreground/60 mb-1 capitalize" numberOfLines={1}>
                            {product.category || 'electronics'}
                        </Text>
                        <Text className="text-sm font-medium text-foreground mb-1" numberOfLines={2}>
                            {product.name}
                        </Text>
                        <View className="flex-row items-center gap-1 mb-2">
                            <Text className="text-[10px] text-amber-500">
                                ★ {product.rating?.toFixed(1) || '0'}
                            </Text>
                            <Text className="text-[10px] text-foreground/60">
                                ({product.reviews || 0})
                            </Text>
                        </View>
                        <Text className="text-sm font-semibold text-primary mb-2">
                            ${product.price?.toFixed(2) || '0.00'}
                        </Text>
                        <TouchableOpacity
                            onPress={(e) => {
                                e.stopPropagation();
                                addItem({
                                    product_id: product.id,
                                    title: product.name,
                                    price: product.price,
                                    quantity: 1,
                                    image_url: product.images?.[0] || '',
                                });
                            }}
                            className="w-full h-8 rounded-lg bg-primary items-center justify-center"
                        >
                            <Text className="text-primary-foreground text-xs font-medium">Add to cart</Text>
                        </TouchableOpacity>
                    </View>
                </GlassCard>
            </TouchableOpacity>
        );
    }

    // Grid product card (marketplace, 2 columns)
    return (
        <TouchableOpacity
            onPress={() => router.push(`/product/${product.id}?provider=${product.provider || 'taobao'}`)}
            className="flex-1"
        >
            <GlassCard className="overflow-hidden hover:ring-2 hover:ring-primary/40 transition h-full">
                <View className="h-32 bg-gradient-to-b from-muted to-card relative overflow-hidden">
                    {product.images?.[0] && (
                        <Image
                            source={{ uri: product.images[0] }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    )}

                    {/* Favorite button */}
                    <TouchableOpacity
                        onPress={(e) => {
                            e.stopPropagation();
                            toggleFavorite(product.id);
                        }}
                        className="absolute top-2 right-2 w-8 h-8 rounded-lg items-center justify-center bg-white/80 dark:bg-white/20 border border-white/20"
                    >
                        <Heart
                            size={16}
                            color={isFavorite(product.id) ? '#ef4444' : '#64748b'}
                            fill={isFavorite(product.id) ? '#ef4444' : 'none'}
                        />
                    </TouchableOpacity>

                    {/* Price badge */}
                    <View className="absolute top-2 left-2 px-2 py-1 rounded-md bg-primary">
                        <Text className="text-primary-foreground text-xs font-medium">
                            ${product.price?.toFixed(2) || '0.00'}
                        </Text>
                    </View>
                </View>

                <View className="p-3">
                    <Text className="text-[10px] text-foreground/60 mb-1 capitalize" numberOfLines={1}>
                        {product.category || 'electronics'}
                    </Text>
                    <Text className="text-sm font-medium text-foreground mb-2" numberOfLines={2}>
                        {product.name}
                    </Text>
                    {product.rating && (
                        <View className="flex-row items-center gap-2 mb-2">
                            <Text className="text-[10px] text-amber-500">
                                {'★'.repeat(Math.round(product.rating))}
                            </Text>
                            <Text className="text-[10px] text-foreground/60">({product.reviews})</Text>
                        </View>
                    )}
                    <TouchableOpacity
                        onPress={(e) => {
                            e.stopPropagation();
                            addItem({
                                product_id: product.id,
                                title: product.name,
                                price: product.price,
                                quantity: 1,
                                image_url: product.images?.[0] || '',
                            });
                        }}
                        className="w-full h-8 rounded-lg bg-primary items-center justify-center"
                    >
                        <ShoppingCart size={12} color="#fff" />
                        <Text className="text-primary-foreground text-xs font-medium">Add to cart</Text>
                    </TouchableOpacity>
                </View>
            </GlassCard>
        </TouchableOpacity>
    );
};
