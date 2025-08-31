import { useState, useEffect } from 'react';
import { User, Settings, LogOut, Camera, Edit3, Trash2, Download, Upload } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { authService, User as UserType } from '../services/authService';
import { dataService } from '../services/dataService';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
  onSignOut: () => void;
}

export function UserProfile({ isOpen, onClose, onSignOut }: UserProfileProps) {
  const [user, setUser] = useState<UserType | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<UserType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    if (isOpen) {
      const currentUser = authService.getCurrentUser();
      setUser(currentUser);
      setEditedUser(currentUser);
    }
  }, [isOpen]);

  if (!isOpen || !user) return null;

  const handleSaveProfile = async () => {
    if (!editedUser) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await authService.updateUserProfile(editedUser);
      if (result.success && result.user) {
        setUser(result.user);
        setIsEditing(false);
      } else {
        setError(result.error || 'Failed to update profile');
      }
    } catch (error) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    await authService.signOut();
    onSignOut();
    onClose();
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      const result = await authService.deleteAccount();
      if (result.success) {
        onSignOut();
        onClose();
      } else {
        setError(result.error || 'Failed to delete account');
      }
    }
  };

  const handleExportData = () => {
    const data = dataService.exportUserData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticktah-user-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result as string;
        const success = dataService.importUserData(data);
        if (success) {
          alert('Data imported successfully!');
          window.location.reload(); // Refresh to show imported data
        } else {
          setError('Failed to import data. Please check the file format.');
        }
      } catch (error) {
        setError('Invalid file format');
      }
    };
    reader.readAsText(file);
  };

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case 'google':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        );
      case 'facebook':
        return (
          <svg className="w-4 h-4" fill="#1877F2" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        );
      default:
        return <User className="w-4 h-4" />;
    }
  };

  const userStats = dataService.getUserStats();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="sticky top-0 bg-gradient-to-r from-[#0f2027] to-[#2c5364] text-white px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Account Settings</h2>
          <Button 
            onClick={onClose}
            variant="ghost" 
            className="text-white hover:text-[#ffc107] p-2"
          >
            ✕
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row max-h-[calc(90vh-80px)]">
          {/* Profile Summary Sidebar */}
          <div className="lg:w-80 bg-gray-50 border-r border-gray-200 p-6">
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <ImageWithFallback
                  src={user.avatar || ''}
                  alt={user.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <Button
                  size="sm"
                  className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#ffc107] hover:bg-[#ffca28] text-black p-0"
                >
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              <h3 className="text-lg font-semibold mt-3">{user.name}</h3>
              <div className="flex items-center justify-center space-x-2 mt-2">
                {getProviderIcon(user.provider)}
                <span className="text-sm text-gray-600 capitalize">{user.provider}</span>
                {user.verified && (
                  <Badge className="bg-green-100 text-green-800 text-xs">Verified</Badge>
                )}
              </div>
              {user.email && (
                <p className="text-sm text-gray-600 mt-1">{user.email}</p>
              )}
              {user.phone && (
                <p className="text-sm text-gray-600 mt-1">{user.phone}</p>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-white rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-[#ffc107]">{userStats.totalBookings}</div>
                <div className="text-xs text-gray-600">Bookings</div>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-[#ffc107]">${userStats.totalSpent}</div>
                <div className="text-xs text-gray-600">Spent</div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-gray-500 uppercase tracking-wider">Account Info</p>
              <div className="text-sm space-y-1">
                <div>Member since: {new Date(user.createdAt).toLocaleDateString()}</div>
                <div>Last login: {new Date(user.lastLoginAt).toLocaleDateString()}</div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
              <TabsList className="w-full justify-start border-b border-gray-200 bg-transparent rounded-none p-0">
                <TabsTrigger value="profile" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#ffc107]">
                  Profile
                </TabsTrigger>
                <TabsTrigger value="preferences" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#ffc107]">
                  Preferences
                </TabsTrigger>
                <TabsTrigger value="data" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#ffc107]">
                  Data & Privacy
                </TabsTrigger>
              </TabsList>

              <div className="p-6">
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm mb-4">
                    {error}
                  </div>
                )}

                <TabsContent value="profile" className="mt-0">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle>Profile Information</CardTitle>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditing(!isEditing)}
                      >
                        <Edit3 className="w-4 h-4 mr-2" />
                        {isEditing ? 'Cancel' : 'Edit'}
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={editedUser?.name || ''}
                            onChange={(e) => setEditedUser(prev => prev ? {...prev, name: e.target.value} : null)}
                            disabled={!isEditing}
                          />
                        </div>

                        <div>
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            value={editedUser?.email || ''}
                            onChange={(e) => setEditedUser(prev => prev ? {...prev, email: e.target.value} : null)}
                            disabled={!isEditing || user.provider !== 'phone'}
                            placeholder={user.provider !== 'phone' ? 'Managed by ' + user.provider : ''}
                          />
                        </div>

                        {user.phone && (
                          <div>
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                              id="phone"
                              value={editedUser?.phone || ''}
                              onChange={(e) => setEditedUser(prev => prev ? {...prev, phone: e.target.value} : null)}
                              disabled={!isEditing || user.provider !== 'phone'}
                              placeholder={user.provider !== 'phone' ? 'Managed by ' + user.provider : ''}
                            />
                          </div>
                        )}

                        {isEditing && (
                          <div className="flex space-x-3 pt-4">
                            <Button onClick={handleSaveProfile} disabled={isLoading}>
                              {isLoading ? 'Saving...' : 'Save Changes'}
                            </Button>
                            <Button variant="outline" onClick={() => setIsEditing(false)}>
                              Cancel
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="preferences" className="mt-0">
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Notification Preferences</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <Label>Push Notifications</Label>
                              <p className="text-sm text-gray-600">Receive booking confirmations and updates</p>
                            </div>
                            <Switch
                              checked={editedUser?.preferences.notifications}
                              onCheckedChange={(checked) => 
                                setEditedUser(prev => prev ? {
                                  ...prev,
                                  preferences: { ...prev.preferences, notifications: checked }
                                } : null)
                              }
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <Label>Marketing Communications</Label>
                              <p className="text-sm text-gray-600">Receive promotions and special offers</p>
                            </div>
                            <Switch
                              checked={editedUser?.preferences.marketing}
                              onCheckedChange={(checked) => 
                                setEditedUser(prev => prev ? {
                                  ...prev,
                                  preferences: { ...prev.preferences, marketing: checked }
                                } : null)
                              }
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Regional Preferences</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Language</Label>
                            <Select
                              value={editedUser?.preferences.language}
                              onValueChange={(value) => 
                                setEditedUser(prev => prev ? {
                                  ...prev,
                                  preferences: { ...prev.preferences, language: value }
                                } : null)
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="en">English</SelectItem>
                                <SelectItem value="ms">Bahasa Malaysia</SelectItem>
                                <SelectItem value="zh">中文</SelectItem>
                                <SelectItem value="ta">தமிழ்</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label>Currency</Label>
                            <Select
                              value={editedUser?.preferences.currency}
                              onValueChange={(value) => 
                                setEditedUser(prev => prev ? {
                                  ...prev,
                                  preferences: { ...prev.preferences, currency: value }
                                } : null)
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="MYR">Malaysian Ringgit (RM)</SelectItem>
                                <SelectItem value="USD">US Dollar ($)</SelectItem>
                                <SelectItem value="SGD">Singapore Dollar (S$)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Button onClick={handleSaveProfile} disabled={isLoading}>
                      {isLoading ? 'Saving...' : 'Save Preferences'}
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="data" className="mt-0">
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Data Export & Import</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-gray-600 mb-3">
                              Download your booking history and preferences
                            </p>
                            <Button onClick={handleExportData} variant="outline">
                              <Download className="w-4 h-4 mr-2" />
                              Export My Data
                            </Button>
                          </div>

                          <Separator />

                          <div>
                            <p className="text-sm text-gray-600 mb-3">
                              Import previously exported data
                            </p>
                            <div>
                              <input
                                type="file"
                                accept=".json"
                                onChange={handleImportData}
                                style={{ display: 'none' }}
                                id="import-data"
                              />
                              <Button 
                                variant="outline"
                                onClick={() => document.getElementById('import-data')?.click()}
                              >
                                <Upload className="w-4 h-4 mr-2" />
                                Import Data
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-red-200">
                      <CardHeader>
                        <CardTitle className="text-red-700">Danger Zone</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-red-700">Delete Account</h4>
                            <p className="text-sm text-gray-600 mb-3">
                              Permanently delete your account and all associated data. This action cannot be undone.
                            </p>
                            <Button
                              variant="destructive"
                              onClick={handleDeleteAccount}
                              size="sm"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete Account
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Account ID: {user.id.slice(-8).toUpperCase()}
          </div>
          <Button onClick={handleSignOut} variant="outline" className="text-red-600 hover:text-red-700">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}