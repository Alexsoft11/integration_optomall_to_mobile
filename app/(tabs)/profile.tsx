import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
    const { user, logout } = useAuthStore();
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.replace('/login');
    };

    return (
        <View className="flex-1 bg-background p-8">
            <View className="items-center mb-8 pt-12">
                <View className="w-24 h-24 bg-primary rounded-full items-center justify-center mb-4">
                    <Text className="text-primary-foreground text-3xl font-bold">
                        {user?.name?.charAt(0) || 'U'}
                    </Text>
                </View>
                <Text className="text-2xl font-bold text-foreground">{user?.name || 'Пользователь'}</Text>
                <Text className="text-muted-foreground">{user?.email || ''}</Text>
            </View>

            <View className="space-y-4">
                <TouchableOpacity
                    onPress={() => router.push('/orders')}
                    className="p-4 bg-card rounded-2xl border border-border mt-4"
                >
                    <Text className="font-medium text-foreground">Мои заказы</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => Alert.alert('Информация', 'Настройки профиля будут доступны в следующем обновлении')}
                    className="p-4 bg-card rounded-2xl border border-border mt-4"
                >
                    <Text className="font-medium text-foreground">Настройки профиля</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={handleLogout}
                    className="p-4 bg-red-500/10 rounded-2xl border border-red-500/20 mt-12"
                >
                    <Text className="text-red-500 font-bold text-center">Выйти</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
