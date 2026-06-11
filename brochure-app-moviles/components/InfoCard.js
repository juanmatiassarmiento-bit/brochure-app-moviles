import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';

export default function InfoCard({ item }) {
  // Verificamos qué tipo de tarjeta renderizar
  const hasImage = !!item.image;
  const isPhrase = item.type === 'phrase';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed
      ]}
    >
      {/* 1. Si tiene imagen (Lugares y Comida) */}
      {hasImage && (
        <Image 
          source={{ uri: item.image }} 
          style={styles.cardImage} 
          resizeMode="cover"
        />
      )}

      {/* 2. Si es un Consejo sin imagen, ponemos su emoji */}
      {!hasImage && item.icon && (
        <View style={styles.iconContainer}>
          <Text style={styles.cardIcon}>{item.icon}</Text>
        </View>
      )}

      {/* Contenedor de Textos */}
      <View style={styles.textContainer}>
        <Text style={[styles.title, isPhrase && styles.phraseTitle]}>
          {item.title}
        </Text>
        
        <Text style={styles.description}>
          {item.description}
        </Text>

        {/* Cuadro especial de pronunciación si es una frase */}
        {isPhrase && item.pronunciation && (
          <View style={styles.pronunciationBadge}>
            <Text style={styles.pronunciationText}>{item.pronunciation}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    padding: 14,
    marginBottom: 16,
    borderRadius: 14,
    borderLeftWidth: 5,
    borderLeftColor: '#8B4513', // Tu color marrón de acento
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
    alignItems: 'center',
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  cardImage: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginRight: 14,
  },
  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#F5F5DC', // Fondo cremita claro para los tips
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cardIcon: {
    fontSize: 26,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50', // Tu azul oscuro de cabecera
    marginBottom: 6,
  },
  phraseTitle: {
    fontSize: 20,
    color: '#8B4513', // Resaltamos las frases en marrón
    fontStyle: 'italic',
  },
  description: {
    fontSize: 14,
    color: '#4A4A4A',
    lineHeight: 20,
  },
  pronunciationBadge: {
    marginTop: 8,
    backgroundColor: '#EBF5FB', // Fondo celeste clarito médico/educativo
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  pronunciationText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2980B9',
  },
});