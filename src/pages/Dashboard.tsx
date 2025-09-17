import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Users, 
  Bookmark, 
  BookmarkCheck,
  Star,
  Filter,
  Search,
  Briefcase,
  Building,
  Clock,
  TrendingUp
} from 'lucide-react';

interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Remote' | 'On-site' | 'Hybrid';
  stipend: string;
  duration: string;
  deadline: string;
  description: string;
  skills: string[];
  relevanceScore: number;
  popularity: number;
  isSaved: boolean;
}

// Mock data - TODO: Replace with API calls
const mockInternships: Internship[] = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    type: 'Hybrid',
    stipend: '$2,000/month',
    duration: '3 months',
    deadline: '2024-01-15',
    description: 'Work on cutting-edge web applications using React, TypeScript, and modern frontend technologies.',
    skills: ['React', 'TypeScript', 'CSS', 'JavaScript'],
    relevanceScore: 95,
    popularity: 87,
    isSaved: false,
  },
  {
    id: '2',
    title: 'Data Science Intern',
    company: 'DataAnalytics Inc',
    location: 'New York, NY',
    type: 'Remote',
    stipend: '$2,500/month',
    duration: '4 months',
    deadline: '2024-01-20',
    description: 'Analyze large datasets and build predictive models using Python and machine learning frameworks.',
    skills: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
    relevanceScore: 89,
    popularity: 92,
    isSaved: true,
  },
  {
    id: '3',
    title: 'Mobile App Developer',
    company: 'MobileFirst Studios',
    location: 'Austin, TX',
    type: 'On-site',
    stipend: '$1,800/month',
    duration: '6 months',
    deadline: '2024-01-25',
    description: 'Develop iOS and Android applications using React Native and native development tools.',
    skills: ['React Native', 'iOS', 'Android', 'JavaScript'],
    relevanceScore: 82,
    popularity: 78,
    isSaved: false,
  },
];

const Dashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [internships, setInternships] = useState<Internship[]>(mockInternships);
  const [filteredInternships, setFilteredInternships] = useState<Internship[]>(mockInternships);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('all-types');
  const [sortBy, setSortBy] = useState('relevance');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    filterInternships();
  }, [searchTerm, locationFilter, typeFilter, sortBy, internships]);

  const filterInternships = () => {
    let filtered = [...internships];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (internship) =>
          internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          internship.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Location filter
    if (locationFilter) {
      filtered = filtered.filter(internship => 
        internship.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    // Type filter
    if (typeFilter && typeFilter !== 'all-types') {
      filtered = filtered.filter(internship => internship.type === typeFilter);
    }

    // Sort
    switch (sortBy) {
      case 'relevance':
        filtered.sort((a, b) => b.relevanceScore - a.relevanceScore);
        break;
      case 'popularity':
        filtered.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'deadline':
        filtered.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
        break;
      case 'stipend':
        filtered.sort((a, b) => {
          const aStipend = parseInt(a.stipend.replace(/[^0-9]/g, ''));
          const bStipend = parseInt(b.stipend.replace(/[^0-9]/g, ''));
          return bStipend - aStipend;
        });
        break;
    }

    setFilteredInternships(filtered);
  };

  const toggleSaveInternship = (id: string) => {
    setInternships(prev => 
      prev.map(internship => 
        internship.id === id 
          ? { ...internship, isSaved: !internship.isSaved }
          : internship
      )
    );

    const internship = internships.find(i => i.id === id);
    if (internship) {
      toast({
        title: internship.isSaved ? "Removed from saved" : "Saved successfully",
        description: internship.isSaved 
          ? `${internship.title} removed from your saved internships`
          : `${internship.title} added to your saved internships`,
      });
    }
  };

  const refreshRecommendations = async () => {
    setIsLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      toast({
        title: "Recommendations Updated",
        description: "Your personalized recommendations have been refreshed",
      });
      setIsLoading(false);
    }, 1500);
  };

  if (!user?.profileComplete) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className="card-elevated text-center p-8">
          <div className="mb-6">
            <Briefcase className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-2">Complete Your Profile</h2>
            <p className="text-muted-foreground">
              To get personalized internship recommendations, please complete your profile first.
            </p>
          </div>
          <Button className="btn-gradient" onClick={() => window.location.href = '/profile'}>
            Complete Profile
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gradient-primary">Recommended Internships</h1>
          <p className="text-muted-foreground">
            AI-curated opportunities based on your profile and preferences
          </p>
        </div>
        <Button
          onClick={refreshRecommendations}
          disabled={isLoading}
          className="btn-gradient w-fit"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Updating...
            </>
          ) : (
            <>
              <TrendingUp className="w-4 h-4 mr-2" />
              Refresh Recommendations
            </>
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <Card className="card-elevated sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Filter className="w-5 h-5" />
                <span>Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Title, company, skills..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 input-focus"
                  />
                </div>
              </div>

              <Separator />

              {/* Location */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Input
                  placeholder="City, State, or Remote"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="input-focus"
                />
              </div>

              {/* Type */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Work Type</label>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-types">All types</SelectItem>
                    <SelectItem value="Remote">Remote</SelectItem>
                    <SelectItem value="On-site">On-site</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Sort */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Sort by</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="popularity">Popularity</SelectItem>
                    <SelectItem value="deadline">Deadline</SelectItem>
                    <SelectItem value="stipend">Stipend</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Internships List */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {filteredInternships.map((internship) => (
              <Card key={internship.id} className="card-interactive">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <CardTitle className="text-xl">{internship.title}</CardTitle>
                        <Badge variant="outline" className="text-xs">
                          {internship.relevanceScore}% Match
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Building className="w-4 h-4" />
                          <span>{internship.company}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{internship.location}</span>
                        </div>
                        <Badge variant="secondary">{internship.type}</Badge>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleSaveInternship(internship.id)}
                      className="hover-lift"
                    >
                      {internship.isSaved ? (
                        <BookmarkCheck className="w-5 h-5 text-primary" />
                      ) : (
                        <Bookmark className="w-5 h-5" />
                      )}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{internship.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {internship.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <DollarSign className="w-4 h-4" />
                        <span>{internship.stipend}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{internship.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>Apply by {new Date(internship.deadline).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Star className="w-4 h-4" />
                        <span>{internship.popularity}</span>
                      </div>
                      <Button className="btn-gradient">Apply Now</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredInternships.length === 0 && (
              <Card className="card-elevated text-center p-8">
                <Search className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No internships found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your filters or search terms to find more opportunities.
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;