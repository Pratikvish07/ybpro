import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  User, LogOut, FileText, CheckCircle, Clock, AlertCircle,
  ChevronDown, ChevronUp, Sparkles, Users, Briefcase, Lock,
} from 'lucide-react-native';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { collection, query, where, onSnapshot } from 'firebase/firestore';

const GOLD = '#f59e0b';

interface DashboardTabProps {
  isSkipped: boolean;
  onGoToAuth: () => void;
  onSignOut: () => void;
}

interface ApplicationItem {
  id: string;
  type: 'actor' | 'media' | 'manpower';
  title: string;
  subTitle: string;
  status: string;
  createdAt: string;
  details: any;
}

const STATUS_COLOR: Record<string, string> = {
  'Under Review': '#f59e0b',
  'Shortlisted': '#34d399',
  'Selected': '#34d399',
  'Not Selected': '#f87171',
  'Audition Requested': '#60a5fa',
  'Interview Scheduled': '#60a5fa',
  'Profiles Shared': '#a78bfa',
  'Requirement Closed': '#6b7280',
};

export default function DashboardTab({ isSkipped, onGoToAuth, onSignOut }: DashboardTabProps) {
  const [actorList, setActorList] = useState<ApplicationItem[]>([]);
  const [mediaList, setMediaList] = useState<ApplicationItem[]>([]);
  const [manpowerList, setManpowerList] = useState<ApplicationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const user = auth.currentUser;
  const allApps = [...actorList, ...mediaList, ...manpowerList].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  useEffect(() => {
    if (isSkipped || !user) return;
    setLoading(true);

    const uid = user.uid;

    const unsubActor = onSnapshot(
      query(collection(db, 'actor_registrations'), where('userId', '==', uid)),
      (snap) => {
        setActorList(snap.docs.map(d => ({
          id: d.id, type: 'actor', title: d.data().fullName || 'Unnamed',
          subTitle: `Casting Profile (${d.data().experience || ''})`,
          status: d.data().status || 'Under Review', createdAt: d.data().createdAt || '', details: d.data(),
        })));
        setLoading(false);
      },
      () => setLoading(false)
    );

    const unsubMedia = onSnapshot(
      query(collection(db, 'media_professional_registrations'), where('userId', '==', uid)),
      (snap) => {
        setMediaList(snap.docs.map(d => ({
          id: d.id, type: 'media', title: d.data().fullName || 'Unnamed',
          subTitle: `${d.data().primaryProfession || 'Media'} Registration`,
          status: d.data().status || 'Under Review', createdAt: d.data().createdAt || '', details: d.data(),
        })));
      }
    );

    const unsubManpower = onSnapshot(
      query(collection(db, 'manpower_requirements'), where('userId', '==', uid)),
      (snap) => {
        setManpowerList(snap.docs.map(d => ({
          id: d.id, type: 'manpower', title: d.data().orgName || 'Organization',
          subTitle: `Manpower (${d.data().positions || ''})`,
          status: d.data().status || 'Under Review', createdAt: d.data().createdAt || '', details: d.data(),
        })));
      }
    );

    return () => { unsubActor(); unsubMedia(); unsubManpower(); };
  }, [isSkipped, user?.uid]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      onSignOut();
    } catch (e) {
      console.error(e);
    }
  };

  if (isSkipped) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center px-8">
        <View className="items-center gap-4">
          <View className="w-16 h-16 rounded-full items-center justify-center border border-yellow-500/20"
            style={{ backgroundColor: 'rgba(245,158,11,0.1)' }}>
            <Lock size={28} color={GOLD} />
          </View>
          <Text className="text-xl font-black text-white text-center uppercase">Dashboard Locked</Text>
          <Text className="text-xs text-slate-400 text-center leading-relaxed">
            Sign in to access your applications, profile, and submission history.
          </Text>
          <TouchableOpacity
            onPress={onGoToAuth}
            className="rounded-xl py-3.5 px-8 mt-2"
            style={{ backgroundColor: GOLD }}
            activeOpacity={0.85}>
            <Text className="text-black font-bold text-sm tracking-wider uppercase">
              Sign In / Register
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-slate-950"
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}>
      <View className="px-4 pt-4 gap-5">

        {/* Profile Card */}
        <LinearGradient
          colors={['#050505', '#111111']}
          className="rounded-2xl p-5 border border-white/5">
          <View className="flex-row items-center gap-3 mb-3">
            <View
              className="w-12 h-12 rounded-full items-center justify-center border border-yellow-500/20"
              style={{ backgroundColor: 'rgba(245,158,11,0.1)' }}>
              <User size={22} color={GOLD} />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-white">
                {user?.displayName || user?.email?.split('@')[0] || 'User'}
              </Text>
              <Text className="text-[11px] text-slate-400">{user?.email}</Text>
            </View>
            <View className="flex-row items-center gap-1 px-2 py-1 rounded-full border border-yellow-500/20"
              style={{ backgroundColor: 'rgba(245,158,11,0.1)' }}>
              <Sparkles size={10} color={GOLD} />
              <Text className="text-[9px] text-brand-gold font-bold uppercase tracking-wider">PRO</Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={handleSignOut}
            className="flex-row items-center justify-center gap-2 py-2.5 rounded-xl border border-red-500/20"
            style={{ backgroundColor: 'rgba(127,29,29,0.15)' }}
            activeOpacity={0.8}>
            <LogOut size={14} color="#f87171" />
            <Text className="text-red-400 text-xs font-bold uppercase tracking-wider">Sign Out</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Stats */}
        <View className="flex-row gap-3">
          {[
            { label: 'Total', count: allApps.length, icon: FileText },
            { label: 'Pending', count: allApps.filter(a => a.status === 'Under Review').length, icon: Clock },
            { label: 'Selected', count: allApps.filter(a => ['Shortlisted', 'Selected', 'Profiles Shared'].includes(a.status)).length, icon: CheckCircle },
          ].map(({ label, count, icon: Icon }) => (
            <View
              key={label}
              className="flex-1 rounded-xl p-3 items-center border border-white/5"
              style={{ backgroundColor: 'rgba(10,10,10,0.6)' }}>
              <Icon size={18} color={GOLD} />
              <Text className="text-xl font-black text-white mt-1">{count}</Text>
              <Text className="text-[10px] text-slate-400 uppercase tracking-wider">{label}</Text>
            </View>
          ))}
        </View>

        {/* Applications */}
        <Text className="text-xs font-bold text-brand-gold tracking-widest uppercase">
          My Applications
        </Text>

        {loading && (
          <View className="items-center py-8">
            <ActivityIndicator size="large" color={GOLD} />
            <Text className="text-slate-400 text-xs mt-3">Loading applications…</Text>
          </View>
        )}

        {!loading && allApps.length === 0 && (
          <View
            className="rounded-2xl p-8 items-center border border-white/5"
            style={{ backgroundColor: 'rgba(10,10,10,0.4)' }}>
            <FileText size={32} color="#374151" />
            <Text className="text-slate-500 text-sm mt-3 text-center">No applications yet.</Text>
            <Text className="text-slate-600 text-xs mt-1 text-center">
              Head to the Apply tab to submit your first application.
            </Text>
          </View>
        )}

        {allApps.map((app) => {
          const isExpanded = expandedId === app.id;
          const statusColor = STATUS_COLOR[app.status] || '#6b7280';
          const TypeIcon = app.type === 'actor' ? Users : app.type === 'media' ? Sparkles : Briefcase;

          return (
            <TouchableOpacity
              key={app.id}
              onPress={() => setExpandedId(isExpanded ? null : app.id)}
              activeOpacity={0.85}
              className="rounded-2xl overflow-hidden border border-white/5"
              style={{ backgroundColor: 'rgba(10,10,10,0.6)' }}>
              <View className="flex-row items-center gap-3 p-4">
                <View
                  className="w-10 h-10 rounded-xl items-center justify-center"
                  style={{ backgroundColor: 'rgba(245,158,11,0.1)', borderWidth: 1, borderColor: 'rgba(245,158,11,0.15)' }}>
                  <TypeIcon size={18} color={GOLD} />
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-bold text-white" numberOfLines={1}>{app.title}</Text>
                  <Text className="text-[11px] text-slate-400 mt-0.5" numberOfLines={1}>{app.subTitle}</Text>
                </View>
                <View>
                  <View className="px-2 py-1 rounded-full mb-1" style={{ backgroundColor: `${statusColor}20` }}>
                    <Text className="text-[9px] font-bold uppercase tracking-wider" style={{ color: statusColor }}>
                      {app.status}
                    </Text>
                  </View>
                  {isExpanded ? <ChevronUp size={14} color="#6b7280" style={{ alignSelf: 'center' }} /> : <ChevronDown size={14} color="#6b7280" style={{ alignSelf: 'center' }} />}
                </View>
              </View>

              {isExpanded && (
                <View className="px-4 pb-4 border-t border-white/5 pt-3">
                  <Text className="text-[10px] text-slate-500 mb-2">
                    Submitted: {new Date(app.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </Text>
                  {Object.entries(app.details)
                    .filter(([k]) => !['id', 'userId', 'userEmail', 'declarationConfirmed', 'createdAt'].includes(k))
                    .slice(0, 8)
                    .map(([k, v]) => (
                      <View key={k} className="flex-row gap-2 mb-1.5">
                        <Text className="text-[10px] text-slate-500 capitalize w-28" numberOfLines={1}>
                          {k.replace(/([A-Z])/g, ' $1')}:
                        </Text>
                        <Text className="text-[10px] text-slate-300 flex-1" numberOfLines={2}>
                          {Array.isArray(v) ? (v as any[]).join(', ') : String(v)}
                        </Text>
                      </View>
                    ))}
                </View>
              )}
            </TouchableOpacity>
          );
        })}

      </View>
    </ScrollView>
  );
}
