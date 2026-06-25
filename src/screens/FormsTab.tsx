import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ClipboardList, Users, Briefcase, Tv, ChevronRight, Check, AlertCircle, Lock, ShieldAlert } from 'lucide-react-native';
import { db, auth } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

const GOLD = '#f59e0b';

type FormType = 'actor' | 'media' | 'manpower' | null;

interface FormsTabProps {
  isSkipped: boolean;
  onGoToAuth: () => void;
  onSubmissionSuccess: () => void;
}

export default function FormsTab({ isSkipped, onGoToAuth, onSubmissionSuccess }: FormsTabProps) {
  const [selectedForm, setSelectedForm] = useState<FormType>(null);

  if (isSkipped) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center px-8">
        <View className="items-center gap-4">
          <View
            className="w-16 h-16 rounded-full items-center justify-center border border-yellow-500/20"
            style={{ backgroundColor: 'rgba(245,158,11,0.1)' }}>
            <Lock size={28} color={GOLD} />
          </View>
          <Text className="text-xl font-black text-white text-center uppercase tracking-tight">
            Login Required
          </Text>
          <Text className="text-xs text-slate-400 text-center leading-relaxed">
            You need to be logged in to submit applications. Create a free account to access all features.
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

  if (!selectedForm) {
    return (
      <ScrollView
        className="flex-1 bg-slate-950"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}>
        <View className="px-4 pt-4 gap-5">
          <LinearGradient
            colors={['#050505', '#111111']}
            className="rounded-2xl p-5 border border-white/5">
            <View className="flex-row items-center gap-2 mb-2">
              <ClipboardList size={18} color={GOLD} />
              <Text className="text-[10px] text-brand-gold font-bold tracking-widest uppercase">
                Applications
              </Text>
            </View>
            <Text className="text-xl font-black text-white uppercase tracking-tight mb-2">
              Apply Now
            </Text>
            <Text className="text-xs text-slate-300 leading-relaxed">
              Select the type of application you'd like to submit to YASHVI BAGGA PRODUCTIONS.
            </Text>
          </LinearGradient>

          {[
            { type: 'actor' as FormType, icon: Users, title: 'Actor / Model Registration', desc: 'For aspiring actors, models, influencers and talent looking for casting opportunities.' },
            { type: 'media' as FormType, icon: Tv, title: 'Media Professional Registration', desc: 'For photographers, video editors, content writers, designers, and creative professionals.' },
            { type: 'manpower' as FormType, icon: Briefcase, title: 'Manpower Requirement', desc: 'For organizations looking to hire skilled professionals through our outsourcing service.' },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <TouchableOpacity
                key={card.type}
                onPress={() => setSelectedForm(card.type)}
                activeOpacity={0.85}
                className="rounded-2xl p-5 border border-white/5 flex-row items-center gap-4"
                style={{ backgroundColor: 'rgba(10,10,10,0.6)' }}>
                <View
                  className="w-12 h-12 rounded-xl items-center justify-center"
                  style={{ backgroundColor: 'rgba(245,158,11,0.1)', borderWidth: 1, borderColor: 'rgba(245,158,11,0.2)' }}>
                  <Icon size={22} color={GOLD} />
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-bold text-white mb-1">{card.title}</Text>
                  <Text className="text-[11px] text-slate-400 leading-relaxed">{card.desc}</Text>
                </View>
                <ChevronRight size={18} color="#6b7280" />
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    );
  }

  return (
    <ApplicationForm
      formType={selectedForm}
      onBack={() => setSelectedForm(null)}
      onSuccess={onSubmissionSuccess}
    />
  );
}

// ─── Generic Application Form ─────────────────────────────────────────────

interface FormProps {
  formType: FormType;
  onBack: () => void;
  onSuccess: () => void;
}

function ApplicationForm({ formType, onBack, onSuccess }: FormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [city, setCity] = useState('');
  const [experience, setExperience] = useState('');
  const [about, setAbout] = useState('');
  const [orgName, setOrgName] = useState('');
  const [positions, setPositions] = useState('');
  const [declared, setDeclared] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const formTitle = formType === 'actor'
    ? 'Actor / Model Registration'
    : formType === 'media'
    ? 'Media Professional Registration'
    : 'Manpower Requirement Form';

  const handleSubmit = async () => {
    if (!declared) {
      setError('Please confirm the declaration to submit.');
      return;
    }
    if (formType !== 'manpower' && (!fullName || !email || !mobile)) {
      setError('Please fill in all required fields.');
      return;
    }
    if (formType === 'manpower' && (!orgName || !positions)) {
      setError('Please fill in required organization details.');
      return;
    }

    setSubmitting(true);
    setError('');
    const user = auth.currentUser;
    const id = `${formType}_${Date.now()}`;
    const payload: any = {
      id,
      userId: user?.uid || 'guest',
      userEmail: user?.email || email,
      status: 'Under Review',
      createdAt: new Date().toISOString(),
      declarationConfirmed: declared,
    };

    if (formType !== 'manpower') {
      Object.assign(payload, { fullName, email, mobile, city, experience, about });
    } else {
      Object.assign(payload, { orgName, positions, email, mobile });
    }

    const collectionName =
      formType === 'actor' ? 'actor_registrations'
      : formType === 'media' ? 'media_professional_registrations'
      : 'manpower_requirements';

    try {
      await setDoc(doc(db, collectionName, id), payload);
      setSuccess(true);
      setTimeout(() => onSuccess(), 1500);
    } catch (err) {
      setError('Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center px-8">
        <View className="items-center gap-4">
          <View className="w-16 h-16 rounded-full items-center justify-center" style={{ backgroundColor: 'rgba(6,78,59,0.3)' }}>
            <Check size={28} color="#34d399" />
          </View>
          <Text className="text-xl font-black text-white text-center">Application Submitted!</Text>
          <Text className="text-xs text-slate-400 text-center leading-relaxed">
            Your application is under review. You'll be notified of updates in your Dashboard.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-slate-950"
      contentContainerStyle={{ paddingBottom: 100 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      <View className="px-4 pt-4 gap-5">
        {/* Header */}
        <View className="flex-row items-center gap-3">
          <TouchableOpacity onPress={onBack} className="p-2 rounded-xl border border-white/10">
            <ChevronRight size={18} color="#6b7280" style={{ transform: [{ rotate: '180deg' }] }} />
          </TouchableOpacity>
          <View className="flex-1">
            <Text className="text-lg font-black text-white uppercase tracking-tight">{formTitle}</Text>
            <Text className="text-[10px] text-brand-gold font-mono tracking-widest uppercase">YB PRODUCTIONS</Text>
          </View>
        </View>

        <View className="rounded-2xl p-5 border border-white/5 gap-3" style={{ backgroundColor: 'rgba(10,10,10,0.6)' }}>
          {formType !== 'manpower' ? (
            <>
              <FormInput placeholder="Full Name *" value={fullName} onChangeText={setFullName} />
              <View className="flex-row gap-2">
                <View className="flex-1">
                  <FormInput placeholder="Email *" value={email} onChangeText={setEmail} keyboardType="email-address" />
                </View>
                <View className="flex-1">
                  <FormInput placeholder="Mobile *" value={mobile} onChangeText={setMobile} keyboardType="phone-pad" />
                </View>
              </View>
              <FormInput placeholder="City" value={city} onChangeText={setCity} />
              <FormInput placeholder="Experience (e.g. Fresher, 1-3 years)" value={experience} onChangeText={setExperience} />
              <FormInput placeholder="Tell us about yourself / your work..." value={about} onChangeText={setAbout} multiline numberOfLines={4} />
            </>
          ) : (
            <>
              <FormInput placeholder="Organization Name *" value={orgName} onChangeText={setOrgName} />
              <FormInput placeholder="Position(s) Required *" value={positions} onChangeText={setPositions} />
              <FormInput placeholder="Contact Email *" value={email} onChangeText={setEmail} keyboardType="email-address" />
              <FormInput placeholder="Contact Mobile *" value={mobile} onChangeText={setMobile} keyboardType="phone-pad" />
              <FormInput placeholder="Additional Requirements..." value={about} onChangeText={setAbout} multiline numberOfLines={4} />
            </>
          )}

          {/* Declaration */}
          <View className="flex-row items-start gap-3 mt-2">
            <Switch
              value={declared}
              onValueChange={setDeclared}
              trackColor={{ false: '#374151', true: 'rgba(245,158,11,0.5)' }}
              thumbColor={declared ? GOLD : '#6b7280'}
            />
            <Text className="text-[11px] text-slate-400 flex-1 leading-relaxed">
              I confirm that all information provided is accurate and I agree to the terms of YASHVI BAGGA PRODUCTIONS.
            </Text>
          </View>

          {!!error && (
            <View className="flex-row items-center gap-2 rounded-xl p-3 border border-red-500/30"
              style={{ backgroundColor: 'rgba(127,29,29,0.2)' }}>
              <AlertCircle size={14} color="#f87171" />
              <Text className="text-red-300 text-xs flex-1">{error}</Text>
            </View>
          )}

          <TouchableOpacity
            onPress={handleSubmit}
            disabled={submitting}
            activeOpacity={0.85}
            className="rounded-xl py-4 items-center justify-center mt-2"
            style={{ backgroundColor: GOLD, opacity: submitting ? 0.7 : 1 }}>
            {submitting
              ? <ActivityIndicator size="small" color="#000" />
              : <Text className="text-black font-bold text-sm tracking-wider uppercase">Submit Application</Text>}
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

function FormInput({ placeholder, value, onChangeText, keyboardType, multiline, numberOfLines }: any) {
  return (
    <View
      className={`rounded-xl px-3 border border-white/5 ${multiline ? 'py-3' : 'py-3'}`}
      style={{ backgroundColor: '#111' }}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#4b5563"
        value={value}
        onChangeText={onChangeText}
        className="text-white text-xs"
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
        multiline={multiline}
        numberOfLines={numberOfLines}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={multiline ? { minHeight: 80 } : {}}
      />
    </View>
  );
}
