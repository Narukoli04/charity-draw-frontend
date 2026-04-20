// Mock data for development
export const mockUser = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  role: 'user',
  subscription: {
    plan: 'monthly',
    status: 'active',
    nextBilling: '2026-05-17',
  },
}

export const mockAdmin = {
  id: 2,
  name: 'Admin User',
  email: 'admin@example.com',
  role: 'admin',
}

export const mockScores = [
  { id: 1, score: 42, date: '2026-04-15', userId: 1 },
  { id: 2, score: 38, date: '2026-04-10', userId: 1 },
  { id: 3, score: 45, date: '2026-04-05', userId: 1 },
  { id: 4, score: 40, date: '2026-03-28', userId: 1 },
  { id: 5, score: 37, date: '2026-03-20', userId: 1 },
]

export const mockCharities = [
  {
    id: 1,
    name: 'Children\'s Hospital Foundation',
    description: 'Supporting children\'s healthcare and research',
    logo: '🏥',
  },
  {
    id: 2,
    name: 'Environmental Conservation Fund',
    description: 'Protecting our planet for future generations',
    logo: '🌍',
  },
  {
    id: 3,
    name: 'Education for All',
    description: 'Providing quality education to underprivileged children',
    logo: '📚',
  },
  {
    id: 4,
    name: 'Animal Welfare Society',
    description: 'Rescuing and caring for animals in need',
    logo: '🐾',
  },
]

export const mockDrawResults = [
  {
    id: 1,
    month: 'March 2026',
    date: '2026-03-31',
    winners: [
      { id: 1, name: 'Sarah Johnson', prize: '$5,000', score: 38 },
      { id: 2, name: 'Mike Chen', prize: '$2,000', score: 39 },
      { id: 3, name: 'Emma Wilson', prize: '$1,000', score: 40 },
    ],
    totalParticipants: 1247,
    charityAmount: '$12,470',
  },
  {
    id: 2,
    month: 'February 2026',
    date: '2026-02-28',
    winners: [
      { id: 4, name: 'David Brown', prize: '$5,000', score: 37 },
      { id: 5, name: 'Lisa Anderson', prize: '$2,000', score: 38 },
      { id: 6, name: 'Tom Martinez', prize: '$1,000', score: 39 },
    ],
    totalParticipants: 1189,
    charityAmount: '$11,890',
  },
]

export const mockUsers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    subscription: 'monthly',
    status: 'active',
    scores: 5,
    joinedDate: '2026-01-15',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    subscription: 'yearly',
    status: 'active',
    scores: 5,
    joinedDate: '2026-02-01',
  },
  {
    id: 3,
    name: 'Bob Wilson',
    email: 'bob@example.com',
    subscription: 'monthly',
    status: 'inactive',
    scores: 3,
    joinedDate: '2026-03-10',
  },
]
