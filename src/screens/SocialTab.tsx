import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Video, Link2, Play, Flame, ExternalLink } from 'lucide-react-native';

const GOLD = '#f59e0b';

const MEDIA_ITEMS = [
  { id: 'reels_1', type: 'reels', title: 'On-Set Creative Direction & Brand Shoots', views: '142K views', duration: '0:58', thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80', url: 'https://www.instagram.com/yashvayayay', tag: 'Trending' },
  { id: 'yt_1', type: 'youtube', title: 'Yashvi Bagga Productions - Official Showreel 2026', views: '320K views', duration: '4:15', thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80', url: 'https://youtube.com/@yashvibagga', tag: 'Official' },
  { id: 'reels_2', type: 'reels', title: 'High-Fashion Editorial Casting Call 2026', views: '89K views', duration: '0:45', thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80', url: 'https://www.instagram.com/yashvayayay', tag: 'Casting' },
  { id: 'yt_2', type: 'youtube', title: 'Casting the Future: Sourcing Faces & SMM Strategy', views: '115K views', duration: '10:30', thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80', url: 'https://youtube.com/@yashvibagga', tag: 'Strategy' },
  { id: 'reels_3', type: 'reels', title: 'Social Media Strategy & Planning Secrets', views: '210K views', duration: '0:59', thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80', url: 'https://www.instagram.com/yashvayayay', tag: 'SMM Insights' },
  { id: 'yt_3', type: 'youtube', title: 'Digital Brand Engagement & Strategic SMM Masterclass', views: '185K views', duration: '12:45', thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80', url: 'https://youtube.com/@yashvibagga', tag: 'Masterclass' },
];

type Filter = 'all' | 'reels' | 'youtube';

export default function SocialTab() {
  const [filter, setFilter] = useState<Filter>('all');
  const filtered = MEDIA_ITEMS.filter(i => filter === 'all' || i.type === filter);

  return (
    <ScrollView
      className="flex-1 bg-slate-950"
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}>
      <View className="px-4 pt-4 gap-6">

        {/* Header */}
        <LinearGradient
          colors={['#050505', '#111111']}
          className="rounded-2xl p-5 border border-white/5">
          <View className="flex-row items-center gap-2 mb-2">
            <Flame size={18} color={GOLD} />
            <Text className="text-[10px] text-brand-gold font-bold tracking-widest uppercase">
              Digital Hub
            </Text>
          </View>
          <Text className="text-xl font-black text-white uppercase tracking-tight mb-2">
            Yashvi Bagga Portfolio
          </Text>
          <Text className="text-xs text-slate-300 leading-relaxed">
            Experience our dynamic creative presence. Connect with official YouTube showreels, trending Instagram reels, and premium social media engagement strategy.
          </Text>
        </LinearGradient>

        {/* Platform Quick Links */}
        <View className="flex-row gap-3">
          <TouchableOpacity
            onPress={() => Linking.openURL('https://youtube.com/@yashvibagga')}
            className="flex-1 flex-row items-center gap-2 rounded-xl p-3 border border-red-500/20"
            style={{ backgroundColor: 'rgba(127,29,29,0.2)' }}
            activeOpacity={0.8}>
            <Video size={20} color="#ef4444" />
            <View className="flex-1">
              <Text className="text-white text-xs font-bold">@yashvibagga</Text>
              <Text className="text-slate-400 text-[10px]">YouTube Channel</Text>
            </View>
            <ExternalLink size={12} color="#6b7280" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => Linking.openURL('https://www.instagram.com/yashvayayay')}
            className="flex-1 flex-row items-center gap-2 rounded-xl p-3 border border-pink-500/20"
            style={{ backgroundColor: 'rgba(131,24,67,0.2)' }}
            activeOpacity={0.8}>
            <Link2 size={20} color="#ec4899" />
            <View className="flex-1">
              <Text className="text-white text-xs font-bold">@yashvayayay</Text>
              <Text className="text-slate-400 text-[10px]">Instagram Profile</Text>
            </View>
            <ExternalLink size={12} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Filter Tabs */}
        <View className="flex-row gap-2">
          {(['all', 'youtube', 'reels'] as Filter[]).map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              className={`px-4 py-2 rounded-full border ${filter === f ? 'border-brand-gold' : 'border-white/10'}`}
              style={{ backgroundColor: filter === f ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.03)' }}>
              <Text className={`text-[11px] font-bold uppercase tracking-wider ${filter === f ? 'text-brand-gold' : 'text-slate-400'}`}>
                {f === 'all' ? 'All' : f === 'youtube' ? 'YouTube' : 'Reels'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Media Grid */}
        <View className="gap-4">
          {filtered.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => Linking.openURL(item.url)}
              activeOpacity={0.85}
              className="rounded-2xl overflow-hidden border border-white/5">
              <View className="h-48 relative">
                <Image
                  source={{ uri: item.thumbnail }}
                  className="w-full h-full absolute"
                  resizeMode="cover"
                />
                <LinearGradient
                  colors={['transparent', 'rgba(5,5,5,0.9)']}
                  className="absolute inset-0"
                />
                {/* Play button */}
                <View className="absolute inset-0 items-center justify-center">
                  <View
                    className="w-12 h-12 rounded-full items-center justify-center"
                    style={{ backgroundColor: 'rgba(0,0,0,0.6)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.2)' }}>
                    <Play size={20} color="#fff" fill="#fff" />
                  </View>
                </View>
                {/* Duration badge */}
                <View
                  className="absolute bottom-3 right-3 px-2 py-1 rounded-md"
                  style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}>
                  <Text className="text-white text-[10px] font-mono">{item.duration}</Text>
                </View>
                {/* Tag */}
                <View
                  className="absolute top-3 left-3 px-2 py-1 rounded-full border border-yellow-500/30"
                  style={{ backgroundColor: 'rgba(245,158,11,0.15)' }}>
                  <Text className="text-brand-gold text-[9px] font-bold uppercase tracking-wider">
                    {item.tag}
                  </Text>
                </View>
              </View>
              <View className="p-3" style={{ backgroundColor: 'rgba(10,10,10,0.9)' }}>
                <View className="flex-row items-center gap-1 mb-1">
                  {item.type === 'youtube'
                    ? <Video size={11} color="#ef4444" />
                    : <Link2 size={11} color="#ec4899" />}
                  <Text className="text-[10px] text-slate-400 uppercase tracking-wider">
                    {item.type === 'youtube' ? 'YouTube' : 'Instagram Reels'}
                  </Text>
                </View>
                <Text className="text-sm font-bold text-white leading-tight mb-1">{item.title}</Text>
                <Text className="text-[11px] text-slate-400">{item.views}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </View>
    </ScrollView>
  );
}
