import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Animated, ImageBackground } from 'react-native';  
import { SafeAreaView } from 'react-native-safe-area-context'; 

import InfoCard from './InfoCard';
// Mantiene intactos tus datos con tus URLs originales
import { places, food, phrases, tips } from './brochure-app-moviles/components/data/franceData';

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('places');

  // Referencia para controlar la posición del scroll al cambiar de pestaña
  const flatListRef = useRef(null);

  // Variables animadas para los botones del menú
  const scalePlaces = useRef(new Animated.Value(1)).current;
  const scaleFood = useRef(new Animated.Value(1)).current;
  const scaleTips = useRef(new Animated.Value(1)).current;
  const scalePhrases = useRef(new Animated.Value(1)).current;

  const getScaleValue = (tab) => {
    switch (tab) {
      case 'places': return scalePlaces;
      case 'food': return scaleFood;
      case 'tips': return scaleTips;
      case 'phrases': return scalePhrases;
      default: return scalePlaces;
    }
  };

  const handlePressIn = (tab) => {
    Animated.timing(getScaleValue(tab), {
      toValue: 0.92,
      duration: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = (tab) => {
    Animated.spring(getScaleValue(tab), {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const getData = () => {
    switch (activeTab) {
      case 'places': return places;
      case 'food': return food;
      case 'tips': return tips;
      case 'phrases': return phrases;
      default: return places;
    }
  };

  const getHeroContent = () => {
    switch (activeTab) {
      case 'places':
        return { title: 'Breathtaking Places', subtitle: 'Explore the most iconic destinations in France' };
      case 'food':
        return { title: 'French Gastronomy', subtitle: 'Taste the world-famous traditional flavors' };
      case 'tips':
        return { title: 'Traveler Guide', subtitle: 'Essential advice for a perfect and smooth trip' };
      case 'phrases':
        return { title: 'Local Language', subtitle: 'Useful everyday words to speak like a native' };
      default:
        return { title: 'Welcome to France', subtitle: 'Discover the magic of travel' };
    }
  };

  const heroContent = getHeroContent();

  const renderHero = () => (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&auto=format&fit=crop&q=80' }} 
      style={styles.heroContainer}
    >
      <View style={styles.heroOverlay}>
        <Text style={styles.heroTitle}>{heroContent.title}</Text>
        <Text style={styles.heroSubtitle}>{heroContent.subtitle}</Text>
      </View>
    </ImageBackground>
  );

  // COMPONENTE DEL FOOTER (Se muestra al final de la lista)
  const renderFooter = () => (
    <View style={styles.footerContainer}>
      <Text style={styles.footerText}>🇫🇷 Vive la France — Plan your next adventure</Text>
      <Text style={styles.footerSubtext}>© 2026 France Travel Guide App</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Título Superior Fijo */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Travel to France</Text>
      </View>

      {/* Menú de Botones Fijo con reseteo de posición instantáneo */}
      <View style={styles.navBar}>
        
        <Animated.View style={{ transform: [{ scale: scalePlaces }] }}>
          <Pressable 
            style={[styles.navButton, activeTab === 'places' && styles.activeButton]}
            onPressIn={() => handlePressIn('places')}
            onPressOut={() => handlePressOut('places')}
            onPress={() => {
              flatListRef.current?.scrollToOffset({ offset: 0, animated: false });
              setActiveTab('places');
            }}
          >
            <Text style={[styles.navText, activeTab === 'places' && styles.activeText]}>Places</Text>
          </Pressable>
        </Animated.View>

        <Animated.View style={{ transform: [{ scale: scaleFood }] }}>
          <Pressable 
            style={[styles.navButton, activeTab === 'food' && styles.activeButton]}
            onPressIn={() => handlePressIn('food')}
            onPressOut={() => handlePressOut('food')}
            onPress={() => {
              flatListRef.current?.scrollToOffset({ offset: 0, animated: false });
              setActiveTab('food');
            }}
          >
            <Text style={[styles.navText, activeTab === 'food' && styles.activeText]}>Food</Text>
          </Pressable>
        </Animated.View>

        <Animated.View style={{ transform: [{ scale: scaleTips }] }}>
          <Pressable 
            style={[styles.navButton, activeTab === 'tips' && styles.activeButton]}
            onPressIn={() => handlePressIn('tips')}
            onPressOut={() => handlePressOut('tips')}
            onPress={() => {
              flatListRef.current?.scrollToOffset({ offset: 0, animated: false });
              setActiveTab('tips');
            }}
          >
            <Text style={[styles.navText, activeTab === 'tips' && styles.activeText]}>Tips</Text>
          </Pressable>
        </Animated.View>

        <Animated.View style={{ transform: [{ scale: scalePhrases }] }}>
          <Pressable 
            style={[styles.navButton, activeTab === 'phrases' && styles.activeButton]}
            onPressIn={() => handlePressIn('phrases')}
            onPressOut={() => handlePressOut('phrases')}
            onPress={() => {
              flatListRef.current?.scrollToOffset({ offset: 0, animated: false });
              setActiveTab('phrases');
            }}
          >
            <Text style={[styles.navText, activeTab === 'phrases' && styles.activeText]}>Phrases</Text>
          </Pressable>
        </Animated.View>

      </View>

      {/* Lista de Tarjetas */}
      <FlatList
        ref={flatListRef}
        data={getData()}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <InfoCard item={item} />}
        ListHeaderComponent={renderHero}
        ListFooterComponent={renderFooter} // Agregamos el Footer aquí abajo
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA', 
  },
  header: {
    paddingVertical: 18,
    backgroundColor: '#2C3E50', 
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#233241',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 4, 
    zIndex: 10, 
  },
  navButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 25, 
    backgroundColor: '#F1F3F5', 
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  activeButton: {
    backgroundColor: '#8B4513', 
    borderColor: '#73390F',
    shadowColor: '#8B4513',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  navText: {
    fontSize: 14,
    fontWeight: '700', 
    color: '#6C757D',
  },
  activeText: {
    color: '#FFFFFF',
  },
  heroContainer: {
    width: '100%',
    height: 140, 
    borderRadius: 12, 
    overflow: 'hidden',
    marginBottom: 16, 
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)', 
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 5,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#E0E0E0',
    textAlign: 'center',
    fontWeight: '500',
  },
  listContent: {
    padding: 16,
    paddingBottom: 10, // Ajustado para que el footer respire bien
  },
  footerContainer: {
    marginTop: 20,
    paddingVertical: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E9ECEF',
  },
  footerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
    textAlign: 'center',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 11,
    color: '#ADB5BD',
    textAlign: 'center',
  },
});