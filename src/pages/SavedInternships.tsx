import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  Search, 
  BookmarkCheck, 
  Trash2, 
  MapPin, 
  DollarSign, 
  Calendar, 
  Clock,
  Building,
  ExternalLink,
  Filter,
  SortAsc
} from 'lucide-react';

interface SavedInternship {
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
  savedDate: string;
  status: 'Applied' | 'Saved' | 'Interested';
}

// Mock saved internships data
const mockSavedInternships: SavedInternship[] = [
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
    savedDate: '2024-01-01',
    status: 'Applied',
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
    savedDate: '2024-01-02',
    status: 'Saved',
  },
  {
    id: '3',
    title: 'UX Design Intern',
    company: 'DesignStudio',
    location: 'Los Angeles, CA',
    type: 'On-site',
    stipend: '$1,600/month',
    duration: '6 months',
    deadline: '2024-01-30',
    description: 'Create user-centered designs for mobile and web applications, conduct user research.',
    skills: ['Figma', 'User Research', 'Prototyping', 'UI Design'],
    savedDate: '2024-01-03',
    status: 'Interested',
  },
];

const SavedInternships = () => {
  const { toast } = useToast();
  const [internships, setInternships] = useState<SavedInternship[]>(mockSavedInternships);
  const [filteredInternships, setFilteredInternships] = useState<SavedInternship[]>(mockSavedInternships);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all-statuses');
  const [sortBy, setSortBy] = useState('savedDate');

  const filterAndSort = () => {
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

    // Status filter
    if (statusFilter && statusFilter !== 'all-statuses') {
      filtered = filtered.filter(internship => internship.status === statusFilter);
    }

    // Sort
    switch (sortBy) {
      case 'savedDate':
        filtered.sort((a, b) => new Date(b.savedDate).getTime() - new Date(a.savedDate).getTime());
        break;
      case 'deadline':
        filtered.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
        break;
      case 'company':
        filtered.sort((a, b) => a.company.localeCompare(b.company));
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

  useEffect(() => {
    filterAndSort();
  }, [searchTerm, statusFilter, sortBy, internships]);

  const removeInternship = (id: string) => {
    const internship = internships.find(i => i.id === id);
    setInternships(prev => prev.filter(i => i.id !== id));
    
    toast({
      title: "Removed from saved",
      description: `${internship?.title} has been removed from your saved internships`,
    });
  };

  const updateStatus = (id: string, newStatus: SavedInternship['status']) => {
    setInternships(prev => 
      prev.map(internship => 
        internship.id === id ? { ...internship, status: newStatus } : internship
      )
    );

    const internship = internships.find(i => i.id === id);
    toast({
      title: "Status updated",
      description: `${internship?.title} status updated to ${newStatus}`,
    });
  };

  const getStatusColor = (status: SavedInternship['status']) => {
    switch (status) {
      case 'Applied':
        return 'bg-success/10 text-success border-success/20';
      case 'Interested':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  if (internships.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gradient-primary mb-2">Saved Internships</h1>
          <p className="text-muted-foreground">Your bookmarked opportunities</p>
        </div>

        <Card className="card-elevated text-center p-8">
          <div className="mb-6">
            <BookmarkCheck className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-2">No Saved Internships Yet</h2>
            <p className="text-muted-foreground">
              Start exploring internships and save the ones that interest you!
            </p>
          </div>
          <Button className="btn-gradient" onClick={() => window.location.href = '/dashboard'}>
            Browse Internships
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
          <h1 className="text-3xl font-bold text-gradient-primary">Saved Internships</h1>
          <p className="text-muted-foreground">
            Manage your bookmarked opportunities ({internships.length} saved)
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card className="card-elevated">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search saved internships..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 input-focus"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div className="w-full lg:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-statuses">All statuses</SelectItem>
                  <SelectItem value="Saved">Saved</SelectItem>
                  <SelectItem value="Interested">Interested</SelectItem>
                  <SelectItem value="Applied">Applied</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <div className="w-full lg:w-48">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="savedDate">Date Saved</SelectItem>
                  <SelectItem value="deadline">Deadline</SelectItem>
                  <SelectItem value="company">Company</SelectItem>
                  <SelectItem value="stipend">Stipend</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Internships List */}
      <div className="space-y-4">
        {filteredInternships.map((internship) => (
          <Card key={internship.id} className="card-interactive">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <CardTitle className="text-xl">{internship.title}</CardTitle>
                    <Badge className={getStatusColor(internship.status)}>
                      {internship.status}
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
                <div className="flex items-center space-x-2">
                  <Select
                    value={internship.status}
                    onValueChange={(value) => updateStatus(internship.id, value as SavedInternship['status'])}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Saved">Saved</SelectItem>
                      <SelectItem value="Interested">Interested</SelectItem>
                      <SelectItem value="Applied">Applied</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeInternship(internship.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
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
                  <div className="flex items-center space-x-1">
                    <BookmarkCheck className="w-4 h-4" />
                    <span>Saved {new Date(internship.savedDate).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" className="hover-lift">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                  {internship.status !== 'Applied' && (
                    <Button className="btn-gradient">Apply Now</Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredInternships.length === 0 && internships.length > 0 && (
          <Card className="card-elevated text-center p-8">
            <Search className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No internships found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default SavedInternships;