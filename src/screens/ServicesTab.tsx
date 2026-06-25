import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Globe, Users, Cpu, UserCheck, ChevronRight, ChevronDown, Check, Tv, Lock } from 'lucide-react-native';
import { db } from '../firebase';
import { collection, query, getDocs } from 'firebase/firestore';

const GOLD = '#f59e0b';

interface ServicesTabProps {
  onApplyClick: () => void;
  isSkipped: boolean;
}

const SERVICES = [
  {
    key: 'smm',
    title: 'Social Media Management',
    Icon: Tv,
    headline: 'Transforming Brands Through Strategic Digital Engagement',
    summary: "In today's connected world, social media is a powerful tool for building brand awareness, engaging customers, generating leads, and driving business growth.",
    offerings: [
      'Social Media Strategy & Planning',
      'Content Creation & Management',
      'Platform Management (Instagram, Facebook, LinkedIn, YouTube)',
      'Community Engagement',
      'Influencer & Creator Collaborations',
      'Paid Advertising & Campaign Management',
      'Performance Monitoring & Analytics',
    ],
  },
  {
    key: 'casting',
    title: 'Casting Services',
    Icon: Users,
    headline: 'Discovering the Right Talent for Every Story',
    summary: 'Every successful production begins with the right cast. Whether for advertisements, feature films, OTT web series, corporate training, music videos, or fashion shoots.',
    offerings: [
      'Commercial & Advertisement Casting',
      'Film & Entertainment Casting',
      'Model & Fashion Casting',
      'Corporate & Event Casting',
      'Influencer & Brand Ambassador Casting',
    ],
  },
  {
    key: 'it',
    title: 'IT & App Development',
    Icon: Cpu,
    headline: 'Delivering Cutting-Edge Digital Solutions',
    summary: 'We design and develop custom websites, mobile apps, and digital tools that elevate brands, streamline operations, and create powerful user experiences.',
    offerings: [
      'Web Application Development',
      'Mobile App Development (Android & iOS)',
      'E-Commerce Solutions',
      'CMS Platforms & Dashboard Systems',
      'SEO & Digital Optimization',
    ],
  },
  {
    key: 'manpower',
    title: 'Manpower Outsourcing',
    Icon: UserCheck,
    headline: 'Flexible Staffing & Workforce Solutions',
    summary: 'Connecting organizations with highly skilled professionals across administration, IT, marketing, creative, and skill training divisions on demand.',
    offerings: [
      'Permanent Staffing Solutions',
      'Contract & Project-Based Deployment',
      'Event-Based Staffing',
      'Skill Training & Development Programs',
      'Executive & Leadership Hiring',
    ],
  },
];

export default function ServicesTab({ onApplyClick, isSkipped }: ServicesTabProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <ScrollView
      className="flex-1 bg-slate-950"
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}>
      <View className="px-4 pt-4 gap-5">

        {/* Header */}
        <LinearGradient
          colors={['#050505', '#111111']}
          className="rounded-2xl p-5 border border-white/5">
          <View className="flex-row items-center gap-2 mb-2">
            <Globe size={18} color={GOLD} />
            <Text className="text-[10px] text-brand-gold font-bold tracking-widest uppercase">
              What We Do
            </Text>
          </View>
          <Text className="text-xl font-black text-white uppercase tracking-tight mb-2">
            Our Services
          </Text>
          <Text className="text-xs text-slate-300 leading-relaxed">
            From digital strategy to talent casting and manpower solutions — we offer a comprehensive suite of professional services.
          </Text>
        </LinearGradient>

        {/* Services Accordion */}
        {SERVICES.map((service, idx) => {
          const Icon = service.Icon;
          const isOpen = expandedIndex === idx;

          return (
            <View
              key={service.key}
              className="rounded-2xl overflow-hidden border border-white/5"
              style={{ backgroundColor: 'rgba(10,10,10,0.6)' }}>
              <TouchableOpacity
                onPress={() => setExpandedIndex(isOpen ? null : idx)}
                activeOpacity={0.8}
                className="flex-row items-center gap-3 p-4">
                <View
                  className="w-10 h-10 rounded-xl items-center justify-center"
                  style={{ backgroundColor: 'rgba(245,158,11,0.1)', borderWidth: 1, borderColor: 'rgba(245,158,11,0.2)' }}>
                  <Icon size={18} color={GOLD} />
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-bold text-white">{service.title}</Text>
                  <Text className="text-[11px] text-slate-400 mt-0.5" numberOfLines={1}>
                    {service.headline}
                  </Text>
                </View>
                {isOpen
                  ? <ChevronDown size={18} color={GOLD} />
                  : <ChevronRight size={18} color="#6b7280" />}
              </TouchableOpacity>

              {isOpen && (
                <View className="px-4 pb-4 border-t border-white/5">
                  <Text className="text-[11px] text-slate-300 leading-relaxed mt-3 mb-4">
                    {service.summary}
                  </Text>
                  <View className="gap-2">
                    {service.offerings.map((o, i) => (
                      <View key={i} className="flex-row items-start gap-2">
                        <Check size={13} color={GOLD} style={{ marginTop: 1 }} />
                        <Text className="text-[11px] text-slate-300 flex-1 leading-relaxed">{o}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
            </View>
          );
        })}

        {/* Apply CTA */}
        <TouchableOpacity
          onPress={onApplyClick}
          activeOpacity={0.85}
          className="rounded-2xl p-5 items-center border border-yellow-500/20"
          style={{ backgroundColor: 'rgba(245,158,11,0.08)' }}>
          {isSkipped && (
            <View className="flex-row items-center gap-1 mb-2">
              <Lock size={12} color="#f59e0b" />
              <Text className="text-[10px] text-brand-gold tracking-wider uppercase">Login Required for Full Access</Text>
            </View>
          )}
          <Text className="text-brand-gold font-black text-base uppercase tracking-wider mb-1">
            Apply / Register
          </Text>
          <Text className="text-slate-400 text-xs text-center">
            Submit your casting, manpower, or collaboration application now.
          </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}
