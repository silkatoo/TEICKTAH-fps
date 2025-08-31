import { useState } from 'react';
import { X, Mail, Phone, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { authService, SignInCredentials } from '../services/authService';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: () => void;
}

type AuthStep = 'choose' | 'phone' | 'phone-verify' | 'email';

export function AuthModal({ isOpen, onClose, onAuthSuccess }: AuthModalProps) {
  const [currentStep, setCurrentStep] = useState<AuthStep>('choose');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  if (!isOpen) return null;

  const resetForm = () => {
    setCurrentStep('choose');
    setError(null);
    setPhoneNumber('');
    setVerificationCode('');
    setEmail('');
    setPassword('');
    setName('');
    setAgreeToTerms(false);
    setIsSignUp(false);
    setIsLoading(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await authService.signInWithGoogle();
      if (result.success) {
        onAuthSuccess();
        handleClose();
      } else {
        setError(result.error || 'Failed to sign in with Google');
      }
    } catch (error) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFacebookSignIn = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await authService.signInWithFacebook();
      if (result.success) {
        onAuthSuccess();
        handleClose();
      } else {
        setError(result.error || 'Failed to sign in with Facebook');
      }
    } catch (error) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneSignIn = async () => {
    if (!phoneNumber.trim()) {
      setError('Please enter your phone number');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const result = await authService.signInWithPhone(phoneNumber);
      if (result.success && result.needsVerification) {
        setCurrentStep('phone-verify');
      } else {
        setError(result.error || 'Failed to send verification code');
      }
    } catch (error) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneVerification = async () => {
    if (!verificationCode.trim()) {
      setError('Please enter the verification code');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const result = await authService.verifyPhoneCode(verificationCode);
      if (result.success) {
        onAuthSuccess();
        handleClose();
      } else {
        setError(result.error || 'Invalid verification code');
      }
    } catch (error) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digit characters
    const cleaned = value.replace(/\D/g, '');
    
    // Format as Malaysian phone number
    if (cleaned.length <= 3) return cleaned;
    if (cleaned.length <= 7) return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 7)}-${cleaned.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneNumber(formatted);
  };

  const renderChooseAuthMethod = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to TICKTAH</h2>
        <p className="text-gray-600">Sign in to book tickets and plan amazing trips</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
          <div className="font-medium mb-1">Authentication Setup Required</div>
          <div>{error}</div>
          {(error.includes('Google') || error.includes('Facebook')) && (
            <div className="mt-2 text-xs text-red-600">
              For now, please use phone number authentication or try the demo phone verification with code 123456.
            </div>
          )}
        </div>
      )}

      <div className="space-y-3">
        {/* Google Sign In */}
        <Button
          onClick={handleGoogleSignIn}
          disabled={isLoading}
          className="w-full h-12 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </Button>

        {/* Facebook Sign In */}
        <Button
          onClick={handleFacebookSignIn}
          disabled={isLoading}
          className="w-full h-12 bg-[#1877F2] text-white hover:bg-[#166FE5] disabled:opacity-50"
        >
          <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          Continue with Facebook
        </Button>

        {/* Phone Sign In */}
        <Button
          onClick={() => setCurrentStep('phone')}
          disabled={isLoading}
          className="w-full h-12 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          <Phone className="w-5 h-5 mr-3" />
          Continue with Phone
        </Button>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">or</span>
        </div>
      </div>

      {/* Email Sign In */}
      <Button
        onClick={() => setCurrentStep('email')}
        disabled={isLoading}
        variant="outline"
        className="w-full h-12"
      >
        <Mail className="w-5 h-5 mr-3" />
        Continue with Email
      </Button>

      <p className="text-xs text-gray-500 text-center">
        By continuing, you agree to TICKTAH's{' '}
        <a href="#" className="text-[#ffc107] hover:underline">Terms of Service</a> and{' '}
        <a href="#" className="text-[#ffc107] hover:underline">Privacy Policy</a>
      </p>
    </div>
  );

  const renderPhoneAuth = () => (
    <div className="space-y-6">
      <div className="flex items-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentStep('choose')}
          className="mr-3 p-1"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Sign in with Phone</h2>
          <p className="text-gray-600 text-sm">We'll send you a verification code</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <div className="flex">
            <div className="flex items-center px-3 bg-gray-50 border border-r-0 border-gray-300 rounded-l-md">
              <span className="text-gray-600 text-sm">+60</span>
            </div>
            <Input
              id="phone"
              type="tel"
              value={phoneNumber}
              onChange={handlePhoneChange}
              placeholder="12-345-6789"
              className="rounded-l-none"
              maxLength={12}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">Malaysian phone number</p>
        </div>

        <Button
          onClick={handlePhoneSignIn}
          disabled={isLoading || !phoneNumber.trim()}
          className="w-full"
        >
          {isLoading ? 'Sending Code...' : 'Send Verification Code'}
        </Button>
      </div>
    </div>
  );

  const renderPhoneVerification = () => (
    <div className="space-y-6">
      <div className="flex items-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentStep('phone')}
          className="mr-3 p-1"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Enter Verification Code</h2>
          <p className="text-gray-600 text-sm">Sent to +60 {phoneNumber}</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-blue-700 text-sm">
        <strong>Demo:</strong> Use code <strong>123456</strong> to verify
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="verification-code">Verification Code</Label>
          <Input
            id="verification-code"
            type="text"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value)}
            placeholder="Enter 6-digit code"
            maxLength={6}
            className="text-center text-lg tracking-widest"
          />
        </div>

        <Button
          onClick={handlePhoneVerification}
          disabled={isLoading || verificationCode.length !== 6}
          className="w-full"
        >
          {isLoading ? 'Verifying...' : 'Verify & Sign In'}
        </Button>

        <div className="text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={handlePhoneSignIn}
            disabled={isLoading}
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            Didn't receive code? Resend
          </Button>
        </div>
      </div>
    </div>
  );

  const renderEmailAuth = () => (
    <div className="space-y-6">
      <div className="flex items-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentStep('choose')}
          className="mr-3 p-1"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            {isSignUp ? 'Create Account' : 'Sign In'}
          </h2>
          <p className="text-gray-600 text-sm">
            {isSignUp ? 'Join TICKTAH today' : 'Welcome back to TICKTAH'}
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {isSignUp && (
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
            />
          </div>
        )}

        <div>
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 text-gray-400" />
              ) : (
                <Eye className="h-4 w-4 text-gray-400" />
              )}
            </Button>
          </div>
        </div>

        {isSignUp && (
          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              checked={agreeToTerms}
              onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
            />
            <Label htmlFor="terms" className="text-sm text-gray-600">
              I agree to the{' '}
              <a href="#" className="text-[#ffc107] hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-[#ffc107] hover:underline">
                Privacy Policy
              </a>
            </Label>
          </div>
        )}

        <Button
          onClick={() => {
            // In a real implementation, handle email/password auth
            setError('Email authentication coming soon! Please use Google, Facebook, or Phone.');
          }}
          disabled={isLoading || !email || !password || (isSignUp && (!name || !agreeToTerms))}
          className="w-full"
        >
          {isLoading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
        </Button>

        <div className="text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
          </Button>
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'choose':
        return renderChooseAuthMethod();
      case 'phone':
        return renderPhoneAuth();
      case 'phone-verify':
        return renderPhoneVerification();
      case 'email':
        return renderEmailAuth();
      default:
        return renderChooseAuthMethod();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-hidden">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#ffc107] to-[#ff9800] rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-sm">T</span>
            </div>
            <span className="font-bold text-lg">TICKTAH</span>
          </div>
          <Button
            onClick={handleClose}
            variant="ghost"
            size="sm"
            className="p-1"
            disabled={isLoading}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {renderCurrentStep()}
        </div>
      </div>
    </div>
  );
}