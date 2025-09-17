import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  MapPin,
  Calendar,
  DollarSign,
  Building,
  Users,
  Clock,
  TrendingUp,
  X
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
  requirements: string[];
  skills: string[];
  applications: number;
  views: number;
  status: 'Draft' | 'Active' | 'Paused' | 'Closed';
  postedDate: string;
}

// Mock data
const mockInternships: Internship[] = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    type: 'Hybrid',
    stipend: '$2,000/month',
    duration: '3 months',
    deadline: '2024-01-25',
    description: 'Work on cutting-edge web applications using React, TypeScript, and modern frontend technologies.',
    requirements: ['Currently enrolled in Computer Science or related field', 'GPA 3.0 or higher', 'Available for full-time internship'],
    skills: ['React', 'TypeScript', 'CSS', 'JavaScript'],
    applications: 45,
    views: 234,
    status: 'Active',
    postedDate: '2024-01-10',
  },
  {
    id: '2',
    title: 'Data Science Intern',
    company: 'DataAnalytics Inc',
    location: 'New York, NY',
    type: 'Remote',
    stipend: '$2,500/month',
    duration: '4 months',
    deadline: '2024-01-30',
    description: 'Analyze large datasets and build predictive models using Python and machine learning frameworks.',
    requirements: ['Statistics or Data Science background', 'Python programming experience', 'Familiar with ML libraries'],
    skills: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
    applications: 38,
    views: 189,
    status: 'Active',
    postedDate: '2024-01-08',
  },
];

const AdminInternships = () => {
  const { toast } = useToast();
  const [internships, setInternships] = useState<Internship[]>(mockInternships);
  const [filteredInternships, setFilteredInternships] = useState<Internship[]>(mockInternships);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all-statuses');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingInternship, setEditingInternship] = useState<Internship | null>(null);
  const [newSkill, setNewSkill] = useState('');
  const [newRequirement, setNewRequirement] = useState('');

  const [formData, setFormData] = useState<Omit<Internship, 'id' | 'applications' | 'views' | 'postedDate'>>({
    title: '',
    company: '',
    location: '',
    type: 'On-site',
    stipend: '',
    duration: '',
    deadline: '',
    description: '',
    requirements: [],
    skills: [],
    status: 'Draft',
  });

  const filterInternships = () => {
    let filtered = [...internships];

    if (searchTerm) {
      filtered = filtered.filter(
        (internship) =>
          internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          internship.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (statusFilter && statusFilter !== 'all-statuses') {
      filtered = filtered.filter(internship => internship.status === statusFilter);
    }

    setFilteredInternships(filtered);
  };

  useEffect(() => {
    filterInternships();
  }, [searchTerm, statusFilter, internships]);

  const resetForm = () => {
    setFormData({
      title: '',
      company: '',
      location: '',
      type: 'On-site',
      stipend: '',
      duration: '',
      deadline: '',
      description: '',
      requirements: [],
      skills: [],
      status: 'Draft',
    });
    setEditingInternship(null);
    setNewSkill('');
    setNewRequirement('');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingInternship) {
        // Update existing internship
        setInternships(prev => 
          prev.map(internship => 
            internship.id === editingInternship.id 
              ? { ...formData, id: editingInternship.id, applications: internship.applications, views: internship.views, postedDate: internship.postedDate }
              : internship
          )
        );
        toast({
          title: "Internship Updated",
          description: `${formData.title} has been updated successfully.`,
        });
      } else {
        // Create new internship
        const newInternship: Internship = {
          ...formData,
          id: Date.now().toString(),
          applications: 0,
          views: 0,
          postedDate: new Date().toISOString().split('T')[0],
        };
        setInternships(prev => [...prev, newInternship]);
        toast({
          title: "Internship Created",
          description: `${formData.title} has been posted successfully.`,
        });
      }

      resetForm();
      setIsFormOpen(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save internship. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (internship: Internship) => {
    setFormData({
      title: internship.title,
      company: internship.company,
      location: internship.location,
      type: internship.type,
      stipend: internship.stipend,
      duration: internship.duration,
      deadline: internship.deadline,
      description: internship.description,
      requirements: internship.requirements,
      skills: internship.skills,
      status: internship.status,
    });
    setEditingInternship(internship);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    const internship = internships.find(i => i.id === id);
    setInternships(prev => prev.filter(i => i.id !== id));
    toast({
      title: "Internship Deleted",
      description: `${internship?.title} has been removed.`,
    });
  };

  const updateStatus = (id: string, newStatus: Internship['status']) => {
    setInternships(prev => 
      prev.map(internship => 
        internship.id === id ? { ...internship, status: newStatus } : internship
      )
    );
    
    const internship = internships.find(i => i.id === id);
    toast({
      title: "Status Updated",
      description: `${internship?.title} status changed to ${newStatus}.`,
    });
  };

  const addSkill = () => {
    if (newSkill && !formData.skills.includes(newSkill)) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
  };

  const addRequirement = () => {
    if (newRequirement && !formData.requirements.includes(newRequirement)) {
      setFormData(prev => ({ ...prev, requirements: [...prev.requirements, newRequirement] }));
      setNewRequirement('');
    }
  };

  const removeRequirement = (requirement: string) => {
    setFormData(prev => ({ ...prev, requirements: prev.requirements.filter(r => r !== requirement) }));
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getStatusColor = (status: Internship['status']) => {
    switch (status) {
      case 'Active':
        return 'bg-success/10 text-success border-success/20';
      case 'Paused':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'Closed':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-muted-foreground border-muted';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gradient-secondary">Internship Management</h1>
          <p className="text-muted-foreground">
            Create, edit, and manage internship postings ({internships.length} total)
          </p>
        </div>
        <Button 
          onClick={() => { resetForm(); setIsFormOpen(true); }}
          className="btn-gradient w-fit"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Internship
        </Button>
      </div>

      {/* Filters */}
      <Card className="card-elevated">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search internships..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 input-focus"
                />
              </div>
            </div>
            <div className="w-full lg:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-statuses">All statuses</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Paused">Paused</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Internships List */}
      <div className="space-y-4">
        {filteredInternships.map((internship) => (
          <Card key={internship.id} className="card-elevated">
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
                    onValueChange={(value) => updateStatus(internship.id, value as Internship['status'])}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Paused">Paused</SelectItem>
                      <SelectItem value="Closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="ghost" size="sm" onClick={() => handleEdit(internship)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleDelete(internship.id)}
                    className="text-destructive hover:text-destructive"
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

              <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 text-sm">
                <div className="flex items-center space-x-1">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span>{internship.stipend}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>{internship.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>{new Date(internship.deadline).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>{internship.applications} applications</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Eye className="w-4 h-4 text-muted-foreground" />
                  <span>{internship.views} views</span>
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  <span>Posted {new Date(internship.postedDate).toLocaleDateString()}</span>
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
              {internships.length === 0 
                ? "Start by creating your first internship posting."
                : "Try adjusting your search or filter criteria."
              }
            </p>
          </Card>
        )}
      </div>

      {/* Form Modal/Overlay */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>
                    {editingInternship ? 'Edit Internship' : 'Create New Internship'}
                  </CardTitle>
                  <CardDescription>
                    {editingInternship ? 'Update internship details' : 'Fill in the details for the new internship posting'}
                  </CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setIsFormOpen(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Job Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      className="input-focus"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company *</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="input-focus"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className="input-focus"
                      placeholder="City, State or Remote"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Work Type *</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(value) => handleInputChange('type', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Remote">Remote</SelectItem>
                        <SelectItem value="On-site">On-site</SelectItem>
                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stipend">Stipend *</Label>
                    <Input
                      id="stipend"
                      value={formData.stipend}
                      onChange={(e) => handleInputChange('stipend', e.target.value)}
                      className="input-focus"
                      placeholder="$2,000/month"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration *</Label>
                    <Input
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className="input-focus"
                      placeholder="3 months"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Application Deadline *</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={formData.deadline}
                      onChange={(e) => handleInputChange('deadline', e.target.value)}
                      className="input-focus"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) => handleInputChange('status', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Draft">Draft</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Paused">Paused</SelectItem>
                        <SelectItem value="Closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Job Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="input-focus min-h-[120px]"
                    placeholder="Describe the internship role, responsibilities, and what the student will learn..."
                    required
                  />
                </div>

                {/* Skills */}
                <div className="space-y-2">
                  <Label>Required Skills</Label>
                  <div className="flex space-x-2">
                    <Input
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="Add a skill..."
                      className="input-focus"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    />
                    <Button type="button" onClick={addSkill} variant="outline">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  {formData.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.skills.map((skill) => (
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
                  )}
                </div>

                {/* Requirements */}
                <div className="space-y-2">
                  <Label>Requirements</Label>
                  <div className="flex space-x-2">
                    <Input
                      value={newRequirement}
                      onChange={(e) => setNewRequirement(e.target.value)}
                      placeholder="Add a requirement..."
                      className="input-focus"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addRequirement())}
                    />
                    <Button type="button" onClick={addRequirement} variant="outline">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  {formData.requirements.length > 0 && (
                    <div className="space-y-2 mt-2">
                      {formData.requirements.map((requirement, index) => (
                        <div key={index} className="flex items-center space-x-2 p-2 bg-muted rounded">
                          <span className="flex-1 text-sm">{requirement}</span>
                          <button
                            type="button"
                            onClick={() => removeRequirement(requirement)}
                            className="text-destructive hover:text-destructive/80"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Form Actions */}
                <div className="flex justify-end space-x-4 pt-6 border-t">
                  <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="btn-gradient">
                    {editingInternship ? 'Update Internship' : 'Create Internship'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminInternships;