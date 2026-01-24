import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';

interface Property {
    id: string;
    name: string;
    values: {
        id: string;
        name: string;
        image?: string;
    }[];
}

interface Sku {
    id: string;
    properties: { [key: string]: string }; // propertyId: valueId
    price: number;
    stock: number;
}

interface SkuSelectorProps {
    properties: Property[];
    skus: Sku[];
    onSkuSelected: (sku: Sku | null) => void;
}

export const SkuSelector: React.FC<SkuSelectorProps> = ({ properties, skus, onSkuSelected }) => {
    const [selectedValues, setSelectedValues] = useState<{ [key: string]: string }>({});

    const toggleSelection = (propertyId: string, valueId: string) => {
        setSelectedValues((prev) => {
            const next = { ...prev };
            if (next[propertyId] === valueId) {
                delete next[propertyId];
            } else {
                next[propertyId] = valueId;
            }
            return next;
        });
    };

    useEffect(() => {
        const isAllSelected = properties.every((p) => selectedValues[p.id]);
        if (isAllSelected) {
            const matchingSku = skus.find((sku) => {
                return properties.every((p) => sku.properties[p.id] === selectedValues[p.id]);
            });
            onSkuSelected(matchingSku || null);
        } else {
            onSkuSelected(null);
        }
    }, [selectedValues, properties, skus]);

    return (
        <View className="p-4">
            {properties.map((prop) => (
                <View key={prop.id} className="mb-6">
                    <Text className="text-lg font-bold text-foreground mb-3">{prop.name}</Text>
                    <View className="flex-row flex-wrap">
                        {prop.values.map((val) => {
                            const isSelected = selectedValues[prop.id] === val.id;
                            return (
                                <TouchableOpacity
                                    key={val.id}
                                    onPress={() => toggleSelection(prop.id, val.id)}
                                    className={`mr-2 mb-2 px-4 py-2 rounded-xl border-2 flex-row items-center ${isSelected ? 'border-primary bg-primary/10' : 'border-border bg-card'
                                        }`}
                                >
                                    {val.image && (
                                        <Image
                                            source={{ uri: val.image }}
                                            className="w-8 h-8 rounded-md mr-2"
                                            resizeMode="cover"
                                        />
                                    )}
                                    <Text className={`font-medium ${isSelected ? 'text-primary' : 'text-muted-foreground'}`}>
                                        {val.name}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>
            ))}
        </View>
    );
};
