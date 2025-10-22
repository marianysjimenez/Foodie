import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Alert, FlatList } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';
import AsyncStorage from '@react-native-async-storage/async-storage';

type FavoritesScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Favorites'>;

interface Props {
  navigation: FavoritesScreenNavigationProp;
}

interface FavoriteItem {
  id: string;
  name: string;
  type: 'restaurant' | 'recipe' | 'cuisine';
  description: string;
  dateAdded: string;
}

export default function FavoritesScreen({ navigation }: Props) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const savedFavorites = await AsyncStorage.getItem('userFavorites');
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      } else {
        // Add some sample data if no favorites exist
        const sampleFavorites: FavoriteItem[] = [
          {
            id: '1',
            name: 'Margherita Pizza',
            type: 'recipe',
            description: 'Classic Italian pizza with fresh basil and mozzarella',
            dateAdded: new Date().toISOString(),
          },
          {
            id: '2',
            name: 'Sushi Saito',
            type: 'restaurant',
            description: 'Premium sushi restaurant in Tokyo',
            dateAdded: new Date().toISOString(),
          },
          {
            id: '3',
            name: 'Thai Cuisine',
            type: 'cuisine',
            description: 'Love the spicy and aromatic flavors',
            dateAdded: new Date().toISOString(),
          },
        ];
        setFavorites(sampleFavorites);
        await AsyncStorage.setItem('userFavorites', JSON.stringify(sampleFavorites));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const saveFavorites = async (newFavorites: FavoriteItem[]) => {
    try {
      await AsyncStorage.setItem('userFavorites', JSON.stringify(newFavorites));
      setFavorites(newFavorites);
    } catch (error) {
      console.error('Error saving favorites:', error);
      Alert.alert('Error', 'Failed to save favorites');
    }
  };

  const removeFavorite = (id: string) => {
    Alert.alert(
      'Remove Favorite',
      'Are you sure you want to remove this item from your favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            const newFavorites = favorites.filter(item => item.id !== id);
            saveFavorites(newFavorites);
          },
        },
      ]
    );
  };

  const addSampleFavorite = () => {
    const newFavorite: FavoriteItem = {
      id: Date.now().toString(),
      name: 'Sample Favorite',
      type: 'recipe',
      description: 'This is a sample favorite item',
      dateAdded: new Date().toISOString(),
    };
    const newFavorites = [...favorites, newFavorite];
    saveFavorites(newFavorites);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'restaurant': return '🍽️';
      case 'recipe': return '👨‍🍳';
      case 'cuisine': return '🌍';
      default: return '❤️';
    }
  };

  const renderFavoriteItem = ({ item }: { item: FavoriteItem }) => (
    <View style={styles.favoriteItem}>
      <View style={styles.itemHeader}>
        <Text style={styles.typeIcon}>{getTypeIcon(item.type)}</Text>
        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemType}>{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</Text>
        </View>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => removeFavorite(item.id)}
        >
          <Text style={styles.removeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.itemDescription}>{item.description}</Text>
      <Text style={styles.itemDate}>
        Added: {new Date(item.dateAdded).toLocaleDateString()}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>❤️ My Favorites</Text>
          <TouchableOpacity style={styles.addButton} onPress={addSampleFavorite}>
            <Text style={styles.addButtonText}>+ Add Sample</Text>
          </TouchableOpacity>
        </View>

        {favorites.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🍽️</Text>
            <Text style={styles.emptyTitle}>No Favorites Yet</Text>
            <Text style={styles.emptyDescription}>
              Start adding your favorite restaurants, recipes, and cuisines!
            </Text>
            <TouchableOpacity style={styles.addFirstButton} onPress={addSampleFavorite}>
              <Text style={styles.buttonText}>Add Your First Favorite</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={favorites}
            renderItem={renderFavoriteItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    padding: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  emptyDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  addFirstButton: {
    backgroundColor: '#FF6B6B',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listContainer: {
    paddingBottom: 20,
  },
  favoriteItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  typeIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  itemType: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
  },
  removeButton: {
    backgroundColor: '#f44336',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  itemDate: {
    fontSize: 12,
    color: '#999',
  },
});
