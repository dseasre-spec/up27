// src/screens/HomeScreen.js
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  StyleSheet,
  ActivityIndicator,
  Text,
  ScrollView,
} from 'react-native';
import { colors } from '../theme/colors';
import {
  subscribeToArticles,
} from '../api/articlesApi';
import Header from '../components/Header';
import HeroSlider from '../components/HeroSlider';
import LiveCard from '../components/LiveCard';
import NewsCard from '../components/NewsCard';
import SectionHeader from '../components/SectionHeader';

const HomeScreen = () => {
  const [activeTab, setActiveTab] = useState('live');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Derived data
  const featuredArticles = articles.filter((a) => a.is_featured);
  const liveArticles = articles.filter((a) => a.is_live);
  const newsArticles = articles.filter((a) => !a.is_live);

  // Subscribe to Firestore realtime updates
  useEffect(() => {
    const unsubscribe = subscribeToArticles((data, err) => {
      if (err) {
        setError('تعذّر تحميل الأخبار. تحقق من اتصالك بالإنترنت.');
      } else {
        setArticles(data);
        setError(null);
      }
      setLoading(false);
      setRefreshing(false);
    });

    return () => unsubscribe();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // onSnapshot will re-fire; refreshing state clears automatically in callback
    // For manual trigger, just re-mount or wait for snapshot
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const handleArticlePress = (article) => {
    // Navigation to detail screen can be added here
    console.log('Article pressed:', article.title);
  };

  // Loading state
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>جارٍ التحميل...</Text>
      </View>
    );
  }

  // Live broadcasts tab content
  const LiveContent = () => (
    <>
      {/* Hero Slider - Featured */}
      {featuredArticles.length > 0 && (
        <HeroSlider
          articles={featuredArticles}
          onPress={handleArticlePress}
        />
      )}

      {/* Live Section */}
      <SectionHeader
        title="البث المباشر"
        subtitle="تابع المباريات الحية الآن"
        isLive={liveArticles.length > 0}
      />

      {liveArticles.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.liveList}
          style={{ paddingBottom: 4 }}
        >
          {liveArticles.map((item) => (
            <LiveCard
              key={item.id}
              article={item}
              onPress={handleArticlePress}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.emptySection}>
          <Text style={styles.emptyText}>لا توجد مباريات مباشرة حالياً</Text>
        </View>
      )}

      {/* Latest News below live */}
      <SectionHeader title="أحدث الأخبار" />
      {newsArticles.map((item) => (
        <NewsCard
          key={item.id}
          article={item}
          onPress={handleArticlePress}
        />
      ))}
    </>
  );

  // Latest news tab content
  const NewsContent = () => (
    <>
      <SectionHeader title="آخر الأخبار" subtitle="تحديثات مستمرة على مدار الساعة" />
      {articles.length > 0 ? (
        articles.map((item) => (
          <NewsCard
            key={item.id}
            article={item}
            onPress={handleArticlePress}
          />
        ))
      ) : (
        <View style={styles.emptySection}>
          <Text style={styles.emptyText}>لا توجد أخبار حالياً</Text>
        </View>
      )}
    </>
  );

  return (
    <View style={styles.screen}>
      {/* Fixed Header */}
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Error Banner */}
      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Scrollable content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        {activeTab === 'live' ? <LiveContent /> : <NewsContent />}

        {/* Bottom padding */}
        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 14,
  },
  loadingText: {
    color: colors.mutedForeground,
    fontSize: 15,
    fontFamily: 'Tajawal_400Regular',
  },
  errorBanner: {
    backgroundColor: 'rgba(239,68,68,0.12)',
    borderBottomWidth: 1,
    borderBottomColor: colors.destructive,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  errorText: {
    color: colors.destructive,
    fontSize: 13,
    fontFamily: 'Tajawal_400Regular',
    textAlign: 'right',
  },
  liveList: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  emptySection: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.mutedForeground,
    fontSize: 14,
    fontFamily: 'Tajawal_400Regular',
  },
});

export default HomeScreen;
