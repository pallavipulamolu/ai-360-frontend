import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { dataExtractionApi, type ExtractResponse } from '@/services/api';
import { 
  Github, 
  Linkedin, 
  Code, 
  Trophy, 
  FileText, 
  Target, 
  MapPin, 
  Building,
  Plus,
  X,
  CheckCircle,
  ArrowRight,
  Upload,
  Link as LinkIcon,
  Briefcase,
  GraduationCap,
  Award,
  Star,
  Download,
  Loader2,
  Sparkles
} from 'lucide-react';

interface ProfileCompletionData {
  // Professional Links
  github: string;
  linkedin: string;
  codechef: string;
  leetcode: string;
  hackerrank: string;
  portfolio: string;
  resume?: File;
  
  // Interests and Domains
  interests: string[];
  domains: string[];
  
  // Work Preferences
  workAreas: string[];
  preferredLocations: string[];
  workType: string;
  
  // Additional Info
  bio: string;
  skills: string[];
  projects: Array<{
    id: string;
    title: string;
    description: string;
    technologies: string[];
    link?: string;
  }>;
}

const domainOptions = [
  'Software Development', 'Data Science', 'Machine Learning', 'Web Development',
  'Mobile Development', 'DevOps', 'Cloud Computing', 'Cybersecurity',
  'UI/UX Design', 'Product Management', 'Marketing', 'Finance',
  'Healthcare', 'Education', 'Gaming', 'E-commerce', 'Fintech',
  'AI/ML', 'Blockchain', 'IoT', 'AR/VR'
];

const workAreaOptions = [
  'Frontend Development', 'Backend Development', 'Full Stack Development',
  'Data Analysis', 'Machine Learning Engineering', 'DevOps Engineering',
  'Cloud Architecture', 'Mobile App Development', 'UI/UX Design',
  'Product Management', 'Digital Marketing', 'Content Creation',
  'Research & Development', 'Quality Assurance', 'Technical Writing'
];

const skillSuggestions = [
  'JavaScript', 'Python', 'React', 'Node.js', 'Java', 'TypeScript', 'SQL', 'MongoDB',
  'AWS', 'Git', 'Docker', 'Machine Learning', 'Data Analysis', 'UI/UX Design',
  'Project Management', 'Marketing', 'Content Writing', 'Graphic Design',
  'C++', 'C#', 'Go', 'Rust', 'Swift', 'Kotlin', 'PHP', 'Ruby', 'Scala'
];

const ProfileCompletion = () => {
  const { user, updateProfileCompletion } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedData, setExtractedData] = useState<ExtractResponse | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [newInterest, setNewInterest] = useState('');
  const [newDomain, setNewDomain] = useState('');
  const [newWorkArea, setNewWorkArea] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newSkill, setNewSkill] = useState('');

  const [profileData, setProfileData] = useState<ProfileCompletionData>({
    github: '',
    linkedin: '',
    codechef: '',
    leetcode: '',
    hackerrank: '',
    portfolio: '',
    interests: [],
    domains: [],
    workAreas: [],
    preferredLocations: [],
    workType: '',
    bio: '',
    skills: [],
    projects: [],
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const handleInputChange = (field: keyof ProfileCompletionData, value: any) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const addToList = (listName: 'interests' | 'domains' | 'workAreas' | 'preferredLocations' | 'skills', value: string, setter: (value: string) => void) => {
    if (value && !profileData[listName].includes(value)) {
      setProfileData(prev => ({
        ...prev,
        [listName]: [...prev[listName], value],
      }));
      setter('');
    }
  };

  const removeFromList = (listName: 'interests' | 'domains' | 'workAreas' | 'preferredLocations' | 'skills', value: string) => {
    setProfileData(prev => ({
      ...prev,
      [listName]: prev[listName].filter(item => item !== value),
    }));
  };

  const addProject = () => {
    const newProject = {
      id: Date.now().toString(),
      title: '',
      description: '',
      technologies: [],
      link: '',
    };
    setProfileData(prev => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
  };

  const updateProject = (id: string, field: string, value: any) => {
    setProfileData(prev => ({
      ...prev,
      projects: prev.projects.map(project =>
        project.id === id ? { ...project, [field]: value } : project
      ),
    }));
  };

  const removeProject = (id: string) => {
    setProfileData(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id),
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select a file smaller than 5MB",
          variant: "destructive",
        });
        return;
      }
      setProfileData(prev => ({ ...prev, resume: file }));
    }
  };

  // Data extraction functions
  const extractAllData = async () => {
    const urls = {
      github_url: profileData.github || undefined,
      linkedin_url: profileData.linkedin || undefined,
      codechef_url: profileData.codechef || undefined,
      leetcode_url: profileData.leetcode || undefined,
      hackerrank_url: profileData.hackerrank || undefined,
    };

    // Check if at least one URL is provided
    const hasUrls = Object.values(urls).some(url => url && url.trim() !== '');
    if (!hasUrls) {
      toast({
        title: "No URLs provided",
        description: "Please enter at least one profile URL to extract data.",
        variant: "destructive",
      });
      return;
    }

    setIsExtracting(true);
    try {
      const response = await dataExtractionApi.extractAll(urls);
      setExtractedData(response);
      
      // Auto-populate form with extracted data
      if (response.github_repos && response.github_repos.length > 0) {
        // Extract skills from GitHub repositories
        const languages = response.github_repos
          .map(repo => repo.language)
          .filter(Boolean)
          .filter((lang, index, arr) => arr.indexOf(lang) === index);
        
        if (languages.length > 0) {
          setProfileData(prev => ({
            ...prev,
            skills: [...new Set([...prev.skills, ...languages])],
          }));
        }
      }

      if (response.linkedin?.bio) {
        setProfileData(prev => ({
          ...prev,
          bio: prev.bio || response.linkedin.bio,
        }));
      }

      if (response.codechef?.skills) {
        setProfileData(prev => ({
          ...prev,
          skills: [...new Set([...prev.skills, ...response.codechef.skills])],
        }));
      }

      if (response.leetcode?.skills) {
        setProfileData(prev => ({
          ...prev,
          skills: [...new Set([...prev.skills, ...response.leetcode.skills])],
        }));
      }

      if (response.hackerrank?.skills) {
        setProfileData(prev => ({
          ...prev,
          skills: [...new Set([...prev.skills, ...response.hackerrank.skills])],
        }));
      }

      toast({
        title: "Data extracted successfully!",
        description: "Profile data has been automatically populated from your online profiles.",
      });
    } catch (error) {
      toast({
        title: "Extraction failed",
        description: error instanceof Error ? error.message : "Failed to extract data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsExtracting(false);
    }
  };

  const extractIndividualData = async (platform: 'github' | 'linkedin' | 'codechef' | 'leetcode' | 'hackerrank') => {
    const url = profileData[platform];
    if (!url || url.trim() === '') {
      toast({
        title: "No URL provided",
        description: `Please enter your ${platform} URL first.`,
        variant: "destructive",
      });
      return;
    }

    setIsExtracting(true);
    try {
      let response;
      switch (platform) {
        case 'github':
          response = await dataExtractionApi.extractGitHub(url);
          if (response.repositories.length > 0) {
            const languages = response.repositories
              .map(repo => repo.language)
              .filter(Boolean)
              .filter((lang, index, arr) => arr.indexOf(lang) === index);
            
            if (languages.length > 0) {
              setProfileData(prev => ({
                ...prev,
                skills: [...new Set([...prev.skills, ...languages])],
              }));
            }
          }
          break;
        case 'linkedin':
          response = await dataExtractionApi.extractLinkedIn(url);
          if (response.profile.bio) {
            setProfileData(prev => ({
              ...prev,
              bio: prev.bio || response.profile.bio,
            }));
          }
          break;
        case 'codechef':
          response = await dataExtractionApi.extractCodeChef(url);
          if (response.stats.skills) {
            setProfileData(prev => ({
              ...prev,
              skills: [...new Set([...prev.skills, ...response.stats.skills])],
            }));
          }
          break;
        case 'leetcode':
          response = await dataExtractionApi.extractLeetCode(url);
          // LeetCode doesn't provide skills directly, but we can add programming languages
          if (response.stats.total_solved && response.stats.total_solved > 0) {
            setProfileData(prev => ({
              ...prev,
              skills: [...new Set([...prev.skills, 'Problem Solving', 'Algorithms', 'Data Structures'])],
            }));
          }
          break;
        case 'hackerrank':
          response = await dataExtractionApi.extractHackerRank(url);
          if (response.stats.skills) {
            setProfileData(prev => ({
              ...prev,
              skills: [...new Set([...prev.skills, ...response.stats.skills])],
            }));
          }
          break;
      }

      toast({
        title: `${platform.charAt(0).toUpperCase() + platform.slice(1)} data extracted!`,
        description: "Data has been added to your profile.",
      });
    } catch (error) {
      toast({
        title: "Extraction failed",
        description: error instanceof Error ? error.message : `Failed to extract ${platform} data.`,
        variant: "destructive",
      });
    } finally {
      setIsExtracting(false);
    }
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return profileData.github || profileData.linkedin || profileData.portfolio;
      case 2:
        return profileData.interests.length > 0 && profileData.domains.length > 0;
      case 3:
        return profileData.workAreas.length > 0 && profileData.workType;
      case 4:
        return profileData.bio && profileData.skills.length > 0;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    } else {
      toast({
        title: "Please complete required fields",
        description: "Fill in the required information before proceeding.",
        variant: "destructive",
      });
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) {
      toast({
        title: "Please complete all required fields",
        description: "Make sure to fill in your bio and add at least one skill.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      // Import the API service
      const { userApi } = await import('../services/api');
      
      // Complete profile via API
      await userApi.completeProfile(profileData);
      
      // Update profile completion status
      updateProfileCompletion(true);
      
      toast({
        title: "Profile Completed!",
        description: "Your profile has been saved. Generating personalized recommendations...",
      });
      
      // Navigate to dashboard
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gradient-primary mb-2">Professional Links</h2>
        <p className="text-muted-foreground">Share your online presence to help us understand your background</p>
      </div>

      {/* Data Extraction Section */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span>Auto-Populate Profile</span>
          </CardTitle>
          <CardDescription>
            Extract data from your online profiles to automatically fill in your information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={extractAllData}
              disabled={isExtracting}
              className="flex items-center space-x-2"
              variant="default"
            >
              {isExtracting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>Extract All Data</span>
            </Button>
          </div>
          {extractedData && (
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center space-x-2 text-green-700 dark:text-green-300">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Data extracted successfully!</span>
              </div>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                Your profile has been automatically populated with data from your online profiles.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="github" className="flex items-center space-x-2">
            <Github className="w-4 h-4" />
            <span>GitHub Profile</span>
          </Label>
          <div className="flex space-x-2">
            <Input
              id="github"
              value={profileData.github}
              onChange={(e) => handleInputChange('github', e.target.value)}
              placeholder="https://github.com/yourusername"
              className="input-focus flex-1"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => extractIndividualData('github')}
              disabled={isExtracting || !profileData.github}
              className="px-3"
            >
              {isExtracting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="linkedin" className="flex items-center space-x-2">
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn Profile</span>
          </Label>
          <div className="flex space-x-2">
            <Input
              id="linkedin"
              value={profileData.linkedin}
              onChange={(e) => handleInputChange('linkedin', e.target.value)}
              placeholder="https://linkedin.com/in/yourprofile"
              className="input-focus flex-1"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => extractIndividualData('linkedin')}
              disabled={isExtracting || !profileData.linkedin}
              className="px-3"
            >
              {isExtracting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="codechef" className="flex items-center space-x-2">
            <Code className="w-4 h-4" />
            <span>CodeChef Profile</span>
          </Label>
          <div className="flex space-x-2">
            <Input
              id="codechef"
              value={profileData.codechef}
              onChange={(e) => handleInputChange('codechef', e.target.value)}
              placeholder="https://codechef.com/users/yourusername"
              className="input-focus flex-1"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => extractIndividualData('codechef')}
              disabled={isExtracting || !profileData.codechef}
              className="px-3"
            >
              {isExtracting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="leetcode" className="flex items-center space-x-2">
            <Trophy className="w-4 h-4" />
            <span>LeetCode Profile</span>
          </Label>
          <div className="flex space-x-2">
            <Input
              id="leetcode"
              value={profileData.leetcode}
              onChange={(e) => handleInputChange('leetcode', e.target.value)}
              placeholder="https://leetcode.com/yourusername"
              className="input-focus flex-1"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => extractIndividualData('leetcode')}
              disabled={isExtracting || !profileData.leetcode}
              className="px-3"
            >
              {isExtracting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="hackerrank" className="flex items-center space-x-2">
            <Award className="w-4 h-4" />
            <span>HackerRank Profile</span>
          </Label>
          <div className="flex space-x-2">
            <Input
              id="hackerrank"
              value={profileData.hackerrank}
              onChange={(e) => handleInputChange('hackerrank', e.target.value)}
              placeholder="https://hackerrank.com/yourusername"
              className="input-focus flex-1"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => extractIndividualData('hackerrank')}
              disabled={isExtracting || !profileData.hackerrank}
              className="px-3"
            >
              {isExtracting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="portfolio" className="flex items-center space-x-2">
            <LinkIcon className="w-4 h-4" />
            <span>Portfolio Website</span>
          </Label>
          <Input
            id="portfolio"
            value={profileData.portfolio}
            onChange={(e) => handleInputChange('portfolio', e.target.value)}
            placeholder="https://yourportfolio.com"
            className="input-focus"
          />
        </div>
      </div>

      <div className="space-y-4">
        <Label className="flex items-center space-x-2">
          <FileText className="w-4 h-4" />
          <span>Resume Upload (Optional)</span>
        </Label>
        <div className="flex items-center justify-center w-full">
          <label
            htmlFor="resume-upload"
            className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
              <p className="mb-2 text-sm text-muted-foreground">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-muted-foreground">PDF, DOC, or DOCX (MAX 5MB)</p>
            </div>
            <input
              id="resume-upload"
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={handleFileUpload}
            />
          </label>
        </div>
        {profileData.resume && (
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">{profileData.resume.name}</span>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setProfileData(prev => ({ ...prev, resume: undefined }))}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      {/* Data Extraction Results */}
      {extractedData && (
        <Card className="border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-green-700 dark:text-green-300">
              <CheckCircle className="w-5 h-5" />
              <span>Extracted Data Summary</span>
            </CardTitle>
            <CardDescription className="text-green-600 dark:text-green-400">
              Data successfully extracted from your online profiles
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {extractedData.github_repos && extractedData.github_repos.length > 0 && (
                <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <Github className="w-4 h-4 text-gray-600" />
                    <span className="font-medium">GitHub</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {extractedData.github_repos.length} repositories found
                  </p>
                </div>
              )}
              
              {extractedData.linkedin && (
                <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <Linkedin className="w-4 h-4 text-blue-600" />
                    <span className="font-medium">LinkedIn</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Profile data extracted
                  </p>
                </div>
              )}
              
              {extractedData.codechef && (
                <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <Code className="w-4 h-4 text-orange-600" />
                    <span className="font-medium">CodeChef</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {extractedData.codechef.solved_count || 0} problems solved
                  </p>
                </div>
              )}
              
              {extractedData.leetcode && (
                <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <Trophy className="w-4 h-4 text-yellow-600" />
                    <span className="font-medium">LeetCode</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {extractedData.leetcode.total_solved || 0} problems solved
                  </p>
                </div>
              )}
              
              {extractedData.hackerrank && (
                <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <div className="flex items-center space-x-2 mb-2">
                    <Award className="w-4 h-4 text-green-600" />
                    <span className="font-medium">HackerRank</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {extractedData.hackerrank.total_solved || 0} problems solved
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gradient-primary mb-2">Interests & Domains</h2>
        <p className="text-muted-foreground">Tell us what you're passionate about and interested in exploring</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Career Interests</Label>
          <div className="flex space-x-2">
            <Input
              value={newInterest}
              onChange={(e) => setNewInterest(e.target.value)}
              placeholder="e.g., Machine Learning, Web Development, Data Science..."
              className="input-focus"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToList('interests', newInterest, setNewInterest))}
            />
            <Button type="button" onClick={() => addToList('interests', newInterest, setNewInterest)} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          {profileData.interests.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {profileData.interests.map((interest) => (
                <Badge key={interest} variant="secondary" className="text-sm">
                  {interest}
                  <button
                    type="button"
                    onClick={() => removeFromList('interests', interest)}
                    className="ml-2 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        <Separator />

        <div className="space-y-4">
          <Label className="text-lg font-semibold">Preferred Domains</Label>
          <div className="flex space-x-2">
            <Input
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              placeholder="e.g., Technology, Healthcare, Finance..."
              className="input-focus"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToList('domains', newDomain, setNewDomain))}
            />
            <Button type="button" onClick={() => addToList('domains', newDomain, setNewDomain)} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {domainOptions.map((domain) => (
              <Button
                key={domain}
                type="button"
                variant={profileData.domains.includes(domain) ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  const domains = profileData.domains.includes(domain)
                    ? profileData.domains.filter(d => d !== domain)
                    : [...profileData.domains, domain];
                  handleInputChange('domains', domains);
                }}
                className="text-xs hover-lift"
              >
                {domain}
              </Button>
            ))}
          </div>
          {profileData.domains.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Selected domains:</p>
              <div className="flex flex-wrap gap-2">
                {profileData.domains.map((domain) => (
                  <Badge key={domain} variant="outline" className="text-sm">
                    {domain}
                    <button
                      type="button"
                      onClick={() => removeFromList('domains', domain)}
                      className="ml-2 hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gradient-primary mb-2">Work Preferences</h2>
        <p className="text-muted-foreground">Help us find opportunities that match your career goals</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Areas of Interest</Label>
          <div className="flex space-x-2">
            <Input
              value={newWorkArea}
              onChange={(e) => setNewWorkArea(e.target.value)}
              placeholder="e.g., Frontend Development, Data Analysis..."
              className="input-focus"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToList('workAreas', newWorkArea, setNewWorkArea))}
            />
            <Button type="button" onClick={() => addToList('workAreas', newWorkArea, setNewWorkArea)} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {workAreaOptions.map((area) => (
              <Button
                key={area}
                type="button"
                variant={profileData.workAreas.includes(area) ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  const workAreas = profileData.workAreas.includes(area)
                    ? profileData.workAreas.filter(a => a !== area)
                    : [...profileData.workAreas, area];
                  handleInputChange('workAreas', workAreas);
                }}
                className="text-xs hover-lift"
              >
                {area}
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <Label className="text-lg font-semibold">Preferred Locations</Label>
          <div className="flex space-x-2">
            <Input
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              placeholder="e.g., San Francisco, Remote, New York..."
              className="input-focus"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToList('preferredLocations', newLocation, setNewLocation))}
            />
            <Button type="button" onClick={() => addToList('preferredLocations', newLocation, setNewLocation)} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          {profileData.preferredLocations.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {profileData.preferredLocations.map((location) => (
                <Badge key={location} variant="secondary" className="text-sm">
                  {location}
                  <button
                    type="button"
                    onClick={() => removeFromList('preferredLocations', location)}
                    className="ml-2 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-lg font-semibold">Work Type Preference</Label>
          <Select
            value={profileData.workType}
            onValueChange={(value) => handleInputChange('workType', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select your preferred work type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="remote">Remote</SelectItem>
              <SelectItem value="onsite">On-site</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
              <SelectItem value="any">No preference</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gradient-primary mb-2">About You</h2>
        <p className="text-muted-foreground">Tell us more about yourself and showcase your skills</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="bio" className="text-lg font-semibold">Bio</Label>
          <Textarea
            id="bio"
            value={profileData.bio}
            onChange={(e) => handleInputChange('bio', e.target.value)}
            placeholder="Tell us about yourself, your goals, and what you're looking for in an internship..."
            className="input-focus min-h-[120px]"
            required
          />
        </div>

        <div className="space-y-4">
          <Label className="text-lg font-semibold">Skills</Label>
          <div className="flex space-x-2">
            <Input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="e.g., JavaScript, Python, React..."
              className="input-focus"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToList('skills', newSkill, setNewSkill))}
            />
            <Button type="button" onClick={() => addToList('skills', newSkill, setNewSkill)} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {skillSuggestions.filter(skill => !profileData.skills.includes(skill)).map((skill) => (
              <Button
                key={skill}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => addToList('skills', skill, setNewSkill)}
                className="text-xs hover-lift"
              >
                {skill}
              </Button>
            ))}
          </div>
          {profileData.skills.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Your skills:</p>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm">
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeFromList('skills', skill)}
                      className="ml-2 hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-lg font-semibold">Projects (Optional)</Label>
            <Button type="button" onClick={addProject} variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Project
            </Button>
          </div>
          {profileData.projects.map((project, index) => (
            <div key={project.id} className="p-4 border rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Project {index + 1}</h4>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeProject(project.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Input
                  placeholder="Project title"
                  value={project.title}
                  onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                  className="input-focus"
                />
                <Input
                  placeholder="Project link (optional)"
                  value={project.link}
                  onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                  className="input-focus"
                />
              </div>
              <Textarea
                placeholder="Describe your project, your role, and key achievements..."
                value={project.description}
                onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                className="input-focus min-h-[100px]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient-primary mb-4">
            Complete Your Profile
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Help our AI understand you better to provide personalized internship recommendations
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Step {currentStep} of {totalSteps}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Step Content */}
        <Card className="card-elevated mb-6">
          <CardContent className="p-8">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            onClick={prevStep}
            disabled={currentStep === 1}
            variant="outline"
            className="px-6"
          >
            Previous
          </Button>

          {currentStep < totalSteps ? (
            <Button
              onClick={nextStep}
              disabled={!validateStep(currentStep)}
              className="btn-gradient px-6"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isLoading || !validateStep(4)}
              className="btn-gradient px-8"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Completing Profile...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete Profile & Go to Dashboard
                </>
              )}
            </Button>
          )}
        </div>

        {/* Step Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: totalSteps }, (_, i) => (
            <div
              key={i + 1}
              className={`w-3 h-3 rounded-full transition-colors ${
                i + 1 <= currentStep ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileCompletion;
