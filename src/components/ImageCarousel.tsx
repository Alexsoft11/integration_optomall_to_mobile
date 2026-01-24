import React, { useState } from 'react';
import { View, FlatList, Image, Dimensions, StyleSheet, Text } from 'react-native';

const { width: windowWidth } = Dimensions.get('window');

interface ImageCarouselProps {
    images: string[];
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({ images }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const onViewableItemsChanged = ({ viewableItems }: any) => {
        if (viewableItems.length > 0) {
            setActiveIndex(viewableItems[0].index || 0);
        }
    };

    return (
        <View className="relative">
            <FlatList
                data={images}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item }) => (
                    <Image
                        source={{ uri: item }}
                        style={{ width: windowWidth, height: 400 }}
                        resizeMode="cover"
                    />
                )}
            />

            {images.length > 1 && (
                <View className="absolute bottom-4 left-0 right-0 flex-row justify-center space-x-2">
                    {images.map((_, index) => (
                        <View
                            key={index}
                            className={`h-2 rounded-full ${index === activeIndex ? 'w-6 bg-primary' : 'w-2 bg-white/50'
                                }`}
                        />
                    ))}
                </View>
            )}

            <View className="absolute bottom-4 right-4 bg-black/50 px-3 py-1 rounded-full">
                <Text className="text-white text-xs font-bold">
                    {activeIndex + 1} / {images.length}
                </Text>
            </View>
        </View>
    );
};
