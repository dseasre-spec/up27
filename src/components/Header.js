// src/components/Header.js
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  I18nManager,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

// Force RTL
I18nManager.forceRTL(true);

/**
 * Header component with app logo and tab navigation.
 * @param {string} activeTab - 'live' | 'news'
 * @param {function} onTabChange - callback with new tab value
 */
const Header = ({ activeTab = 'live', onTabChange }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Top gradient line */}
      <LinearGradient
        colors={[colors.primary, colors.accent]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.topLine}
      />

      <View style={styles.inner}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={[colors.primary, colors.accent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoBadge}
          >
            <Text style={styles.logoText}>ر</Text>
          </LinearGradient>
          <Text style={styles.appName}>ركنية</Text>
        </View>

        {/* Tab Buttons */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'live' && styles.tabActive]}
            onPress={() => onTabChange && onTabChange('live')}
            activeOpacity={0.7}
          >
            {activeTab === 'live' && (
              <View style={styles.liveIndicator} />
            )}
            <Text
              style={[
                styles.tabText,
                activeTab === 'live' && styles.tabTextActive,
              ]}
            >
              البث المباشر
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'news' && styles.tabActive]}
            onPress={() => onTabChange && onTabChange('news')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'news' && styles.tabTextActive,
              ]}
            >
              آخر الأخبار
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  topLine: {
    height: 3,
    width: '100%',
  },
  inner: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  logoContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
  },
  logoBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: colors.black,
    fontSize: 18,
    fontFamily: 'Tajawal_700Bold',
    fontWeight: '700',
  },
  appName: {
    color: colors.foreground,
    fontSize: 22,
    fontFamily: 'Tajawal_700Bold',
    letterSpacing: 0.5,
  },
  tabs: {
    flexDirection: 'row-reverse',
    gap: 4,
    backgroundColor: colors.secondary,
    borderRadius: 10,
    padding: 4,
  },
  tab: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 7,
    gap: 6,
  },
  tabActive: {
    backgroundColor: colors.card,
  },
  tabText: {
    color: colors.mutedForeground,
    fontSize: 13,
    fontFamily: 'Tajawal_500Medium',
  },
  tabTextActive: {
    color: colors.foreground,
    fontFamily: 'Tajawal_700Bold',
  },
  liveIndicator: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.destructive,
  },
});

export default Header;
