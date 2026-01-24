import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { productService } from '../../src/api/productService';
import { ProductCard } from '../../src/components/ProductCard';
import { Search } from 'lucide-react-native';

export default function MarketplaceScreen() {
    const { category } = useLocalSearchParams();
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState((category as string) || '');
    const [page, setPage] = useState(1);

    const fetchProducts = async (isNewSearch = false) => {
        setLoading(true);
        try {
            const currentPage = isNewSearch ? 1 : page;
            let data;
            if (searchQuery) {
                data = await productService.searchProducts(searchQuery, currentPage);
            } else {
                data = await productService.getProductsFromTaobao({ page: currentPage });
            }

            const newProducts = data.data || [];
            if (isNewSearch) {
                setProducts(newProducts);
                setPage(2);
            } else {
                setProducts([...products, ...newProducts]);
                setPage(page + 1);
            }
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts(true);
    }, []);

    const handleSearch = () => {
        fetchProducts(true);
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
            <View className="px-4 mb-4 mt-2">
                <Text className="text-2xl font-bold text-foreground mb-4">Маркетплейс</Text>
                <View className="flex-row items-center bg-card px-4 py-2 rounded-2xl border border-border">
                    <Search size={20} className="text-muted-foreground" />
                    <TextInput
                        placeholder="Поиск товаров из Китая..."
                        placeholderTextColor="hsl(var(--muted-foreground))"
                        className="flex-1 ml-2 h-10 text-foreground"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onSubmitEditing={handleSearch}
                    />
                </View>
            </View>

            <FlatList
                data={products}
                renderItem={({ item }) => (
                    <View className="flex-1 px-2 mb-4">
                        <ProductCard product={item} />
                    </View>
                )}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 20 }}
                onEndReached={() => fetchProducts()}
                onEndReachedThreshold={0.5}
                ListFooterComponent={loading ? <ActivityIndicator color="hsl(var(--primary))" className="my-4" /> : null}
            />
        </SafeAreaView>
    );
}
