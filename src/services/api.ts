const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

// API response types
interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'admin';
  profile_complete: boolean;
  phone?: string;
  location?: string;
  bio?: string;
  github_url?: string;
  linkedin_url?: string;
  codechef_url?: string;
  leetcode_url?: string;
  hackerrank_url?: string;
  portfolio_url?: string;
  interests: string[];
  domains: string[];
  work_areas: string[];
  preferred_locations: string[];
  work_type?: string;
  skills: string[];
  projects: Array<{
    id: string;
    title: string;
    description: string;
    technologies: string[];
    link?: string;
  }>;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at?: string;
  last_login?: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  email: string;
  name: string;
  password: string;
  role?: 'student' | 'admin';
}

interface TokenResponse {
  access_token: string;
  token_type: string;
}

interface ProfileCompletionRequest {
  phone?: string;
  location?: string;
  bio?: string;
  github_url?: string;
  linkedin_url?: string;
  codechef_url?: string;
  leetcode_url?: string;
  hackerrank_url?: string;
  portfolio_url?: string;
  interests: string[];
  domains: string[];
  work_areas: string[];
  preferred_locations: string[];
  work_type?: string;
  skills: string[];
  projects: Array<{
    id: string;
    title: string;
    description: string;
    technologies: string[];
    link?: string;
  }>;
}

// Data extraction types
interface GitHubRepo {
  name: string;
  description?: string;
  html_url: string;
  live_link?: string;
  stargazers_count: number;
  forks_count: number;
  language?: string;
  topics: string[];
}

interface LinkedInProfile {
  bio?: string;
  certifications: string[];
  achievements: string[];
}

interface CodeChefStats {
  handle: string;
  rating?: number;
  stars?: string;
  highest_rating?: number;
  global_rank?: number;
  country_rank?: number;
  solved_count?: number;
  certificates: string[];
}

interface LeetCodeStats {
  username: string;
  total_solved?: number;
  easy_solved?: number;
  medium_solved?: number;
  hard_solved?: number;
  ranking?: number;
  acceptance_rate?: number;
  contest_ranking?: number;
  total_submissions?: number;
  current_streak?: number;
  longest_streak?: number;
}

interface HackerRankStats {
  username: string;
  total_solved?: number;
  ranking?: number;
  contest_ranking?: number;
  badges: string[];
  skills: string[];
  current_streak?: number;
  longest_streak?: number;
  contests_participated?: number;
  total_score?: number;
}

interface ExtractRequest {
  linkedin_url?: string;
  github_url?: string;
  codechef_url?: string;
  leetcode_url?: string;
  hackerrank_url?: string;
}

interface ExtractResponse {
  linkedin?: LinkedInProfile;
  github_repos: GitHubRepo[];
  codechef?: CodeChefStats;
  leetcode?: LeetCodeStats;
  hackerrank?: HackerRankStats;
  extracted_at: string;
}

// Helper function to get auth headers
const getAuthHeaders = (): HeadersInit => {
  const token = localStorage.getItem('access_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Helper function to handle API responses
const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Authentication API calls
export const authApi = {
  // Register a new user
  register: async (userData: RegisterRequest): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return handleResponse<User>(response);
  },

  // Login user
  login: async (credentials: LoginRequest): Promise<TokenResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return handleResponse<TokenResponse>(response);
  },

  // Get current user info
  getCurrentUser: async (): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse<User>(response);
  },

  // Verify token
  verifyToken: async (): Promise<{ valid: boolean; user: Partial<User> }> => {
    const response = await fetch(`${API_BASE_URL}/auth/verify-token`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse<{ valid: boolean; user: Partial<User> }>(response);
  },

  // Logout (client-side only)
  logout: async (): Promise<{ message: string }> => {
    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return handleResponse<{ message: string }>(response);
  },
};

// User API calls
export const userApi = {
  // Get current user profile
  getProfile: async (): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users/me`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse<User>(response);
  },

  // Update user profile
  updateProfile: async (userData: Partial<User>): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users/me`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(userData),
    });
    return handleResponse<User>(response);
  },

  // Complete profile
  completeProfile: async (profileData: ProfileCompletionRequest): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/users/me/complete-profile`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(profileData),
    });
    return handleResponse<User>(response);
  },

  // Get profile completion status
  getProfileStatus: async (): Promise<{
    profile_complete: boolean;
    completion_percentage: number;
  }> => {
    const response = await fetch(`${API_BASE_URL}/users/me/profile-status`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse<{
      profile_complete: boolean;
      completion_percentage: number;
    }>(response);
  },
};

// Data extraction API calls
export const dataExtractionApi = {
  // Extract all profile data
  extractAll: async (request: ExtractRequest): Promise<ExtractResponse> => {
    const response = await fetch(`${API_BASE_URL}/data-extraction/extract`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(request),
    });
    return handleResponse<ExtractResponse>(response);
  },

  // Extract GitHub data only
  extractGitHub: async (github_url: string): Promise<{ github_url: string; repositories: GitHubRepo[]; total_repos: number }> => {
    const response = await fetch(`${API_BASE_URL}/data-extraction/extract-github`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ github_url }),
    });
    return handleResponse<{ github_url: string; repositories: GitHubRepo[]; total_repos: number }>(response);
  },

  // Extract CodeChef data only
  extractCodeChef: async (codechef_url: string): Promise<{ codechef_url: string; stats: CodeChefStats }> => {
    const response = await fetch(`${API_BASE_URL}/data-extraction/extract-codechef`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ codechef_url }),
    });
    return handleResponse<{ codechef_url: string; stats: CodeChefStats }>(response);
  },

  // Extract LinkedIn data only
  extractLinkedIn: async (linkedin_url: string): Promise<{ linkedin_url: string; profile: LinkedInProfile }> => {
    const response = await fetch(`${API_BASE_URL}/data-extraction/extract-linkedin`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ linkedin_url }),
    });
    return handleResponse<{ linkedin_url: string; profile: LinkedInProfile }>(response);
  },

  // Extract LeetCode data only
  extractLeetCode: async (leetcode_url: string): Promise<{ leetcode_url: string; stats: LeetCodeStats }> => {
    const response = await fetch(`${API_BASE_URL}/data-extraction/extract-leetcode`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ leetcode_url }),
    });
    return handleResponse<{ leetcode_url: string; stats: LeetCodeStats }>(response);
  },

  // Extract HackerRank data only
  extractHackerRank: async (hackerrank_url: string): Promise<{ hackerrank_url: string; stats: HackerRankStats }> => {
    const response = await fetch(`${API_BASE_URL}/data-extraction/extract-hackerrank`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ hackerrank_url }),
    });
    return handleResponse<{ hackerrank_url: string; stats: HackerRankStats }>(response);
  },

  // Health check
  healthCheck: async (): Promise<{ status: string; service: string; available_extractors: string[] }> => {
    const response = await fetch(`${API_BASE_URL}/data-extraction/health`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse<{ status: string; service: string; available_extractors: string[] }>(response);
  },
};

// Token management
export const tokenManager = {
  // Store token in localStorage
  setToken: (token: string): void => {
    localStorage.setItem('access_token', token);
  },

  // Get token from localStorage
  getToken: (): string | null => {
    return localStorage.getItem('access_token');
  },

  // Remove token from localStorage
  removeToken: (): void => {
    localStorage.removeItem('access_token');
  },

  // Check if token exists
  hasToken: (): boolean => {
    return !!localStorage.getItem('access_token');
  },
};

export type { 
  User, 
  LoginRequest, 
  RegisterRequest, 
  ProfileCompletionRequest,
  GitHubRepo,
  LinkedInProfile,
  CodeChefStats,
  LeetCodeStats,
  HackerRankStats,
  ExtractRequest,
  ExtractResponse
};
