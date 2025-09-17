import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  User, 
  GraduationCap, 
  MapPin, 
  Link as LinkIcon, 
  Upload, 
  X, 
  Plus,
  Briefcase,
  Award,
  Target
} from 'lucide-react';

interface ProfileData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
  };
  education: {
    university: string;
    degree: string;
    major: string;
    year: string;
    gpa: string;
  };
  skills: string[];
  projects: Array<{
    id: string;
    title: string;
    description: string;
    technologies: string[];
    link?: string;
  }>;
  interests: string[];
  links: {
    linkedin: string;
    github: string;
    portfolio: string;
  };
  preferences: {
    locations: string[];
    industries: string[];
    workType: string;
  };
  resume?: File;
}

const skillSuggestions = [
  'JavaScript', 'Python', 'React', 'Node.js', 'Java', 'TypeScript', 'SQL', 'MongoDB',
  'AWS', 'Git', 'Docker', 'Machine Learning', 'Data Analysis', 'UI/UX Design',
  'Project Management', 'Marketing', 'Content Writing', 'Graphic Design'
];

const industryOptions = [
  'Technology', 'Finance', 'Healthcare', 'Education', 'Marketing',
  'Consulting', 'Non-profit', 'Media', 'Gaming', 'E-commerce'
];

const Profile = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [newInterest, setNewInterest] = useState('');
  const [newLocation, setNewLocation] = useState('');

  const [profileData, setProfileData] = useState<ProfileData>({
    personalInfo: {
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      location: '',
    },
    education: {
      university: '',
      degree: '',
      major: '',
      year: '',
      gpa: '',
    },
    skills: [],
    projects: [],
    interests: [],
    links: {
      linkedin: '',
      github: '',
      portfolio: '',
    },
    preferences: {
      locations: [],
      industries: [],
      workType: '',
    },
  });

  const handleInputChange = (section: keyof ProfileData, field: string, value: any) => {
    setProfileData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const addSkill = (skill: string) => {
    if (skill && !profileData.skills.includes(skill)) {
      setProfileData(prev => ({
        ...prev,
        skills: [...prev.skills, skill],
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill),
    }));
  };

  const addInterest = (interest: string) => {
    if (interest && !profileData.interests.includes(interest)) {
      setProfileData(prev => ({
        ...prev,
        interests: [...prev.interests, interest],
      }));
      setNewInterest('');
    }
  };

  const removeInterest = (interest: string) => {
    setProfileData(prev => ({
      ...prev,
      interests: prev.interests.filter(i => i !== interest),
    }));
  };

  const addLocation = (location: string) => {
    if (location && !profileData.preferences.locations.includes(location)) {
      setProfileData(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          locations: [...prev.preferences.locations, location],
        },
      }));
      setNewLocation('');
    }
  };

  const removeLocation = (location: string) => {
    setProfileData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        locations: prev.preferences.locations.filter(l => l !== location),
      },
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Profile Updated",
        description: "Your profile has been saved successfully. AI recommendations will be updated shortly.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gradient-primary mb-2">Complete Your Profile</h1>
        <p className="text-muted-foreground">
          Help our AI understand you better to provide personalized internship recommendations
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Personal Information</span>
            </CardTitle>
            <CardDescription>Basic information about yourself</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profileData.personalInfo.name}
                  onChange={(e) => handleInputChange('personalInfo', 'name', e.target.value)}
                  className="input-focus"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profileData.personalInfo.email}
                  disabled
                  className="bg-muted"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={profileData.personalInfo.phone}
                  onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                  className="input-focus"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Current Location</Label>
                <Input
                  id="location"
                  value={profileData.personalInfo.location}
                  onChange={(e) => handleInputChange('personalInfo', 'location', e.target.value)}
                  className="input-focus"
                  placeholder="City, State"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Education */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <GraduationCap className="w-5 h-5" />
              <span>Education</span>
            </CardTitle>
            <CardDescription>Your educational background</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="university">University/College</Label>
                <Input
                  id="university"
                  value={profileData.education.university}
                  onChange={(e) => handleInputChange('education', 'university', e.target.value)}
                  className="input-focus"
                  placeholder="Harvard University"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="degree">Degree</Label>
                <Select
                  value={profileData.education.degree}
                  onValueChange={(value) => handleInputChange('education', 'degree', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select degree" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bachelors">Bachelor's</SelectItem>
                    <SelectItem value="masters">Master's</SelectItem>
                    <SelectItem value="phd">PhD</SelectItem>
                    <SelectItem value="associate">Associate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="major">Major/Field of Study</Label>
                <Input
                  id="major"
                  value={profileData.education.major}
                  onChange={(e) => handleInputChange('education', 'major', e.target.value)}
                  className="input-focus"
                  placeholder="Computer Science"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Graduation Year</Label>
                <Select
                  value={profileData.education.year}
                  onValueChange={(value) => handleInputChange('education', 'year', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 10 }, (_, i) => {
                      const year = new Date().getFullYear() + i;
                      return (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="gpa">GPA (Optional)</Label>
              <Input
                id="gpa"
                value={profileData.education.gpa}
                onChange={(e) => handleInputChange('education', 'gpa', e.target.value)}
                className="input-focus"
                placeholder="3.8"
              />
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="w-5 h-5" />
              <span>Skills</span>
            </CardTitle>
            <CardDescription>Add your technical and soft skills</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Type a skill..."
                className="input-focus"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill(newSkill))}
              />
              <Button type="button" onClick={() => addSkill(newSkill)} variant="outline">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {skillSuggestions.filter(skill => !profileData.skills.includes(skill)).map((skill) => (
                  <Button
                    key={skill}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addSkill(skill)}
                    className="text-xs hover-lift"
                  >
                    {skill}
                  </Button>
                ))}
              </div>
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
                        onClick={() => removeSkill(skill)}
                        className="ml-2 hover:text-destructive"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Projects */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Briefcase className="w-5 h-5" />
              <span>Projects</span>
            </CardTitle>
            <CardDescription>Showcase your work and experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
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
            
            <Button type="button" onClick={addProject} variant="outline" className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Project
            </Button>
          </CardContent>
        </Card>

        {/* Career Interests */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5" />
              <span>Career Interests</span>
            </CardTitle>
            <CardDescription>What areas are you interested in exploring?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                value={newInterest}
                onChange={(e) => setNewInterest(e.target.value)}
                placeholder="e.g., Machine Learning, Web Development..."
                className="input-focus"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest(newInterest))}
              />
              <Button type="button" onClick={() => addInterest(newInterest)} variant="outline">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {profileData.interests.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Your interests:</p>
                <div className="flex flex-wrap gap-2">
                  {profileData.interests.map((interest) => (
                    <Badge key={interest} variant="outline" className="text-sm">
                      {interest}
                      <button
                        type="button"
                        onClick={() => removeInterest(interest)}
                        className="ml-2 hover:text-destructive"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Links */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <LinkIcon className="w-5 h-5" />
              <span>Professional Links</span>
            </CardTitle>
            <CardDescription>Share your online presence</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="linkedin">LinkedIn Profile</Label>
              <Input
                id="linkedin"
                value={profileData.links.linkedin}
                onChange={(e) => handleInputChange('links', 'linkedin', e.target.value)}
                className="input-focus"
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="github">GitHub Profile</Label>
              <Input
                id="github"
                value={profileData.links.github}
                onChange={(e) => handleInputChange('links', 'github', e.target.value)}
                className="input-focus"
                placeholder="https://github.com/yourusername"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="portfolio">Portfolio Website</Label>
              <Input
                id="portfolio"
                value={profileData.links.portfolio}
                onChange={(e) => handleInputChange('links', 'portfolio', e.target.value)}
                className="input-focus"
                placeholder="https://yourportfolio.com"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span>Internship Preferences</span>
            </CardTitle>
            <CardDescription>Help us find opportunities that match your preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Preferred Locations</Label>
              <div className="flex space-x-2">
                <Input
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="City, State or 'Remote'"
                  className="input-focus"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLocation(newLocation))}
                />
                <Button type="button" onClick={() => addLocation(newLocation)} variant="outline">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              {profileData.preferences.locations.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {profileData.preferences.locations.map((location) => (
                    <Badge key={location} variant="outline" className="text-sm">
                      {location}
                      <button
                        type="button"
                        onClick={() => removeLocation(location)}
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
              <Label>Preferred Industries</Label>
              <div className="flex flex-wrap gap-2">
                {industryOptions.map((industry) => (
                  <Button
                    key={industry}
                    type="button"
                    variant={profileData.preferences.industries.includes(industry) ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      const industries = profileData.preferences.industries.includes(industry)
                        ? profileData.preferences.industries.filter(i => i !== industry)
                        : [...profileData.preferences.industries, industry];
                      handleInputChange('preferences', 'industries', industries);
                    }}
                    className="text-xs hover-lift"
                  >
                    {industry}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Work Type Preference</Label>
              <Select
                value={profileData.preferences.workType}
                onValueChange={(value) => handleInputChange('preferences', 'workType', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select preference" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="onsite">On-site</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="any">No preference</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Resume Upload */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Resume Upload</span>
            </CardTitle>
            <CardDescription>Upload your latest resume (PDF, DOC, DOCX - Max 5MB)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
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
                    <Upload className="w-4 h-4 text-primary" />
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
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-center">
          <Button
            type="submit"
            disabled={isLoading}
            className="btn-gradient px-8 py-3 text-lg"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Saving Profile...
              </>
            ) : (
              'Save Profile & Generate Recommendations'
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Profile;