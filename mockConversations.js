export const mockConversations = [
  {
    id: 'conv-1',
    participant: {
      id: 'rec-google-1',
      name: 'Sarah Jenkins',
      role: 'Staff Technical Recruiter',
      company: 'Google',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      status: 'online',
      verified: true
    },
    jobId: 'job-1',
    jobTitle: 'Senior Frontend Engineer',
    unreadCount: 1,
    lastMessageTimestamp: '10:45 AM',
    messages: [
      {
        id: 'm1',
        sender: 'Sarah Jenkins',
        senderId: 'rec-google-1',
        isRecruiter: true,
        text: 'Hi Roshni! I reviewed your profile and recent React open-source projects. Your expertise in UI performance is impressive.',
        timestamp: '10:30 AM',
        status: 'read'
      },
      {
        id: 'm2',
        sender: 'Roshni Sharma',
        senderId: 'cand-1',
        isRecruiter: false,
        text: 'Thank you Sarah! I am very excited about the Senior Frontend Engineer opening at Google. I have spent the last few years optimizing large-scale React dashboards.',
        timestamp: '10:38 AM',
        status: 'read'
      },
      {
        id: 'm3',
        sender: 'Sarah Jenkins',
        senderId: 'rec-google-1',
        isRecruiter: true,
        text: 'Wonderful! We would love to invite you for a 45-minute technical screen next Tuesday at 2:00 PM PST. Does that time work well for you?',
        timestamp: '10:45 AM',
        status: 'unread'
      }
    ]
  },
  {
    id: 'conv-2',
    participant: {
      id: 'rec-spotify-1',
      name: 'David Lindqvist',
      role: 'Talent Acquisition Lead',
      company: 'Spotify',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      status: 'offline',
      verified: true
    },
    jobId: 'job-2',
    jobTitle: 'Full Stack React & Node Developer',
    unreadCount: 0,
    lastMessageTimestamp: 'Yesterday',
    messages: [
      {
        id: 'm201',
        sender: 'David Lindqvist',
        senderId: 'rec-spotify-1',
        isRecruiter: true,
        text: 'Hey Roshni! We saw your application for the Creator Platform team. Our hiring manager was impressed with your API integration background.',
        timestamp: 'Yesterday, 3:15 PM',
        status: 'read'
      },
      {
        id: 'm202',
        sender: 'Roshni Sharma',
        senderId: 'cand-1',
        isRecruiter: false,
        text: 'Thanks David! I love Spotify products and would be thrilled to contribute to the creator ecosystem.',
        timestamp: 'Yesterday, 4:20 PM',
        status: 'read'
      }
    ]
  },
  {
    id: 'conv-3',
    participant: {
      id: 'rec-adobe-1',
      name: 'Clara Oswald',
      role: 'Design & Eng Recruiting',
      company: 'Adobe',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      status: 'online',
      verified: true
    },
    jobId: 'job-6',
    jobTitle: 'Design Systems Engineer',
    unreadCount: 0,
    lastMessageTimestamp: 'Aug 28',
    messages: [
      {
        id: 'm301',
        sender: 'Clara Oswald',
        senderId: 'rec-adobe-1',
        isRecruiter: true,
        text: 'Hello! Your portfolio with reusable design tokens and accessibility practices matches our Spectrum Design Systems team needs.',
        timestamp: 'Aug 28, 11:00 AM',
        status: 'read'
      }
    ]
  }
];
