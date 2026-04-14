// src/api/articlesApi.js
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  where,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';

const ARTICLES_COLLECTION = 'articles';

/**
 * Subscribe to all articles ordered by created_at descending.
 * Returns an unsubscribe function to stop listening.
 */
export const subscribeToArticles = (callback) => {
  const q = query(
    collection(db, ARTICLES_COLLECTION),
    orderBy('created_at', 'desc')
  );

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const articles = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      callback(articles, null);
    },
    (error) => {
      console.error('Firestore subscription error:', error);
      callback([], error);
    }
  );

  return unsubscribe;
};

/**
 * Subscribe to featured articles only.
 */
export const subscribeToFeaturedArticles = (callback) => {
  const q = query(
    collection(db, ARTICLES_COLLECTION),
    where('is_featured', '==', true),
    orderBy('created_at', 'desc')
  );

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const articles = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      callback(articles, null);
    },
    (error) => {
      console.error('Featured articles subscription error:', error);
      callback([], error);
    }
  );

  return unsubscribe;
};

/**
 * Subscribe to live broadcasts only.
 */
export const subscribeToLiveArticles = (callback) => {
  const q = query(
    collection(db, ARTICLES_COLLECTION),
    where('is_live', '==', true),
    orderBy('created_at', 'desc')
  );

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const articles = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      callback(articles, null);
    },
    (error) => {
      console.error('Live articles subscription error:', error);
      callback([], error);
    }
  );

  return unsubscribe;
};

/**
 * Seed sample articles into Firestore (for development/testing).
 */
export const seedSampleArticles = async () => {
  const sampleArticles = [
    {
      title: 'مباشر: مباراة العراق اليوم',
      summary: 'تابع أحداث المباراة لحظة بلحظة في تصفيات كأس آسيا',
      image_url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
      category: 'مباريات',
      is_featured: true,
      is_live: true,
      video_url: 'https://example.com/live',
      created_at: serverTimestamp(),
    },
    {
      title: 'الأهلي يتوج بكأس الدوري للمرة الثالثة عشرة',
      summary: 'حقق الأهلي المصري لقب الدوري بفوزه الساحق أمام الزمالك بثلاثة أهداف مقابل هدف',
      image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800',
      category: 'دوريات',
      is_featured: true,
      is_live: false,
      video_url: null,
      created_at: serverTimestamp(),
    },
    {
      title: 'رونالدو يُسجل هدفه رقم 900 في مسيرته الاحترافية',
      summary: 'أحرز نجم النصر السعودي كريستيانو رونالدو هدفاً تاريخياً ليصل إلى رقم قياسي جديد',
      image_url: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=800',
      category: 'أخبار',
      is_featured: false,
      is_live: false,
      video_url: null,
      created_at: serverTimestamp(),
    },
    {
      title: 'بث مباشر: نهائي دوري أبطال أوروبا',
      summary: 'شاهد نهائي دوري أبطال أوروبا بين ريال مدريد وبايرن ميونخ مباشرةً',
      image_url: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800',
      category: 'بطولات',
      is_featured: true,
      is_live: true,
      video_url: 'https://example.com/ucl-final',
      created_at: serverTimestamp(),
    },
    {
      title: 'المنتخب السعودي يستعد لتصفيات كأس العالم',
      summary: 'بدأ المنتخب السعودي معسكره الإعدادي استعداداً للجولة الثالثة من التصفيات الآسيوية',
      image_url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      category: 'منتخبات',
      is_featured: false,
      is_live: false,
      video_url: null,
      created_at: serverTimestamp(),
    },
    {
      title: 'برشلونة يُعلن عن صفقة الصيف المدوية',
      summary: 'أعلن نادي برشلونة رسمياً عن التعاقد مع نجم ليفربول في صفقة تاريخية بلغت 180 مليون يورو',
      image_url: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800',
      category: 'انتقالات',
      is_featured: false,
      is_live: false,
      video_url: null,
      created_at: serverTimestamp(),
    },
  ];

  try {
    for (const article of sampleArticles) {
      await addDoc(collection(db, ARTICLES_COLLECTION), article);
    }
    console.log('Sample articles seeded successfully!');
  } catch (error) {
    console.error('Error seeding articles:', error);
  }
};
