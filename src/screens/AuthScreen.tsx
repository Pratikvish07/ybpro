import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Mail,
  Lock,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  UserPlus,
  LogIn,
  ShieldAlert,
} from 'lucide-react-native';
import { auth } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';

const GOLD = '#f59e0b';

interface AuthScreenProps {
  onAuthSuccess: (user: any) => void;
  onSkip: () => void;
}

export default function AuthScreen({ onAuthSuccess, onSkip }: AuthScreenProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleAuth = async () => {
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isRegistering) {
        if (email.trim().toLowerCase() === 'admin@gmail.com') {
          setError('Admin account cannot be registered here. Please Sign In.');
          setLoading(false);
          return;
        }
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        setSuccess('Registration successful! Logging you in…');
        setTimeout(() => onAuthSuccess(cred.user), 1200);
      } else {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        setSuccess('Welcome back!');
        setTimeout(() => onAuthSuccess(cred.user), 800);
      }
    } catch (err: any) {
      const msg = err?.code === 'auth/user-not-found'
        ? 'No account found with this email.'
        : err?.code === 'auth/wrong-password'
        ? 'Incorrect password.'
        : err?.code === 'auth/email-already-in-use'
        ? 'Email already in use. Try signing in.'
        : err?.message || 'Authentication failed.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#050505', '#0a0a0a']} className="flex-1">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          className="flex-1 px-6">
          {/* Header branding */}
          <View className="items-center mt-16 mb-10">
            <View
              className="w-16 h-16 rounded-2xl overflow-hidden border border-yellow-500/30 mb-4"
              style={{ backgroundColor: '#111' }}>
              <Image
                source={{ uri: 'https://ybproductions.co.in/LogoYB.png' }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>
            <Text className="text-xl font-bold text-white tracking-widest uppercase">
              YASHVI BAGGA
            </Text>
            <Text className="text-[10px] text-brand-gold font-mono tracking-widest uppercase mt-1">
              PRODUCTIONS
            </Text>
            <Text className="text-xs text-slate-400 mt-3 text-center px-4">
              {isRegistering
                ? 'Create your professional account to access exclusive features.'
                : 'Sign in to manage your applications and profile.'}
            </Text>
          </View>

          {/* Toggle */}
          <View
            className="flex-row rounded-xl p-1 mb-6"
            style={{ backgroundColor: '#111' }}>
            <TouchableOpacity
              onPress={() => { setIsRegistering(false); setError(''); setSuccess(''); }}
              className={`flex-1 py-2.5 rounded-lg flex-row items-center justify-center gap-2 ${!isRegistering ? 'bg-brand-gold' : ''}`}>
              <LogIn size={14} color={!isRegistering ? '#000' : '#9ca3af'} />
              <Text className={`text-xs font-bold tracking-wider ${!isRegistering ? 'text-black' : 'text-slate-400'}`}>
                SIGN IN
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => { setIsRegistering(true); setError(''); setSuccess(''); }}
              className={`flex-1 py-2.5 rounded-lg flex-row items-center justify-center gap-2 ${isRegistering ? 'bg-brand-gold' : ''}`}>
              <UserPlus size={14} color={isRegistering ? '#000' : '#9ca3af'} />
              <Text className={`text-xs font-bold tracking-wider ${isRegistering ? 'text-black' : 'text-slate-400'}`}>
                REGISTER
              </Text>
            </TouchableOpacity>
          </View>

          {/* Form */}
          <View className="gap-3 mb-4">
            {isRegistering && (
              <View
                className="flex-row items-center rounded-xl px-3 py-3 gap-2 border border-white/5"
                style={{ backgroundColor: '#111' }}>
                <Sparkles size={16} color={GOLD} />
                <TextInput
                  placeholder="Full Name"
                  placeholderTextColor="#4b5563"
                  value={fullName}
                  onChangeText={setFullName}
                  className="flex-1 text-white text-xs"
                  autoCapitalize="words"
                />
              </View>
            )}

            <View
              className="flex-row items-center rounded-xl px-3 py-3 gap-2 border border-white/5"
              style={{ backgroundColor: '#111' }}>
              <Mail size={16} color={GOLD} />
              <TextInput
                placeholder="Email Address"
                placeholderTextColor="#4b5563"
                value={email}
                onChangeText={setEmail}
                className="flex-1 text-white text-xs"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View
              className="flex-row items-center rounded-xl px-3 py-3 gap-2 border border-white/5"
              style={{ backgroundColor: '#111' }}>
              <Lock size={16} color={GOLD} />
              <TextInput
                placeholder="Password"
                placeholderTextColor="#4b5563"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                className="flex-1 text-white text-xs"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Error / Success */}
          {!!error && (
            <View
              className="flex-row items-center gap-2 rounded-xl p-3 mb-4 border border-red-500/30"
              style={{ backgroundColor: 'rgba(127,29,29,0.2)' }}>
              <AlertCircle size={14} color="#f87171" />
              <Text className="text-red-300 text-xs flex-1">{error}</Text>
            </View>
          )}
          {!!success && (
            <View
              className="flex-row items-center gap-2 rounded-xl p-3 mb-4 border border-emerald-500/30"
              style={{ backgroundColor: 'rgba(6,78,59,0.2)' }}>
              <CheckCircle2 size={14} color="#34d399" />
              <Text className="text-emerald-300 text-xs flex-1">{success}</Text>
            </View>
          )}

          {/* Submit */}
          <TouchableOpacity
            onPress={handleAuth}
            disabled={loading}
            activeOpacity={0.85}
            className="rounded-xl py-4 items-center justify-center flex-row gap-2 mb-4"
            style={{ backgroundColor: GOLD, opacity: loading ? 0.7 : 1 }}>
            {loading ? (
              <ActivityIndicator size="small" color="#000" />
            ) : (
              <>
                {isRegistering ? <UserPlus size={16} color="#000" /> : <LogIn size={16} color="#000" />}
                <Text className="text-black font-bold text-sm tracking-wider uppercase">
                  {isRegistering ? 'Create Account' : 'Sign In'}
                </Text>
              </>
            )}
          </TouchableOpacity>

          {/* Guest bypass */}
          <TouchableOpacity
            onPress={onSkip}
            className="flex-row items-center justify-center gap-2 py-3 border border-yellow-500/20 rounded-xl mb-8"
            style={{ backgroundColor: 'rgba(245,158,11,0.05)' }}>
            <ShieldAlert size={14} color="#f59e0b" />
            <Text className="text-brand-gold text-xs font-bold tracking-wider uppercase">
              Continue as Guest (Read-Only)
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
