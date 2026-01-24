import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Sparkles, ArrowRight, Heart, ShoppingCart, Star } from 'lucide-react-native';
import GlassCard from '../../src/components/GlassCard';
import { ProductCard } from '../../src/components/ProductCard';
import { productService } from '../../src/api/productService';
import { useCartStore } from '../../src/store/useCartStore';
import { useFavoritesStore } from '../../src/store/useFavoritesStore';

const { width: windowWidth } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { addItem } = useCartStore();
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featured, latest] = await Promise.all([
          productService.getProducts({ query: 'top', productsCount: 4 }),
          productService.getProducts({ query: 'discount', productsCount: 8 })
        ]);
        setFeaturedProducts(featured.products || []);
        setLatestProducts(latest.products || []);
      } catch (error) {
        console.error('Failed to fetch home data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const categories = [
    { id: 'electronics', label: 'Electronics', icon: '⚡' },
    { id: 'clothing', label: 'Clothing', icon: '👕' },
    { id: 'dishes', label: 'Dishes', icon: '🍽️' },
    { id: 'sports', label: 'Sports', icon: '⚽' },
  ];

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-background">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 pb-6 pt-2 space-y-6">

          {/* Hero Banner */}
          <GlassCard className="neon-card rounded-3xl overflow-hidden">
            <View className="p-5 relative">
              {/* Background blur effects */}
              <View className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-40 bg-primary/40" />
              <View className="absolute bottom-0 -left-10 w-28 h-28 rounded-full blur-3xl opacity-40 bg-accent/40" />

              <View className="flex-row items-center gap-2">
                <Sparkles size={14} color="#94a3b8" />
                <Text className="text-xs text-foreground/70">Global marketplace from China</Text>
              </View>

              <Text
                className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
                style={{ fontFamily: 'System' }}
              >
                ChinaMall
              </Text>

              <Text className="mt-1 text-foreground/70 text-sm">
                Shop directly from China with guaranteed quality and fast shipping worldwide.
              </Text>

              <View className="mt-4 flex-row gap-2">
                <TouchableOpacity
                  onPress={() => router.push('/marketplace')}
                  className="flex-row items-center gap-2 px-4 h-10 rounded-xl bg-primary shadow-md"
                >
                  <Text className="text-primary-foreground font-medium">Shop Now</Text>
                  <ArrowRight size={16} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center px-4 h-10 rounded-xl bg-white/60 dark:bg-white/10 border border-white/30">
                  <Text className="text-sm text-foreground">Categories</Text>
                </TouchableOpacity>
              </View>
            </View>
          </GlassCard>

          {/* Categories */}
          <View className="space-y-3">
            <View className="flex-row items-center justify-between px-1">
              <Text className="text-lg font-bold text-foreground" style={{ fontFamily: 'System' }}>
                Shop by category
              </Text>
              <TouchableOpacity onPress={() => router.push('/marketplace')}>
                <Text className="text-sm text-primary font-medium">See all</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 12, paddingHorizontal: 4 }}
            >
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => router.push(`/marketplace?category=${cat.id}`)}
                  className="items-center"
                  style={{ width: 80 }}
                >
                  <View className="w-16 h-16 rounded-2xl bg-white/60 dark:bg-card border border-border items-center justify-center mb-2 shadow-sm">
                    <Text className="text-3xl">{cat.icon}</Text>
                  </View>
                  <Text
                    className="text-[11px] font-semibold text-foreground text-center"
                    numberOfLines={1}
                  >
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Featured Products */}
          <View className="space-y-3">
            <View className="flex-row items-center justify-between">
              <Text className="text-lg font-semibold text-foreground" style={{ fontFamily: 'System' }}>
                Best sellers
              </Text>
              <TouchableOpacity onPress={() => router.push('/marketplace')}>
                <Text className="text-sm text-foreground/70">View all</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              snapToInterval={216} // 200 (card) + 16 (gap)
              decelerationRate="fast"
              contentContainerStyle={{ gap: 16, paddingRight: 20 }}
            >
              {featuredProducts.map((product: any) => (
                <ProductCard key={product.id} product={product} variant="featured" />
              ))}
            </ScrollView>
          </View>

          {/* Latest Products */}
          <View className="space-y-3">
            <View className="flex-row items-center justify-between">
              <Text className="text-lg font-semibold text-foreground" style={{ fontFamily: 'System' }}>
                New arrivals
              </Text>
              <TouchableOpacity onPress={() => router.push('/marketplace')}>
                <Text className="text-sm text-foreground/70">Browse all</Text>
              </TouchableOpacity>
            </View>

            <View className="flex-row flex-wrap justify-between">
              {latestProducts.map((product: any) => (
                <View key={product.id} className="w-[48%] mb-4">
                  <ProductCard product={product} />
                </View>
              ))}
            </View>
          </View>

          {/* Shipping Banner */}
          <GlassCard className="rounded-2xl p-4 flex-row items-center gap-3">
            <View className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/50 to-accent/40" />
            <View className="flex-1">
              <Text className="text-sm font-medium text-foreground">Free shipping on orders over $50</Text>
              <Text className="text-foreground/70 text-xs">Worldwide delivery in 10-30 days</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Star size={16} color="#fbbf24" fill="#fbbf24" />
              <Text className="text-xs font-medium text-accent">Verified seller</Text>
            </View>
          </GlassCard>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
