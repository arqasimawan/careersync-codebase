
import React, { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useSettings, useSettingsMutations, type PlatformSettings, DEFAULT_SETTINGS } from '@/services/settings';

const SettingsPage: React.FC = () => {
  const { toast } = useToast();
  
  const { data: persisted } = useSettings();
  const { update } = useSettingsMutations();
  const [settings, setSettings] = useState<PlatformSettings>(persisted ?? DEFAULT_SETTINGS);

  useEffect(() => {
    if (persisted) setSettings(persisted);
  }, [persisted]);
  
  // Handle settings change
  const handleChange = (key: string, value: string | boolean | number) => {
    setSettings({
      ...settings,
      [key]: value
    });
  };
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    update.mutate(settings, {
      onSuccess: () => {
        toast({
          title: "Settings saved",
          description: "Your changes have been applied successfully.",
        });
      },
    });
  };
  
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-2">Platform Settings</h1>
      <p className="text-muted-foreground mb-6">
        Configure application settings and preferences.
      </p>
      
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general">
          <Card>
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Manage basic platform configuration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="siteName">Platform Name</Label>
                  <Input 
                    id="siteName" 
                    value={settings.siteName} 
                    onChange={(e) => handleChange('siteName', e.target.value)} 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="siteDescription">Platform Description</Label>
                  <Input 
                    id="siteDescription" 
                    value={settings.siteDescription} 
                    onChange={(e) => handleChange('siteDescription', e.target.value)} 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="maxXP">Maximum XP Per Day</Label>
                  <Input 
                    id="maxXP" 
                    type="number" 
                    value={settings.maximumXPPerDay} 
                    onChange={(e) => handleChange('maximumXPPerDay', parseInt(e.target.value))} 
                  />
                  <p className="text-xs text-muted-foreground">
                    Limit how much XP a student can earn in a single day
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="reviewPeriod">Challenge Review Period (hours)</Label>
                  <Input 
                    id="reviewPeriod" 
                    type="number" 
                    value={settings.challengeReviewPeriod} 
                    onChange={(e) => handleChange('challengeReviewPeriod', parseInt(e.target.value))} 
                  />
                  <p className="text-xs text-muted-foreground">
                    Time before a challenge submission is automatically approved if not reviewed
                  </p>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit">Save Changes</Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
        
        <TabsContent value="features">
          <Card>
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle>Feature Settings</CardTitle>
                <CardDescription>Enable or disable platform features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="registration">User Registration</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow new users to register on the platform
                    </p>
                  </div>
                  <Switch 
                    id="registration" 
                    checked={settings.enableRegistration} 
                    onCheckedChange={(value) => handleChange('enableRegistration', value)} 
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="emailVerification">Email Verification</Label>
                    <p className="text-sm text-muted-foreground">
                      Require email verification before account activation
                    </p>
                  </div>
                  <Switch 
                    id="emailVerification" 
                    checked={settings.requireEmailVerification} 
                    onCheckedChange={(value) => handleChange('requireEmailVerification', value)} 
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="challengeSubmissions">Challenge Submissions</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow students to submit challenge solutions
                    </p>
                  </div>
                  <Switch 
                    id="challengeSubmissions" 
                    checked={settings.enableChallengeSubmissions} 
                    onCheckedChange={(value) => handleChange('enableChallengeSubmissions', value)} 
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="publicProfiles">Public Profiles</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow student profiles to be publicly visible
                    </p>
                  </div>
                  <Switch 
                    id="publicProfiles" 
                    checked={settings.enablePublicProfiles} 
                    onCheckedChange={(value) => handleChange('enablePublicProfiles', value)} 
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit">Save Changes</Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
        
        <TabsContent value="integrations">
          <Card>
            <form onSubmit={handleSubmit}>
              <CardHeader>
                <CardTitle>API & Integrations</CardTitle>
                <CardDescription>Configure external integrations and API settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="apiEndpoint">API Endpoint URL</Label>
                  <Input 
                    id="apiEndpoint" 
                    value={settings.apiEndpoint} 
                    onChange={(e) => handleChange('apiEndpoint', e.target.value)} 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="apiKey">API Key</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="apiKey" 
                      value={settings.apiKey} 
                      type="password"
                      onChange={(e) => handleChange('apiKey', e.target.value)} 
                    />
                    <Button variant="outline">Regenerate</Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Used for secure API access. Keep this key confidential.
                  </p>
                </div>
                
                <Card className="mt-6">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Available Integrations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">GitHub Integration</h4>
                          <p className="text-sm text-muted-foreground">Connect to GitHub for code submissions</p>
                        </div>
                        <Button variant="outline">Connect</Button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">LMS Integration</h4>
                          <p className="text-sm text-muted-foreground">Connect to a Learning Management System</p>
                        </div>
                        <Button variant="outline">Connect</Button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Slack Notifications</h4>
                          <p className="text-sm text-muted-foreground">Send activity notifications to Slack</p>
                        </div>
                        <Button variant="outline">Connect</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
              <CardFooter>
                <Button type="submit">Save Changes</Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default SettingsPage;
