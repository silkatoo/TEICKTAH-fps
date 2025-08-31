// Authentication service for handling user sign-in and management
export interface User {
  id: string;
  email?: string;
  phone?: string;
  name: string;
  avatar?: string;
  provider: 'google' | 'facebook' | 'phone';
  verified: boolean;
  preferences: {
    notifications: boolean;
    marketing: boolean;
    language: string;
    currency: string;
  };
  createdAt: string;
  lastLoginAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface SignInCredentials {
  email?: string;
  phone?: string;
  password?: string;
  provider: 'google' | 'facebook' | 'phone';
  verificationCode?: string;
}

export interface SignUpData {
  name: string;
  email?: string;
  phone?: string;
  provider: 'google' | 'facebook' | 'phone';
  marketingConsent?: boolean;
}

class AuthService {
  private readonly AUTH_STATE_KEY = 'ticktah_auth_state';
  private readonly USERS_KEY = 'ticktah_users';
  private authListeners: ((authState: AuthState) => void)[] = [];

  constructor() {
    // Initialize auth state
    this.initializeAuth();
  }

  // Authentication state management
  private initializeAuth(): void {
    const savedState = localStorage.getItem(this.AUTH_STATE_KEY);
    if (savedState) {
      try {
        const authState = JSON.parse(savedState);
        if (authState.user) {
          // Update last login time
          authState.user.lastLoginAt = new Date().toISOString();
          this.saveAuthState(authState);
        }
      } catch (error) {
        console.error('Error loading auth state:', error);
        this.clearAuthState();
      }
    }
  }

  getCurrentUser(): User | null {
    const authState = this.getAuthState();
    return authState.user;
  }

  getAuthState(): AuthState {
    const savedState = localStorage.getItem(this.AUTH_STATE_KEY);
    if (savedState) {
      try {
        return JSON.parse(savedState);
      } catch (error) {
        console.error('Error parsing auth state:', error);
      }
    }
    
    return {
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    };
  }

  private saveAuthState(authState: AuthState): void {
    localStorage.setItem(this.AUTH_STATE_KEY, JSON.stringify(authState));
    this.notifyListeners(authState);
  }

  private clearAuthState(): void {
    localStorage.removeItem(this.AUTH_STATE_KEY);
    const authState: AuthState = {
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    };
    this.notifyListeners(authState);
  }

  // Authentication listeners
  onAuthStateChange(callback: (authState: AuthState) => void): () => void {
    this.authListeners.push(callback);
    // Immediately call with current state
    callback(this.getAuthState());
    
    // Return unsubscribe function
    return () => {
      this.authListeners = this.authListeners.filter(listener => listener !== callback);
    };
  }

  private notifyListeners(authState: AuthState): void {
    this.authListeners.forEach(listener => listener(authState));
  }

  // Google Sign-In (Real OAuth integration required)
  async signInWithGoogle(): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      // In a real implementation, this would integrate with Google's OAuth
      // For now, we'll show a message that real integration is needed
      return { 
        success: false, 
        error: 'Google Sign-In requires real OAuth integration. Please set up Google OAuth credentials.' 
      };
    } catch (error) {
      const errorMessage = 'Failed to sign in with Google';
      this.saveAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: errorMessage
      });
      return { success: false, error: errorMessage };
    }
  }

  // Facebook Sign-In (Real SDK integration required)
  async signInWithFacebook(): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      // In a real implementation, this would integrate with Facebook's SDK
      // For now, we'll show a message that real integration is needed
      return { 
        success: false, 
        error: 'Facebook Sign-In requires real SDK integration. Please set up Facebook App ID and credentials.' 
      };
    } catch (error) {
      const errorMessage = 'Failed to sign in with Facebook';
      this.saveAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: errorMessage
      });
      return { success: false, error: errorMessage };
    }
  }

  // Phone Sign-In (Mock implementation)
  async signInWithPhone(phoneNumber: string): Promise<{ success: boolean; needsVerification?: boolean; error?: string }> {
    try {
      // In a real implementation, this would send SMS verification
      const formattedPhone = this.formatPhoneNumber(phoneNumber);
      
      // Store pending verification
      localStorage.setItem('ticktah_pending_phone_auth', JSON.stringify({
        phone: formattedPhone,
        timestamp: Date.now()
      }));

      return { success: true, needsVerification: true };
    } catch (error) {
      return { success: false, error: 'Failed to send verification code' };
    }
  }

  async verifyPhoneCode(code: string): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      const pendingAuth = localStorage.getItem('ticktah_pending_phone_auth');
      if (!pendingAuth) {
        return { success: false, error: 'No pending phone verification found' };
      }

      const { phone } = JSON.parse(pendingAuth);
      
      // In a real implementation, verify the code with backend
      if (code === '123456') { // Mock verification
        const mockPhoneUser = {
          id: 'phone_' + Date.now(),
          phone: phone,
          name: 'Phone User',
          provider: 'phone' as const,
          verified: true,
          preferences: {
            notifications: true,
            marketing: false,
            language: 'en',
            currency: 'MYR'
          },
          createdAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString()
        };

        this.saveUser(mockPhoneUser);
        this.saveAuthState({
          user: mockPhoneUser,
          isAuthenticated: true,
          isLoading: false,
          error: null
        });

        localStorage.removeItem('ticktah_pending_phone_auth');
        return { success: true, user: mockPhoneUser };
      } else {
        return { success: false, error: 'Invalid verification code' };
      }
    } catch (error) {
      return { success: false, error: 'Failed to verify code' };
    }
  }

  // Sign out
  async signOut(): Promise<void> {
    this.clearAuthState();
  }

  // User management
  private saveUser(user: User): void {
    const users = this.getAllUsers();
    const existingIndex = users.findIndex(u => u.id === user.id);
    
    if (existingIndex >= 0) {
      users[existingIndex] = user;
    } else {
      users.push(user);
    }
    
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  private getAllUsers(): User[] {
    const users = localStorage.getItem(this.USERS_KEY);
    return users ? JSON.parse(users) : [];
  }

  updateUserProfile(updates: Partial<User>): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      const currentUser = this.getCurrentUser();
      if (!currentUser) {
        return Promise.resolve({ success: false, error: 'No user logged in' });
      }

      const updatedUser = { ...currentUser, ...updates };
      this.saveUser(updatedUser);
      
      const currentState = this.getAuthState();
      this.saveAuthState({
        ...currentState,
        user: updatedUser
      });

      return Promise.resolve({ success: true, user: updatedUser });
    } catch (error) {
      return Promise.resolve({ success: false, error: 'Failed to update profile' });
    }
  }

  // Utility methods
  private formatPhoneNumber(phone: string): string {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    
    // Add country code if not present (assuming Malaysia +60)
    if (!cleaned.startsWith('60') && cleaned.length <= 10) {
      return '+60' + cleaned;
    }
    
    return '+' + cleaned;
  }

  // Delete account
  async deleteAccount(): Promise<{ success: boolean; error?: string }> {
    try {
      const currentUser = this.getCurrentUser();
      if (!currentUser) {
        return { success: false, error: 'No user logged in' };
      }

      // Remove user from storage
      const users = this.getAllUsers();
      const filteredUsers = users.filter(u => u.id !== currentUser.id);
      localStorage.setItem(this.USERS_KEY, JSON.stringify(filteredUsers));

      // Clear auth state
      this.clearAuthState();

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to delete account' };
    }
  }
}

export const authService = new AuthService();