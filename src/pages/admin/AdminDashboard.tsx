import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Briefcase, 
  TrendingUp, 
  Star, 
  Calendar,
  MapPin,
  Building,
  Eye,
  UserPlus,
  BriefcaseIcon,
  Activity,
  Clock
} from 'lucide-react';

// Mock data - TODO: Replace with actual API calls
const dashboardStats = {
  totalStudents: 2847,
  activeInternships: 156,
  totalApplications: 1892,
  averageMatchScore: 87,
  monthlyGrowth: {
    students: 12.5,
    internships: 8.3,
    applications: 15.7,
  },
};

const recentActivities = [
  {
    id: '1',
    type: 'student_joined',
    message: 'New student Sarah Johnson joined the platform',
    timestamp: '2 minutes ago',
    icon: UserPlus,
    color: 'text-success',
  },
  {
    id: '2',
    type: 'internship_posted',
    message: 'TechCorp posted a new Frontend Developer internship',
    timestamp: '15 minutes ago',
    icon: BriefcaseIcon,
    color: 'text-primary',
  },
  {
    id: '3',
    type: 'application_submitted',
    message: '5 new applications submitted in the last hour',
    timestamp: '1 hour ago',
    icon: Activity,
    color: 'text-accent',
  },
  {
    id: '4',
    type: 'profile_completed',
    message: 'Mike Chen completed his profile',
    timestamp: '2 hours ago',
    icon: Users,
    color: 'text-secondary',
  },
];

const topInternships = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'TechCorp',
    applications: 45,
    views: 234,
    location: 'San Francisco, CA',
    postedDate: '2024-01-10',
    deadline: '2024-01-25',
    status: 'Active',
  },
  {
    id: '2',
    title: 'Data Science Intern',
    company: 'DataAnalytics Inc',
    applications: 38,
    views: 189,
    location: 'New York, NY',
    postedDate: '2024-01-08',
    deadline: '2024-01-30',
    status: 'Active',
  },
  {
    id: '3',
    title: 'UX Design Intern',
    company: 'DesignStudio',
    applications: 32,
    views: 156,
    location: 'Los Angeles, CA',
    postedDate: '2024-01-12',
    deadline: '2024-02-01',
    status: 'Active',
  },
];

const AdminDashboard = () => {
  const [timeRange, setTimeRange] = useState('7d');

  const StatCard = ({ 
    title, 
    value, 
    change, 
    icon: Icon, 
    description,
    color = "text-primary"
  }: {
    title: string;
    value: string | number;
    change?: number;
    icon: any;
    description: string;
    color?: string;
  }) => (
    <Card className="card-elevated">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10`}>
            <Icon className={`w-6 h-6 ${color}`} />
          </div>
          {change !== undefined && (
            <Badge 
              variant={change >= 0 ? "default" : "destructive"}
              className="text-xs"
            >
              {change >= 0 ? '+' : ''}{change}%
            </Badge>
          )}
        </div>
        <div>
          <p className="text-2xl font-bold mb-1">{value.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gradient-secondary">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor platform activity and manage the internship ecosystem
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={dashboardStats.totalStudents}
          change={dashboardStats.monthlyGrowth.students}
          icon={Users}
          description="Registered students"
          color="text-primary"
        />
        <StatCard
          title="Active Internships"
          value={dashboardStats.activeInternships}
          change={dashboardStats.monthlyGrowth.internships}
          icon={Briefcase}
          description="Currently posted"
          color="text-secondary"
        />
        <StatCard
          title="Total Applications"
          value={dashboardStats.totalApplications}
          change={dashboardStats.monthlyGrowth.applications}
          icon={TrendingUp}
          description="Applications submitted"
          color="text-accent"
        />
        <StatCard
          title="Avg Match Score"
          value={`${dashboardStats.averageMatchScore}%`}
          icon={Star}
          description="AI recommendation accuracy"
          color="text-success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="w-5 h-5" />
                <span>Recent Activity</span>
              </CardTitle>
              <CardDescription>
                Real-time platform activity and updates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className={`p-2 rounded-full bg-muted`}>
                      <activity.icon className={`w-4 h-4 ${activity.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <Button variant="outline" className="w-full">
                  View All Activity
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Common administrative tasks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full btn-gradient" onClick={() => window.location.href = '/admin/internships'}>
                <Briefcase className="w-4 h-4 mr-2" />
                Add New Internship
              </Button>
              <Button variant="outline" className="w-full">
                <Users className="w-4 h-4 mr-2" />
                View All Students
              </Button>
              <Button variant="outline" className="w-full">
                <TrendingUp className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
              <Button variant="outline" className="w-full">
                <Star className="w-4 h-4 mr-2" />
                AI Model Status
              </Button>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">API Status</span>
                <Badge className="bg-success/10 text-success">Operational</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">AI Engine</span>
                <Badge className="bg-success/10 text-success">Running</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Database</span>
                <Badge className="bg-success/10 text-success">Healthy</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Last Backup</span>
                <span className="text-xs text-muted-foreground">2 hours ago</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Top Performing Internships */}
      <Card className="card-elevated">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>Top Performing Internships</span>
          </CardTitle>
          <CardDescription>
            Most popular internships by applications and views
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topInternships.map((internship, index) => (
              <div key={internship.id} className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-gradient-primary text-white rounded-full text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-medium">{internship.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Building className="w-3 h-3" />
                        <span>{internship.company}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3" />
                        <span>{internship.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>Deadline: {new Date(internship.deadline).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="text-center">
                    <div className="font-medium">{internship.applications}</div>
                    <div className="text-muted-foreground">Applications</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium">{internship.views}</div>
                    <div className="text-muted-foreground">Views</div>
                  </div>
                  <Badge variant="outline" className="bg-success/10 text-success">
                    {internship.status}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t">
            <Button variant="outline" className="w-full">
              View All Internships
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;