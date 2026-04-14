// src/components/SectionHeader.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

/**
 * SectionHeader — displays a section title with an optional live pulse indicator.
 */
const SectionHeader = ({ title, isLive = false, subtitle }) => {
  return (
    <View style={styles.container}>
      <View style={styles.right}>
        {/* Accent bar */}
        <LinearGradient
          colors={isLive ? [colors.destructive, '#FF8080'] : [colors.primary, colors.accent]}
          style={styles.accentBar}
        />
        <View style={styles.textGroup}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && (
            <Text style={styles.subtitle}>{subtitle}</Text>
          )}
        </View>
      </View>

      {/* Live badge */}
      {isLive && (
        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>مباشر الآن</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  right: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
  },
  accentBar: {
    width: 4,
    height: 22,
    borderRadius: 2,
  },
  textGroup: {
    gap: 2,
  },
  title: {
    color: colors.foreground,
    fontSize: 18,
    fontFamily: 'Tajawal_700Bold',
    textAlign: 'right',
  },
  subtitle: {
    color: colors.mutedForeground,
    fontSize: 12,
    fontFamily: 'Tajawal_400Regular',
    textAlign: 'right',
  },
  liveBadge: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: 'rgba(239,68,68,0.12)',
    borderWidth: 1,
    borderColor: colors.destructive,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 5,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.destructive,
  },
  liveText: {
    color: colors.destructive,
    fontSize: 12,
    fontFamily: 'Tajawal_700Bold',
  },
});

export default SectionHeader;
