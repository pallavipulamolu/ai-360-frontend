import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useToast } from '@/hooks/use-toast';
import { 
  HelpCircle, 
  MessageCircle, 
  Book, 
  Video, 
  Mail, 
  Phone,
  Search,
  User,
  Briefcase,
  Filter,
  BookmarkCheck,
  TrendingUp,
  Shield,
  Clock
} from 'lucide-react';

const faqData = [
  {
    category: 'Getting Started',
    icon: User,
    questions: [
      {
        question: 'How do I complete my profile?',
        answer: 'Go to the Profile section and fill in all required fields including education, skills, projects, interests, and preferences. Upload your resume for better recommendations. A complete profile increases your match accuracy by up to 90%.',
      },
      {
        question: 'Why are my recommendations not showing?',
        answer: 'Recommendations appear after you complete your profile. Our AI needs your education details, skills, and preferences to generate personalized matches. If your profile is complete and you still don\'t see recommendations, try refreshing the page or contact support.',
      },
      {
        question: 'How does the AI recommendation system work?',
        answer: 'Our AI uses content-based filtering (matching your skills and interests), collaborative filtering (based on similar students\' choices), and hybrid approaches to recommend the most relevant internships for you.',
      },
    ],
  },
  {
    category: 'Using the Platform',
    icon: Briefcase,
    questions: [
      {
        question: 'How do I apply for internships?',
        answer: 'Click "Apply Now" on any internship card. You\'ll be redirected to the company\'s application portal. Make sure your profile is complete and your resume is uploaded before applying.',
      },
      {
        question: 'Can I save internships for later?',
        answer: 'Yes! Click the bookmark icon on any internship card to save it. You can view all saved internships in the "Saved Internships" section and organize them by status (Saved, Interested, Applied).',
      },
      {
        question: 'How do I use filters to find specific internships?',
        answer: 'Use the filters panel on the left side of the dashboard. You can filter by location, work type (remote/on-site/hybrid), and sort by relevance, popularity, deadline, or stipend.',
      },
    ],
  },
  {
    category: 'Account & Profile',
    icon: Shield,
    questions: [
      {
        question: 'How do I update my profile information?',
        answer: 'Go to the Profile section and edit any field. Remember to save your changes. Updated information will improve your recommendation accuracy within 24 hours.',
      },
      {
        question: 'Can I change my email address?',
        answer: 'Currently, email addresses cannot be changed directly. Please contact support if you need to update your email address.',
      },
      {
        question: 'How do I delete my account?',
        answer: 'You can request account deletion by contacting our support team. All your data will be permanently removed within 30 days of the request.',
      },
    ],
  },
  {
    category: 'Technical Issues',
    icon: TrendingUp,
    questions: [
      {
        question: 'The website is loading slowly. What should I do?',
        answer: 'Try refreshing the page, clearing your browser cache, or using a different browser. If the issue persists, it might be due to high traffic. Please try again in a few minutes.',
      },
      {
        question: 'I can\'t upload my resume. What formats are supported?',
        answer: 'We support PDF, DOC, and DOCX files up to 5MB in size. Make sure your file meets these requirements. If you continue having issues, try converting your resume to PDF format.',
      },
      {
        question: 'How do I report a bug or technical issue?',
        answer: 'Use the contact form below or email us directly. Please include details about what you were doing when the issue occurred, your browser type, and any error messages you saw.',
      },
    ],
  },
];

const supportChannels = [
  {
    title: 'AI Chatbot',
    description: 'Get instant answers to common questions',
    icon: MessageCircle,
    action: 'Chat Now',
    available: '24/7',
    color: 'bg-primary',
  },
  {
    title: 'Email Support',
    description: 'Send us a detailed message',
    icon: Mail,
    action: 'Send Email',
    available: 'Response within 24 hours',
    color: 'bg-secondary',
  },
  {
    title: 'Knowledge Base',
    description: 'Browse our comprehensive guides',
    icon: Book,
    action: 'Browse Articles',
    available: 'Always available',
    color: 'bg-accent',
  },
  {
    title: 'Video Tutorials',
    description: 'Watch step-by-step guides',
    icon: Video,
    action: 'Watch Videos',
    available: 'New videos weekly',
    color: 'bg-success',
  },
];

const Help = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredFAQ = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => 
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.questions.length > 0);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });
      
      setContactForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gradient-primary mb-2">Help & Support</h1>
        <p className="text-muted-foreground text-lg">
          Get the help you need to make the most of your internship search
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {supportChannels.map((channel) => (
          <Card key={channel.title} className="card-interactive text-center">
            <CardContent className="p-6">
              <div className={`w-12 h-12 rounded-lg ${channel.color} flex items-center justify-center mx-auto mb-4`}>
                <channel.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">{channel.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{channel.description}</p>
              <Badge variant="outline" className="text-xs mb-3">
                {channel.available}
              </Badge>
              <Button className="w-full btn-ghost-primary" size="sm">
                {channel.action}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FAQ Section */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <HelpCircle className="w-5 h-5" />
                <span>Frequently Asked Questions</span>
              </CardTitle>
              <CardDescription>
                Find quick answers to common questions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search FAQ */}
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search FAQ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 input-focus"
                />
              </div>

              {/* FAQ Accordions */}
              <div className="space-y-4">
                {filteredFAQ.map((category) => (
                  <div key={category.category}>
                    <div className="flex items-center space-x-2 mb-3">
                      <category.icon className="w-5 h-5 text-primary" />
                      <h3 className="font-semibold text-lg">{category.category}</h3>
                      <Badge variant="outline" className="text-xs">
                        {category.questions.length} questions
                      </Badge>
                    </div>
                    
                    <Accordion type="single" collapsible className="space-y-2">
                      {category.questions.map((faq, index) => (
                        <AccordionItem 
                          key={index} 
                          value={`${category.category}-${index}`}
                          className="border rounded-lg px-4"
                        >
                          <AccordionTrigger className="hover:no-underline">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                ))}
              </div>

              {filteredFAQ.length === 0 && searchQuery && (
                <div className="text-center py-8">
                  <Search className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No results found</h3>
                  <p className="text-muted-foreground">
                    Try different keywords or contact support for help.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="space-y-6">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="w-5 h-5" />
                <span>Contact Support</span>
              </CardTitle>
              <CardDescription>
                Can't find what you're looking for? Send us a message.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <Input
                    value={contactForm.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="input-focus"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="input-focus"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Subject</label>
                  <Input
                    value={contactForm.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    className="input-focus"
                    placeholder="Brief description of your issue"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea
                    value={contactForm.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className="input-focus min-h-[120px]"
                    placeholder="Please provide as much detail as possible..."
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-gradient"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Support Info */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Support Hours</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span>AI Chatbot</span>
                <Badge variant="secondary">24/7</Badge>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span>Email Support</span>
                <span className="text-sm text-muted-foreground">Mon-Fri, 9AM-6PM</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span>Response Time</span>
                <Badge variant="outline">Within 24 hours</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Tips */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle>💡 Quick Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <User className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p>Complete your profile to get better recommendations</p>
              </div>
              <div className="flex items-start space-x-2">
                <BookmarkCheck className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p>Save interesting internships to apply later</p>
              </div>
              <div className="flex items-start space-x-2">
                <Filter className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p>Use filters to narrow down your search</p>
              </div>
              <div className="flex items-start space-x-2">
                <MessageCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p>Try the AI chatbot for instant help</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Help;