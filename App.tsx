
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  Image,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from './src/firebase';
import SplashSlider from './src/screens/SplashSlider';
import AuthScreen from './src/screens/AuthScreen';
import HomeTab from './src/screens/HomeTab';
import PillarsTab from './src/screens/PillarsTab';
import SocialTab from './src/screens/SocialTab';
import ServicesTab from './src/screens/ServicesTab';
import FormsTab from './src/screens/FormsTab';
import DashboardTab from './src/screens/DashboardTab';
import {
  Home, Sparkles, Flame, Compass, ClipboardList, UserCheck, ShieldAlert, Megaphone,
} from 'lucide-react-native';

const GOLD = '#f59e0b';

type TabId = 'home' | 'pillar' | 'social' | 'services' | 'apply' | 'dashboard';

const TABS: { id: TabId; label: string; Icon: any }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'pillar', label: 'Pillar', Icon: Sparkles },
  { id: 'social', label: 'Social', Icon: Flame },
  { id: 'services', label: 'Services', Icon: Compass },
  { id: 'apply', label: 'Apply', Icon: ClipboardList },
  { id: 'dashboard', label: 'Dashboard', Icon: UserCheck },
];

function BottomNav({
  activeTab,
  onTabChange,
  isSkipped,
}: {
  activeTab: TabId;
  onTabChange: (t: TabId) => void;
  isSkipped: boolean;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        paddingBottom: insets.bottom + 4,
        backgroundColor: 'rgba(17,17,17,0.97)',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.05)',
      }}
      className="absolute bottom-0 left-0 right-0 flex-row justify-around pt-2 shadow-2xl">
      {TABS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        const isLocked = id === 'dashboard' && isSkipped;
        return (
          <TouchableOpacity
            key={id}
            onPress={() => onTabChange(id)}
            activeOpacity={0.75}
            className="items-center flex-1 py-1 relative">
            {isActive && (
              <View
                className="absolute top-0 w-8 h-1 rounded-full"
                style={{ backgroundColor: GOLD }} />
            )}
            <View
              className={`p-1.5 rounded-xl mt-1 relative`}
              style={{
                backgroundColor: isActive ? 'rgba(245,158,11,0.12)' : 'transparent',
              }}>
              <Icon size={20} color={isActive ? GOLD : '#9ca3af'} />
              {isLocked && (
                <View
                  className="absolute top-0 right-0 w-3 h-3 rounded-full items-center justify-center"
                  style={{ backgroundColor: GOLD }}>
                  <ShieldAlert size={7} color="#000" />
                </View>
              )}
            </View>
            <Text
              className="text-[10px] mt-0.5"
              style={{ color: isActive ? GOLD : '#9ca3af', fontWeight: isActive ? '700' : '500' }}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function MainApp() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [user, setUser] = useState<any>(null);
  const [isSkipped, setIsSkipped] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [splashComplete, setSplashComplete] = useState(false);
  const [broadcast, setBroadcast] = useState<{ text: string; active: boolean } | null>(null);
  const insets = useSafeAreaInsets();

  // Restore session
  useEffect(() => {
    (async () => {
      const sp = await AsyncStorage.getItem('yb_splash_complete');
      if (sp === 'true') setSplashComplete(true);
      const skipped = await AsyncStorage.getItem('yb_auth_skipped');
      if (skipped === 'true') setIsSkipped(true);
    })();
  }, []);

  // Firebase auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        setIsSkipped(false);
        await AsyncStorage.removeItem('yb_auth_skipped');
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });
    return unsub;
  }, []);

  // Broadcast listener
  useEffect(() => {
    try {
      const unsub = onSnapshot(doc(db, 'app_config', 'announcement'), (snap) => {
        if (snap.exists()) {
          setBroadcast({ text: snap.data().text || '', active: snap.data().active || false });
        }
      }, () => {});
      return unsub;
    } catch (_) {}
  }, []);

  const handleSplashComplete = async () => {
    setSplashComplete(true);
    await AsyncStorage.setItem('yb_splash_complete', 'true');
  };

  const handleAuthSuccess = async (authUser: any) => {
    setUser(authUser);
    setIsSkipped(false);
    await AsyncStorage.removeItem('yb_auth_skipped');
  };

  const handleSkip = async () => {
    setIsSkipped(true);
    await AsyncStorage.setItem('yb_auth_skipped', 'true');
  };

  const handleSignOut = async () => {
    setUser(null);
    setIsSkipped(false);
    setActiveTab('home');
    await AsyncStorage.removeItem('yb_auth_skipped');
    await AsyncStorage.removeItem('yb_active_user');
  };

  if (authLoading) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center gap-3">
        <View
          className="w-12 h-12 rounded-2xl items-center justify-center"
          style={{ backgroundColor: GOLD }}>
          <Text className="text-black font-black text-base">YB</Text>
        </View>
        <ActivityIndicator size="small" color={GOLD} />
      </View>
    );
  }

  if (!splashComplete) {
    return <SplashSlider onComplete={handleSplashComplete} />;
  }

  const isAuthenticated = user !== null;
  if (!isAuthenticated && !isSkipped) {
    return <AuthScreen onAuthSuccess={handleAuthSuccess} onSkip={handleSkip} />;
  }

  return (
    <View className="flex-1 bg-slate-950">
      <StatusBar barStyle="light-content" backgroundColor="#050505" />

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top,
          backgroundColor: 'rgba(5,5,5,0.92)',
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(255,255,255,0.05)',
        }}
        className="px-5 pb-3 flex-row justify-between items-center">
        <View className="flex-row items-center gap-2.5">
          <View
            className="w-8 h-8 rounded-lg overflow-hidden border border-yellow-500/25"
            style={{ backgroundColor: '#111' }}>
            <Image
              source={{ uri: 'https://ybproductions.co.in/LogoYB.png' }}
              className="w-full h-full"
              resizeMode="cover"
            />
          </View>
          <View>
            <Text className="text-[10px] font-black text-white tracking-widest uppercase">
              YASHVI BAGGA
            </Text>
            <Text className="text-[8px] text-brand-gold font-mono tracking-widest uppercase">
              PRODUCTIONS
            </Text>
          </View>
        </View>
        <View
          className="flex-row items-center gap-1 px-2.5 py-1 rounded-full border"
          style={{
            backgroundColor: isSkipped ? 'rgba(245,158,11,0.05)' : 'rgba(245,158,11,0.1)',
            borderColor: isSkipped ? 'rgba(245,158,11,0.2)' : 'rgba(245,158,11,0.25)',
          }}>
          {isSkipped
            ? <ShieldAlert size={10} color="#f59e0b" />
            : <Sparkles size={10} color={GOLD} />}
          <Text className="text-[9px] text-brand-gold font-bold uppercase tracking-wider">
            {isSkipped ? 'GUEST' : 'PROFESSIONAL'}
          </Text>
        </View>
      </View>

      {/* Broadcast Banner */}
      {broadcast?.active && broadcast.text ? (
        <View
          className="flex-row items-center justify-center gap-2 py-1.5 px-4"
          style={{ backgroundColor: GOLD }}>
          <Megaphone size={11} color="#000" />
          <Text className="text-black text-[9px] font-black tracking-wider uppercase flex-1" numberOfLines={1}>
            {broadcast.text}
          </Text>
        </View>
      ) : null}

      {/* Tab Content */}
      <View className="flex-1" style={{ paddingBottom: 70 }}>
        {activeTab === 'home' && <HomeTab />}
        {activeTab === 'pillar' && <PillarsTab />}
        {activeTab === 'social' && <SocialTab />}
        {activeTab === 'services' && (
          <ServicesTab
            onApplyClick={() => setActiveTab('apply')}
            isSkipped={isSkipped}
          />
        )}
        {activeTab === 'apply' && (
          <FormsTab
            isSkipped={isSkipped}
            onGoToAuth={() => setIsSkipped(false)}
            onSubmissionSuccess={() => setActiveTab('dashboard')}
          />
        )}
        {activeTab === 'dashboard' && (
          <DashboardTab
            isSkipped={isSkipped}
            onGoToAuth={() => setIsSkipped(false)}
            onSignOut={handleSignOut}
          />
        )}
      </View>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} isSkipped={isSkipped} />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}
