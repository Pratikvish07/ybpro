import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sparkles, Users, Tv, Briefcase, ArrowRight } from 'lucide-react-native';

const GOLD = '#f59e0b';
const BRONZE = '#d97706';
const { width } = Dimensions.get('window');

interface SplashSliderProps {
  onComplete?: () => void;
  isInsideTab?: boolean;
  onExplorePillars?: () => void;
}

const PAGES = [
  {
    title: 'FOUNDATION',
    styledTitle: 'Every dream begins with a Vision.',
    highlightWord: 'Vision.',
    subtitle: 'FOUNDATION NOTE',
    description:
      'YASHVI BAGGA PRODUCTIONS was founded with the belief that creativity has the power to inspire, influence, and transform businesses, brands, and individuals.\n\nWhat started as a passion for creating meaningful content has evolved into a dedicated venture focused on helping brands build authentic connections with their audiences.\n\n"I dedicate this venture to every dreamer who believes that creativity can create opportunities and transform lives." — Yashvi Bagga, Founder',
    Icon: Sparkles,
    tag: 'FOUNDATION',
  },
  {
    title: 'DIGITAL MARKETING',
    styledTitle: "Elevate Your Brand's Digital Presence.",
    highlightWord: 'Digital Presence.',
    subtitle: "Elevate Your Brand's Digital Footprint",
    description:
      'Full-service social media strategy, planning, high-quality content creation, and robust web & mobile application developments tailored for modern brands.',
    Icon: Tv,
    tag: 'SERVICES',
  },
  {
    title: 'PREMIUM CASTING',
    styledTitle: 'Connecting Stories with Faces & Energy.',
    highlightWord: 'Faces & Energy.',
    subtitle: 'Discovering Faces Behind Great Stories',
    description:
      'Connecting directors, advertising agencies, and corporate clients with exceptional actor, model, influencer, and lifestyle talent across the country.',
    Icon: Users,
    tag: 'CASTING',
  },
  {
    title: 'MANPOWER OUTSOURCING',
    styledTitle: 'Flexible Staffing & Workforce Solutions.',
    highlightWord: 'Workforce Solutions.',
    subtitle: 'Flexible Staffing & Workforce Solutions',
    description:
      'Connecting organizations with highly skilled professionals across administration, IT, marketing, creative, and skill training divisions on demand.',
    Icon: Briefcase,
    tag: 'MANPOWER',
  },
];

export default function SplashSlider({ onComplete, isInsideTab, onExplorePillars }: SplashSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = PAGES[currentIndex];
  const Icon = current.Icon;

  const handleNext = () => {
    if (currentIndex < PAGES.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      if (isInsideTab) {
        onExplorePillars?.();
      } else {
        onComplete?.();
      }
    }
  };

  return (
    <LinearGradient
      colors={['#050505', '#111111', '#000000']}
      className="flex-1"
    >
      <View className="flex-1 px-6 pt-14 pb-10 justify-between">
        {/* Top bar */}
        {!isInsideTab && (
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center gap-2">
              <View className="w-8 h-8 rounded-lg overflow-hidden border border-yellow-500/30"
                style={{ backgroundColor: '#111' }}>
                <Image
                  source={{ uri: 'https://ybproductions.co.in/LogoYB.png' }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>
              <Text className="text-brand-gold font-bold text-xs tracking-widest uppercase">
                YASHVI BAGGA
              </Text>
            </View>
            <TouchableOpacity onPress={onComplete}>
              <Text className="text-slate-400 text-xs tracking-wider uppercase">Skip</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Slide content */}
        <View className="flex-1 justify-center items-center mt-8">
          {/* Tag */}
          <View className="px-3 py-1 rounded-full border border-yellow-500/20 mb-6"
            style={{ backgroundColor: 'rgba(245,158,11,0.1)' }}>
            <Text className="text-brand-gold text-[10px] font-bold tracking-widest uppercase">
              {current.tag}
            </Text>
          </View>

          {/* Icon */}
          <View className="w-24 h-24 rounded-full border border-white/10 items-center justify-center mb-8"
            style={{ backgroundColor: 'rgba(30,30,30,0.5)' }}>
            <Icon size={40} color={GOLD} />
          </View>

          {/* Title */}
          <Text className="text-3xl text-white font-light text-center leading-tight mb-3 tracking-tight">
            {current.styledTitle.replace(current.highlightWord, '')}
            <Text style={{ color: GOLD, fontWeight: 'bold' }}>{current.highlightWord}</Text>
          </Text>

          {/* Subtitle */}
          <Text className="text-sm text-yellow-300/90 text-center mb-4 tracking-wide">
            {current.subtitle}
          </Text>

          {/* Description */}
          <ScrollView className="max-h-40" showsVerticalScrollIndicator={false}>
            <Text className="text-xs text-slate-300 text-center leading-relaxed px-4">
              {current.description}
            </Text>
          </ScrollView>
        </View>

        {/* Footer */}
        <View className="items-center gap-6">
          {/* Dots */}
          <View className="flex-row gap-2">
            {PAGES.map((_, idx) => (
              <TouchableOpacity key={idx} onPress={() => setCurrentIndex(idx)}>
                <View
                  className={`h-2 rounded-full ${idx === currentIndex ? 'w-6' : 'w-2 bg-slate-600'}`}
                  style={idx === currentIndex ? { width: 24, backgroundColor: GOLD } : {}}
                />
              </TouchableOpacity>
            ))}
          </View>

          {/* CTA Button */}
          <TouchableOpacity
            onPress={handleNext}
            activeOpacity={0.85}
            className="w-full rounded-xl py-4 items-center justify-center flex-row gap-2"
            style={{ backgroundColor: GOLD }}>
            <Text className="text-black font-bold text-sm tracking-wider uppercase">
              {currentIndex === PAGES.length - 1
                ? isInsideTab
                  ? 'Explore Pillars'
                  : 'Get Started'
                : 'Continue'}
            </Text>
            <ArrowRight size={16} color="#000" />
          </TouchableOpacity>

          <Text className="text-[9px] text-slate-500 tracking-widest uppercase">
            YASHVI BAGGA PRODUCTIONS © 2026
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
}
