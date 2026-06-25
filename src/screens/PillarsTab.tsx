import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Award, Heart, Check } from 'lucide-react-native';

const GOLD = '#f59e0b';

const PILLARS = [
  { role: 'Marketing Head', desc: 'Leading our strategic marketing initiatives, brand positioning, campaign planning, and business growth. Ensures maximum reach and customer engagement.' },
  { role: 'Creative Design Head', desc: 'Oversees visual identity and creative direction. Transforms abstract ideas into powerful, cohesive visual experiences.' },
  { role: 'Accounts Manager', desc: 'Ensures smooth financial operations, project budgeting, vendor coordination, and billing transparency to support sustainable growth.' },
  { role: 'Lead Graphic Designer', desc: 'Brings concepts to life through creative social media visuals, branding resources, and innovative campaign assets.' },
  { role: 'Lead Content Manager', desc: 'Develops compelling content strategies, managing copywriting and storytelling platforms to build deep audience connections.' },
  { role: 'Audio-Visual Production Head', desc: 'Leads planning and execution of video, photography, and multimedia projects, maintaining strict cinematic standards.' },
  { role: 'Social Media Management Team', desc: 'Monitors digital trends, develops calendar campaigns, fosters active online communities, and maximizes online visibility.' },
  { role: 'Talent Sourcing & Influencer Relations', desc: 'Identifies and manages collaborations with creators, artists, and influencers to build authentic, impactful marketing campaigns.' },
  { role: 'Video Editors & Post-Production Team', desc: 'Transforms raw footage into highly polished narratives using advanced color grading, motion design, and audio synching.' },
  { role: 'Content Writers & Creative Strategists', desc: 'Develops scripts, commercial taglines, web copy, and messaging strategies that captivate audiences and trigger actions.' },
];

const COMMITMENTS = ['Creativity First', 'Professionalism', 'Empowering Talent', 'Proven Results'];

export default function PillarsTab() {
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
            <Award size={18} color={GOLD} />
            <Text className="text-[10px] text-brand-gold font-bold tracking-widest uppercase">
              Our Strength
            </Text>
          </View>
          <Text className="text-xl font-black text-white uppercase tracking-tight mb-2">
            The Pillars of YB Productions
          </Text>
          <Text className="text-xs text-slate-300 leading-relaxed">
            At YASHVI BAGGA PRODUCTIONS, our strength lies in the collective expertise, creativity, and dedication of our professional team.
          </Text>
        </LinearGradient>

        {/* Pillars List */}
        <View className="gap-3">
          {PILLARS.map((pillar, idx) => (
            <View
              key={idx}
              className="rounded-xl p-4 border border-white/5 gap-1.5"
              style={{ backgroundColor: 'rgba(10,10,10,0.4)' }}>
              <View className="flex-row items-center gap-2">
                <View className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: GOLD }} />
                <Text className="text-xs font-bold text-white uppercase flex-1">
                  {pillar.role}
                </Text>
              </View>
              <Text className="text-[11px] text-slate-400 leading-relaxed">
                {pillar.desc}
              </Text>
            </View>
          ))}
        </View>

        {/* Commitment Section */}
        <LinearGradient
          colors={['rgba(10,10,10,0.3)', '#050505']}
          className="rounded-2xl p-5 border border-white/5">
          <View className="flex-row items-center gap-2 mb-3">
            <Heart size={16} color={GOLD} />
            <Text className="text-sm font-bold text-yellow-200 tracking-wider uppercase">
              Our Commitment
            </Text>
          </View>
          <Text className="text-xs text-slate-300 leading-relaxed mb-4">
            Together, we work with a shared vision — to create meaningful content, build powerful brand identities, empower talent, and deliver innovative solutions that help our clients succeed.
          </Text>
          <View className="flex-row flex-wrap gap-3">
            {COMMITMENTS.map((item) => (
              <View
                key={item}
                className="flex-row items-center gap-2 rounded-xl p-3 border border-white/5"
                style={{ backgroundColor: 'rgba(15,15,23,0.4)', minWidth: '45%' }}>
                <Check size={14} color={GOLD} />
                <Text className="text-[11px] text-slate-300 font-medium">{item}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

      </View>
    </ScrollView>
  );
}
