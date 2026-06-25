import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Mail,
  Check,
  PhoneCall,
  Globe,
  Video,
  Link2,
  ExternalLink,
} from 'lucide-react-native';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

const GOLD = '#f59e0b';

export default function HomeTab() {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleContactSubmit = async () => {
    if (!contactName || !contactEmail || !contactMessage) {
      setSubmitError('Please fill in required fields.');
      return;
    }
    setSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError('');

    const queryId = `query_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    try {
      await setDoc(doc(db, 'contact_queries', queryId), {
        id: queryId,
        name: contactName,
        email: contactEmail,
        phone: contactPhone,
        message: contactMessage,
        status: 'New',
        createdAt: new Date().toISOString(),
      });
      setSubmitSuccess(true);
      setContactName('');
      setContactEmail('');
      setContactPhone('');
      setContactMessage('');
    } catch (err) {
      setSubmitError('Failed to send inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "flex-1 text-white text-xs py-1";
  const inputContainer = "flex-row items-center rounded-xl px-3 py-3 border border-white/5 mb-3";

  return (
    <ScrollView
      className="flex-1 bg-slate-950"
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}>
      <View className="px-4 pt-4 gap-6">

        {/* Banner */}
        <LinearGradient
          colors={['#050505', '#111111']}
          className="rounded-2xl p-5 border border-white/5">
          <View className="flex-row items-center gap-3 mb-3">
            <View
              className="w-12 h-12 rounded-xl overflow-hidden border border-yellow-500/30"
              style={{ backgroundColor: '#111' }}>
              <Image
                source={{ uri: 'https://ybproductions.co.in/LogoYB.png' }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>
            <View>
              <Text className="text-xl font-black text-white tracking-tight uppercase">
                YASHVI BAGGA
              </Text>
              <Text className="text-[10px] text-brand-gold font-mono tracking-widest uppercase">
                PRODUCTIONS
              </Text>
            </View>
          </View>
          <View className="border-l-2 border-brand-gold pl-3">
            <Text className="text-xs text-slate-300 leading-relaxed">
              "Transforming creative ideas into measurable digital impact. We bring stories, brands, and visions to life."
            </Text>
          </View>
        </LinearGradient>

        {/* Social Cards */}
        <View className="flex-row gap-3">
          <TouchableOpacity
            className="flex-1 h-44 rounded-2xl overflow-hidden border border-white/5"
            onPress={() => Linking.openURL('https://www.instagram.com/yashvayayay')}
            activeOpacity={0.85}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80' }}
              className="w-full h-full absolute"
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(5,5,5,0.85)']}
              className="absolute inset-0"
            />
            <View className="absolute bottom-3 left-3">
              <View className="flex-row items-center gap-1 mb-0.5">
                <Link2 size={10} color="#ec4899" />
                <Text className="text-brand-gold text-[8px] font-bold uppercase tracking-widest">
                  INSTAGRAM
                </Text>
              </View>
              <Text className="text-white text-[10px] font-bold">@yashvayayay</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-1 h-44 rounded-2xl overflow-hidden border border-white/5"
            onPress={() => Linking.openURL('https://youtube.com/@yashvibagga')}
            activeOpacity={0.85}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80' }}
              className="w-full h-full absolute"
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(5,5,5,0.85)']}
              className="absolute inset-0"
            />
            <View className="absolute bottom-3 left-3">
              <View className="flex-row items-center gap-1 mb-0.5">
                <Video size={10} color="#ef4444" />
                <Text className="text-brand-gold text-[8px] font-bold uppercase tracking-widest">
                  YOUTUBE
                </Text>
              </View>
              <Text className="text-white text-[10px] font-bold">@yashvibagga</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Contact Form */}
        <View
          className="rounded-2xl p-5 border border-white/5"
          style={{ backgroundColor: 'rgba(10,10,10,0.65)' }}>
          <View className="flex-row items-center gap-2 mb-3">
            <Mail size={16} color={GOLD} />
            <Text className="text-sm font-bold text-yellow-200 tracking-wider uppercase">
              Get In Touch
            </Text>
          </View>
          <Text className="text-[11px] text-slate-400 leading-relaxed mb-4">
            Have questions, casting needs, or want to collaborate? Submit your inquiry directly to our central desk.
          </Text>

          <View className="gap-0">
            <View className="flex-row gap-2 mb-3">
              <View className="flex-1 flex-row items-center rounded-xl px-3 py-3 border border-white/5" style={{ backgroundColor: '#111' }}>
                <TextInput
                  placeholder="Your Name *"
                  placeholderTextColor="#4b5563"
                  value={contactName}
                  onChangeText={setContactName}
                  className="flex-1 text-white text-xs"
                  autoCapitalize="words"
                />
              </View>
              <View className="flex-1 flex-row items-center rounded-xl px-3 py-3 border border-white/5" style={{ backgroundColor: '#111' }}>
                <TextInput
                  placeholder="Email *"
                  placeholderTextColor="#4b5563"
                  value={contactEmail}
                  onChangeText={setContactEmail}
                  className="flex-1 text-white text-xs"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View className="flex-row items-center rounded-xl px-3 py-3 border border-white/5 mb-3" style={{ backgroundColor: '#111' }}>
              <TextInput
                placeholder="Phone Number (Optional)"
                placeholderTextColor="#4b5563"
                value={contactPhone}
                onChangeText={setContactPhone}
                className="flex-1 text-white text-xs"
                keyboardType="phone-pad"
              />
            </View>

            <View className="rounded-xl px-3 py-3 border border-white/5 mb-4" style={{ backgroundColor: '#111' }}>
              <TextInput
                placeholder="Write your message or requirement..."
                placeholderTextColor="#4b5563"
                value={contactMessage}
                onChangeText={setContactMessage}
                className="text-white text-xs leading-relaxed"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                style={{ minHeight: 80 }}
              />
            </View>

            <TouchableOpacity
              onPress={handleContactSubmit}
              disabled={submitting}
              activeOpacity={0.85}
              className="rounded-xl py-3 items-center justify-center flex-row gap-2"
              style={{ backgroundColor: GOLD, opacity: submitting ? 0.7 : 1 }}>
              {submitting
                ? <ActivityIndicator size="small" color="#000" />
                : <Check size={16} color="#000" />}
              <Text className="text-black font-bold text-xs tracking-wider uppercase">
                SEND INQUIRY
              </Text>
            </TouchableOpacity>
          </View>

          {submitSuccess && (
            <View className="flex-row items-center gap-2 rounded-xl p-3 mt-3 border border-emerald-500/30"
              style={{ backgroundColor: 'rgba(6,78,59,0.2)' }}>
              <Check size={14} color="#34d399" />
              <Text className="text-emerald-300 text-xs flex-1">
                Inquiry submitted! We'll contact you soon.
              </Text>
            </View>
          )}

          {!!submitError && (
            <View className="flex-row items-center gap-2 rounded-xl p-3 mt-3 border border-red-500/30"
              style={{ backgroundColor: 'rgba(127,29,29,0.2)' }}>
              <Text className="text-red-300 text-xs flex-1">{submitError}</Text>
            </View>
          )}

          {/* Contact info */}
          <View className="border-t border-white/5 mt-4 pt-4 gap-2.5">
            <TouchableOpacity
              onPress={() => Linking.openURL('mailto:hello@yashvibagga.com')}
              className="flex-row items-center gap-2.5 rounded-xl p-2.5 border border-white/5"
              style={{ backgroundColor: 'rgba(15,15,15,0.3)' }}>
              <Mail size={14} color={GOLD} />
              <Text className="text-slate-200 text-[11px]">hello@yashvibagga.com</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => Linking.openURL('tel:+918368595223')}
              className="flex-row items-center gap-2.5 rounded-xl p-2.5 border border-white/5"
              style={{ backgroundColor: 'rgba(15,15,15,0.3)' }}>
              <PhoneCall size={14} color={GOLD} />
              <Text className="text-slate-200 text-[11px]">+91 83685 95223</Text>
            </TouchableOpacity>
            <View
              className="flex-row items-center gap-2.5 rounded-xl p-2.5 border border-white/5"
              style={{ backgroundColor: 'rgba(15,15,15,0.3)' }}>
              <Globe size={14} color={GOLD} />
              <Text className="text-slate-200 text-[11px]">New Delhi, India</Text>
            </View>
          </View>
        </View>

      </View>
    </ScrollView>
  );
}
