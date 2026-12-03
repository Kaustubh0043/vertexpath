import React, { useState, useEffect } from 'react';
import { LegalModal } from '../components/LegalModal';
import { useNavigate, useLocation } from 'react-router-dom';
import { NeonLogo } from '../components/NeonLogo';
import { Background3D } from '../components/Background3D';
import { DateOfBirthPicker } from '../components/DateOfBirthPicker';
import { useAuth } from '../context/AuthContext';
import { Compass, AlertCircle, RefreshCw, KeyRound, ArrowLeft, CheckCircle, Eye, EyeOff } from 'lucide-react';

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialMode = searchParams.get('mode') === 'signup' ? false : true;

  const [isLogin, setIsLogin] = useState(initialMode);
  const [isVerify, setIsVerify] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [parentalConsent, setParentalConsent] = useState(false);
  const [code, setCode] = useState('');

  // Government Guidelines & Child Protection Age Calculator
  const calculateAge = (dobString: string): number | null => {
    if (!dobString) return null;
    const dob = new Date(dobString);
    if (isNaN(dob.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age;
  };

  const userAge = calculateAge(dateOfBirth);
  
  // Terms & Privacy Modal states
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState<'terms' | 'privacy'>('terms');

  const openModal = (tab: 'terms' | 'privacy') => {
    setActiveModalTab(tab);
    setShowTermsModal(true);
  };
  
  // Feedback states
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { login, signup, verifyCode, resendCode, loginWithGoogle, loginWithGithub } = useAuth();

  useEffect(() => {
    // 1. GitHub Callback (?code=...)
    const urlParams = new URLSearchParams(window.location.search);
    const githubCode = urlParams.get('code');
    if (githubCode) {
      setLoading(true);
      window.history.replaceState({}, document.title, window.location.pathname);
      loginWithGithub(githubCode)
        .then(() => {
          navigate('/dashboard');
        })
        .catch((err: any) => {
          console.error('GitHub auth error:', err);
          setError(err.response?.data?.message || err.message || 'GitHub sign-in failed. Please try again.');
          setLoading(false);
        });
      return;
    }

    // 2. Google Callback (#id_token=... or #access_token=... or ?credential=...)
    const hash = window.location.hash.substring(1);
    const hashParams = new URLSearchParams(hash);
    const googleToken = hashParams.get('id_token') || urlParams.get('credential') || hashParams.get('access_token');
    if (googleToken) {
      setLoading(true);
      window.history.replaceState({}, document.title, window.location.pathname);
      loginWithGoogle(googleToken)
        .then(() => {
          navigate('/dashboard');
        })
        .catch((err: any) => {
          console.error('Google auth error:', err);
          setError(err.response?.data?.message || err.message || 'Google sign-in failed. Please try again.');
          setLoading(false);
        });
      return;
    }
  }, []);

  const handleGithubSignIn = () => {
    setError(null);
    const clientId = 'Ov23liFtildAp0Qiyj6l';
    const redirectUri = encodeURIComponent(window.location.origin + '/auth');
    window.location.href = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=user:email`;
  };

  const handleGoogleSignIn = () => {
    setError(null);
    const clientId = '383035276055-1v8e39r9oocpm47rrnqr64ssp0uv05u7.apps.googleusercontent.com';
    const redirectUri = encodeURIComponent(window.location.origin + '/auth');
    const nonce = Math.random().toString(36).substring(2);
    // Direct, bulletproof Google OAuth page redirect
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=token%20id_token&scope=openid%20email%20profile&nonce=${nonce}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!isLogin) {
      if (password !== confirmPassword) {
        setError('Passwords do not match. Please verify your entries.');
        return;
      }
      if (!agreeTerms) {
        setError('You must agree to the Terms & Conditions and Privacy Policy.');
        return;
      }
      if (!dateOfBirth) {
        setError('Date of birth is required for government regulatory age verification.');
        return;
      }
      if (userAge !== null && userAge < 13) {
        setError('Under COPPA, GDPR, and DPDP digital safety regulations, users under 13 cannot register for an account.');
        return;
      }
      if (userAge !== null && userAge < 18 && !parentalConsent) {
        setError('In compliance with child data protection laws, minors under 18 must confirm parental/guardian consent.');
        return;
      }
    }

    setLoading(true);

    try {
      if (isLogin) {
        await login(email.trim().toLowerCase(), password);
        navigate('/dashboard');
      } else {
        const res = await signup(email.trim().toLowerCase(), password, fullName.trim(), dateOfBirth, parentalConsent);
        if (res?.requiresVerification) {
          setIsVerify(true);
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err: any) {
      const errMsg = err.response?.data?.message || err.message;
      if (errMsg === 'ACCOUNT_NOT_VERIFIED') {
        setError('Your account is not verified yet. Please enter the verification code sent to your email.');
        setIsVerify(true);
      } else {
        setError(
          err.response?.data?.message || 
          (err.response?.data && typeof err.response.data === 'object' ? Object.values(err.response.data)[0] : null) ||
          'Authentication failed. Please verify your inputs.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      await verifyCode(email.trim().toLowerCase(), code.trim());
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Verification failed. Please check your code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    setError(null);
    setSuccessMsg(null);
    try {
      await resendCode(email.trim().toLowerCase());
      setSuccessMsg('A new 6-digit verification code has been sent to your email.');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to resend code. Please try again.');
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!email) {
      setError('Please enter your email address to reset password.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccessMsg(`A password reset link has been simulated & sent to ${email}`);
    }, 1500);
  };

  return (
    <div className="auth-shell relative isolate min-h-screen bg-transparent text-[var(--text-primary)]">
      <Background3D variant="app" />

      <aside className="auth-story" aria-label="About VertexPath">
        <button onClick={() => navigate('/')} className="auth-brand" aria-label="VertexPath home">
          <NeonLogo className="w-9 h-9" />
          <span>VertexPath</span>
        </button>
        <div className="auth-story-copy">
          <span className="auth-eyebrow flex items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EAB308] opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FACC15] shadow-[0_0_8px_#FACC15]" />
            </span>
            Your next chapter starts here
          </span>
          <h1>Build a career<br />that moves you<br /><em>forward.</em></h1>
          <p>Turn your skills into a clear path forward. Learn, build, and prepare for the work you want to do.</p>
        </div>
        <div className="auth-route" aria-hidden="true">
          <div className="auth-route-line" />
          <span className="auth-route-point point-one"><CheckCircle /></span>
          <span className="auth-route-point point-two"><Compass /></span>
          <span className="auth-route-point point-three"><KeyRound /></span>
          <div className="auth-route-caption"><strong>Your career, in motion</strong><span>One focused step at a time</span></div>
        </div>
        <p className="auth-story-foot">A career operating system for developers</p>
      </aside>

      <main className="auth-main">
        <div className="auth-content">
          <div className="auth-mobile-brand">
            <NeonLogo className="w-9 h-9" />
            <span>VertexPath</span>
          </div>

        {/* Back to Home Button */}
        <div className="auth-back-row">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Auth Panels */}
        {isVerify ? (
          /* Verification Screen */
          <div className="auth-panel bg-[var(--card)] border border-[var(--border)] p-8 rounded-lg space-y-6">
            <div className="flex items-center gap-3 text-[var(--brand-primary)]">
              <div className="p-1.5 rounded bg-[var(--brand-primary)]/10 border border-[var(--brand-primary)]/20">
                <KeyRound className="w-4 h-4" />
              </div>
              <h2 className="text-base font-bold text-[var(--text-primary)]">Verify Your Account</h2>
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 bg-[#FF6577]/10 border border-[#FF6577]/20 text-[#FF6577] text-xs rounded">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="flex items-start gap-2 p-3 bg-[#55D39A]/10 border border-[#55D39A]/20 text-[#55D39A] text-xs rounded">
                <CheckCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            <p className="text-[var(--text-secondary)] text-xs leading-relaxed">
              We've sent a 6-digit verification code to <strong className="text-[var(--text-primary)]">{email}</strong>. Please enter it below.
            </p>

            <form onSubmit={handleVerify} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Verification Code</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="123456"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  className="w-full text-center tracking-[0.5em] font-extrabold text-lg py-2.5 bg-[var(--bg-primary)] border border-[var(--border)] rounded text-[var(--text-primary)]"
                />
              </div>

              <button
                type="submit"
                disabled={loading || code.length !== 6}
                className="w-full flex items-center justify-center gap-2 py-2 bg-[var(--brand-primary)] hover:bg-[var(--brand-hover)] text-white rounded text-xs font-bold transition-all cursor-pointer"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <span>Activate Account</span>
                )}
              </button>

              <div className="flex justify-between items-center text-xs mt-6 pt-3 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => { setIsVerify(false); setError(null); setSuccessMsg(null); }}
                  className="flex items-center gap-1 text-slate-500 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Sign In</span>
                </button>
                <button
                  type="button"
                  onClick={handleResendCode}
                  className="text-[var(--brand-primary)] hover:text-[var(--brand-hover)] font-bold transition-colors cursor-pointer"
                >
                  Resend Code
                </button>
              </div>
            </form>
          </div>
        ) : isForgotPassword ? (
          /* Forgot Password Screen */
          <div className="auth-panel bg-[var(--card)] border border-[var(--border)] p-8 rounded-lg space-y-6">
            <div className="flex items-center gap-3 text-[var(--brand-primary)]">
              <div className="p-1.5 rounded bg-[var(--brand-primary)]/10 border border-[var(--brand-primary)]/20">
                <Compass className="w-4 h-4" />
              </div>
              <h2 className="text-base font-bold text-[var(--text-primary)]">Reset Password</h2>
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 bg-[#FF6577]/10 border border-[#FF6577]/20 text-[#FF6577] text-xs rounded">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="flex items-start gap-2 p-3 bg-[#55D39A]/10 border border-[#55D39A]/20 text-[#55D39A] text-xs rounded">
                <CheckCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            <p className="text-[var(--text-secondary)] text-xs leading-relaxed">
              Enter your email address below and we'll send you instructions to reset your password.
            </p>

            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2 bg-[var(--brand-primary)] hover:bg-[var(--brand-hover)] text-white rounded text-xs font-bold transition-all cursor-pointer"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <span>Send Reset Instructions</span>
                )}
              </button>

              <div className="flex items-center justify-center text-xs mt-6 pt-3 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => { setIsForgotPassword(false); setError(null); setSuccessMsg(null); }}
                  className="flex items-center gap-1.5 text-slate-500 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Sign In</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Login/Signup Screen */
          <div className="auth-panel bg-[var(--card)] border border-[var(--border)] p-5 sm:p-8 rounded-xl space-y-6">
            <div className="auth-form-heading">
              <span className="text-xs font-semibold text-[var(--brand-primary)] uppercase tracking-wider">{isLogin ? 'Welcome back' : 'Your next step'}</span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mt-2 mb-1">{isLogin ? 'Sign in to VertexPath' : 'Create your account'}</h2>
              <p className="text-sm text-[var(--text-secondary)]">{isLogin ? 'Pick up where your career journey left off.' : 'Create an account and start building your path.'}</p>
            </div>
            {/* Header Tabs */}
            <div className="flex border-b border-[var(--border)] mb-6">
              <button
                onClick={() => { setIsLogin(true); setError(null); setSuccessMsg(null); }}
                className={`flex-1 pb-3 text-xs font-semibold border-b-2 cursor-pointer transition-all ${
                  isLogin ? 'border-[var(--brand-primary)] text-[var(--text-primary)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--brand-primary)]'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setIsLogin(false); setError(null); setSuccessMsg(null); }}
                className={`flex-1 pb-3 text-xs font-semibold border-b-2 cursor-pointer transition-all ${
                  !isLogin ? 'border-[var(--brand-primary)] text-[var(--text-primary)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--brand-primary)]'
                }`}
              >
                Create Account
              </button>
            </div>

            <div className="auth-provider-buttons" aria-label="Social sign-in providers">
              <button type="button" onClick={handleGoogleSignIn} className="cursor-pointer hover:bg-white/5 transition-all flex items-center justify-center gap-2" aria-label="Sign in with Google">
                <svg viewBox="0 0 48 48" className="w-4.5 h-4.5 shrink-0" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.4-4.55H24v9.02h12.87a11 11 0 0 1-4.77 7.22l7.73 6C44.34 38.12 47 31.95 47 24.55Z"/><path fill="#FBBC05" d="M10.54 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.2A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.98-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.76l-7.73-6c-2.14 1.44-4.88 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.2C6.51 42.62 14.62 48 24 48Z"/></svg>
                <span>Google</span>
              </button>
              <button type="button" onClick={handleGithubSignIn} className="cursor-pointer hover:bg-white/5 transition-all" aria-label="Sign in with GitHub">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.73 2.2 3.28 1.57.1-.73.39-1.22.7-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.63 10.63 0 0 1 5.57 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
                <span>GitHub</span>
              </button>
            </div>
            <div className="auth-email-divider"><span>or continue with email</span></div>

            {error && (
              <div className="flex items-start gap-2 p-3 bg-[#FF6577]/10 border border-[#FF6577]/20 text-[#FF6577] text-xs rounded">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="flex items-start gap-2 p-3 bg-[#55D39A]/10 border border-[#55D39A]/20 text-[#55D39A] text-xs rounded">
                <CheckCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {!isLogin && (
                /* FULL NAME (Signup only) */
                <div className="space-y-2">
                  <label className="text-xs font-medium text-[var(--text-secondary)]">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full text-xs"
                  />
                </div>
              )}

              {/* EMAIL */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-[var(--text-secondary)]">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs"
                />
              </div>

              {/* PASSWORD */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-medium text-[var(--text-secondary)]">Password</label>
                  {isLogin && (
                    <button
                      type="button"
                      onClick={() => { setIsForgotPassword(true); setError(null); setSuccessMsg(null); }}
                      className="text-[11px] text-[var(--brand-primary)] hover:text-[var(--brand-hover)] font-medium transition-colors cursor-pointer"
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="auth-password-field relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pr-12 text-xs"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-[var(--text-muted)] transition-colors hover:bg-blue-50 hover:text-[var(--brand-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--brand-primary)]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                /* CONFIRM PASSWORD (Signup only) */
                <div className="space-y-2">
                  <label className="text-xs font-medium text-[var(--text-secondary)]">Confirm Password</label>
                  <div className="auth-password-field relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pr-12 text-xs"
                    />
                    <button
                      type="button"
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                      aria-pressed={showConfirmPassword}
                      onClick={() => setShowConfirmPassword((visible) => !visible)}
                      className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-[var(--text-muted)] transition-colors hover:bg-blue-50 hover:text-[var(--brand-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--brand-primary)]"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {confirmPassword && password !== confirmPassword && (
                    <div className="flex items-center gap-1.5 text-xs text-[#FF6577] mt-1 font-bold">
                      <AlertCircle className="w-4 h-4" />
                      <span>Passwords do not match</span>
                    </div>
                  )}
                </div>
              )}

              {!isLogin && (
                /* DATE OF BIRTH & AGE GUIDELINE COMPLIANCE (COPPA / GDPR / DPDP) */
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-[var(--text-secondary)]">Date of Birth</label>
                    {userAge !== null && (
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        userAge < 13
                          ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                          : userAge < 18
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                          : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      }`}>
                        {userAge < 13 ? `Age ${userAge} • Under 13` : userAge < 18 ? `Age ${userAge} • Minor Developer` : `Age ${userAge} • Verified 18+`}
                      </span>
                    )}
                  </div>
                  <DateOfBirthPicker id="date-of-birth" value={dateOfBirth} onChange={setDateOfBirth} />

                  {/* Under 13 COPPA Restriction */}
                  {userAge !== null && userAge < 13 && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/25 rounded-lg text-xs text-rose-300 space-y-1">
                      <p className="font-semibold text-rose-400">Government Age Restriction (COPPA / GDPR / DPDP)</p>
                      <p className="text-[11px] leading-relaxed text-rose-200/80">
                        In accordance with digital child data privacy regulations, users under 13 cannot register for an independent career account.
                      </p>
                    </div>
                  )}

                  {/* Minor 13-17 DPDP Consent Notice */}
                  {userAge !== null && userAge >= 13 && userAge < 18 && (
                    <div className="p-3 bg-amber-500/10 border border-amber-500/25 rounded-lg text-xs text-amber-200 space-y-2">
                      <p className="font-semibold text-amber-300">Parental / Guardian Consent Required</p>
                      <p className="text-[11px] leading-relaxed text-amber-200/80">
                        Under Digital Personal Data Protection (DPDP) and child privacy guidelines, minors under 18 may use VertexPath for educational career training with parental or guardian consent.
                      </p>
                      <label className="flex items-start gap-2 pt-1 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          required
                          checked={parentalConsent}
                          onChange={(e) => setParentalConsent(e.target.checked)}
                          className="w-3.5 h-3.5 rounded border-[var(--border)] bg-[var(--bg-primary)] text-[var(--brand-primary)] focus:ring-[var(--brand-primary)] mt-0.5"
                        />
                        <span className="text-[11px] font-medium text-amber-100">
                          My parent or legal guardian has reviewed and approved my registration.
                        </span>
                      </label>
                    </div>
                  )}
                </div>
              )}

              {!isLogin && (
                /* TERMS AND CONDITIONS CHECKBOX (Signup only) */
                <div className="flex items-start gap-3 mt-4 pt-1 text-left">
                  <input
                    id="agreeTerms"
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 rounded border-[var(--border)] bg-[var(--bg-primary)] text-[var(--brand-primary)] focus:ring-[var(--brand-primary)] focus:ring-offset-[#111318] cursor-pointer mt-0.5"
                  />
                  <label htmlFor="agreeTerms" className="text-xs text-[var(--text-secondary)] leading-normal select-none">
                    I agree to the{' '}
                    <span 
                      onClick={() => openModal('terms')} 
                      className="text-[var(--brand-primary)] font-bold hover:text-[var(--brand-hover)] transition-colors cursor-pointer"
                    >
                      Terms of Service
                    </span>
                    {' '}and{' '}
                    <span 
                      onClick={() => openModal('privacy')} 
                      className="text-[var(--brand-primary)] font-bold hover:text-[var(--brand-hover)] transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </span>.
                  </label>
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading || (!isLogin && (password !== confirmPassword || (userAge !== null && userAge < 13) || (userAge !== null && userAge < 18 && !parentalConsent)))}
                className="w-full flex items-center justify-center gap-2 py-2 bg-[var(--brand-primary)] hover:bg-[var(--brand-hover)] text-white rounded text-xs font-bold transition-all cursor-pointer mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                )}
              </button>
            </form>
          </div>
        )}
        </div>
      </main>

      <LegalModal open={showTermsModal} activeTab={activeModalTab} onTabChange={setActiveModalTab} onClose={() => setShowTermsModal(false)} />

    </div>
  );
};
export default Auth;
