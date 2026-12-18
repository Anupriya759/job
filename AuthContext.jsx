import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const DEMO_USERS = {
  seeker: {
    id: 'user-seeker-1',
    name: 'Roshni Sharma',
    email: 'roshni.sharma@example.com',
    role: 'seeker',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    headline: 'Frontend Developer | React & UI Architecture Enthusiast',
    location: 'San Francisco, CA',
    phone: '+1 (555) 234-5678',
    bio: 'Frontend developer with 3.5 years of experience architecting modular React component libraries, optimizing web performance, and integrating modern REST/GraphQL APIs.',
    experienceYears: 3.5,
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'SQL', 'Python', 'Git', 'REST APIs'],
    targetSalary: '$140,000 - $180,000',
    preferredWorkMode: 'Remote or Hybrid',
    github: 'https://github.com/roshni-sharma-dev',
    linkedin: 'https://linkedin.com/in/roshni-sharma',
    website: 'https://roshnisharma.dev',
    profileCompletion: 85
  },
  recruiter: {
    id: 'user-recruiter-1',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@google.com',
    role: 'recruiter',
    company: 'Google',
    companyId: 'comp-google',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    headline: 'Staff Technical Recruiter @ Google',
    location: 'Mountain View, CA',
    verified: true,
    hiringRoles: ['Senior Frontend Engineer', 'React Native Mobile Developer', 'AI Cloud Architect'],
    profileCompletion: 95
  },
  admin: {
    id: 'user-admin-1',
    name: 'Alex Reed',
    email: 'alex.admin@careerbridge.ai',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    headline: 'System Administrator & Trust & Safety Lead',
    location: 'Global / Head Office',
    verified: true,
    profileCompletion: 100
  }
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('careerbridge_auth_user');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return DEMO_USERS.seeker;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('careerbridge_is_authenticated') !== 'false';
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('careerbridge_auth_user', JSON.stringify(currentUser));
    }
    localStorage.setItem('careerbridge_is_authenticated', isAuthenticated ? 'true' : 'false');
  }, [currentUser, isAuthenticated]);

  const switchRole = (role) => {
    if (DEMO_USERS[role]) {
      const user = DEMO_USERS[role];
      setCurrentUser(user);
      setIsAuthenticated(true);
      return user;
    }
  };

  const login = (email, password, role = 'seeker') => {
    const user = {
      ...DEMO_USERS[role] || DEMO_USERS.seeker,
      email: email || (DEMO_USERS[role] ? DEMO_USERS[role].email : 'user@example.com')
    };
    setCurrentUser(user);
    setIsAuthenticated(true);
    return user;
  };

  const signup = ({ name, email, role, company }) => {
    const newUser = {
      id: 'user-' + Date.now(),
      name: name || 'New User',
      email: email || 'user@example.com',
      role: role || 'seeker',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      company: company || (role === 'recruiter' ? 'Acme Corp' : undefined),
      headline: role === 'recruiter' ? `Recruiter @ ${company || 'Acme Corp'}` : 'Software Professional',
      skills: ['React', 'JavaScript', 'HTML/CSS'],
      profileCompletion: 70
    };
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    return newUser;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateProfile = (updatedFields) => {
    setCurrentUser(prev => ({
      ...prev,
      ...updatedFields
    }));
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      userRole: currentUser?.role || 'seeker',
      isAuthenticated,
      switchRole,
      login,
      signup,
      logout,
      updateProfile,
      DEMO_USERS
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
