// src/components/LiveCard.js
import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.72;

/**
 * LiveCard — horizontal card for live broadcasts with a pulsing LIVE badge.
 */
const LiveCard = ({ article, onPress }) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, []);

  if (!article) return null;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => onPress && onPress(article)}
    >
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: article.image_url }}
          style={styles.image}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(22,26,32,0.9)']}
          style={styles.gradient}
        />
      </View>

      {/* Live badge — pulsing dot */}
      <View style={styles.liveBadge}>
        <Animated.View style={[styles.liveDotOuter, { opacity: pulseAnim }]} />
        <View style={styles.liveDotInner} />
        <Text style={styles.liveLabel}>LIVE</Text>
      </View>

      {/* Text content */}
      <View style={styles.content}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{article.category}</Text>
        </View>
        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={styles.summary} numberOfLines={1}>
          {article.summary}
        </Text>

        {/* Watch button */}
        <LinearGradient
          colors={[colors.primary, '#00A852']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.watchButton}
        >
          <Text style={styles.watchButtonText}>▶ شاهد الآن</Text>
        </LinearGradient>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  imageContainer: {
    height: 155,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  liveBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: colors.destructive,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
    gap: 5,
  },
  liveDotOuter: {
    position: 'absolute',
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.white,
  },
  liveDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.white,
  },
  liveLabel: {
    color: colors.white,
    fontSize: 11,
    fontFamily: 'Tajawal_700Bold',
    letterSpacing: 1,
  },
  content: {
    padding: 12,
    gap: 7,
  },
  categoryBadge: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 5,
  },
  categoryText: {
    color: colors.primary,
    fontSize: 10,
    fontFamily: 'Tajawal_500Medium',
  },
  title: {
    color: colors.foreground,
    fontSize: 14,
    fontFamily: 'Tajawal_700Bold',
    textAlign: 'right',
    lineHeight: 22,
  },
  summary: {
    color: colors.mutedForeground,
    fontSize: 12,
    fontFamily: 'Tajawal_400Regular',
    textAlign: 'right',
  },
  watchButton: {
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  watchButtonText: {
    color: colors.black,
    fontSize: 13,
    fontFamily: 'Tajawal_700Bold',
  },
});

export default LiveCard;
