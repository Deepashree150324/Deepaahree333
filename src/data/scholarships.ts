export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  category: 'government' | 'private';
  amount: string;
  deadline: string;
  eligibility: {
    education: string;
    income: string;
    category: string;
    age?: string;
    other?: string[];
  };
  description: string;
  documents: string[];
  applicationUrl: string;
  status?: 'open' | 'closed' | 'upcoming';
}

export const scholarships: Scholarship[] = [
  {
    id: 'nsp-post-matric',
    name: 'Post Matric Scholarship ',
    provider: 'Ministry of Social Justice',
    category: 'government',
    amount: '₹15,000 - ₹1,00,000/year',
    deadline: '2024-12-31',
    eligibility: {
      education: 'Class 11 to Post Graduation',
      income: 'Annual family income below ₹2.5 Lakhs',
      category: 'SC Category Students',
      other: ['Must be a regular student', 'Should not be employed']
    },
    description: 'The Post Matric Scholarship for SC Students aims to provide financial assistance to Scheduled Caste students studying at post-matriculation or post-secondary stage.',
    documents: ['Caste Certificate', 'Income Certificate', 'Previous Marksheets', 'Bank Passbook', 'Aadhaar Card', 'Passport Photo'],
    applicationUrl: 'https://scholarships.gov.in',
    status: 'open'
  },
  {
    id: 'nsp-pre-matric',
    name: 'Pre Matric Scholarship ',
    provider: 'Ministry of Social Justice',
    category: 'government',
    amount: '₹3,500 - ₹6,000/year',
    deadline: '2024-11-30',
    eligibility: {
      education: 'Class 1 to Class 10',
      income: 'Annual family income below ₹2.5 Lakhs',
      category: 'OBC Category Students',
    },
    description: 'Pre-Matric Scholarship for OBC students to support their education from Class 1 to Class 10.',
    documents: ['OBC Certificate', 'Income Certificate', 'School Bonafide', 'Bank Passbook', 'Aadhaar Card'],
    applicationUrl: 'https://scholarships.gov.in',
    status: 'open'
  },
  {
    id: 'nsp-minority',
    name: 'Post Matric Scholarship for Minorities',
    provider: 'Ministry of Minority Affairs',
    category: 'government',
    amount: '₹10,000 - ₹30,000/year',
    deadline: '2024-12-15',
    eligibility: {
      education: 'Class 11 to PhD',
      income: 'Annual family income below ₹2 Lakhs',
      category: 'Minority Community Students (Muslim, Christian, Sikh, Buddhist, Jain, Parsi)',
    },
    description: 'Financial assistance to minority community students for pursuing higher education.',
    documents: ['Minority Certificate', 'Income Certificate', 'Marksheets', 'Bank Account', 'Aadhaar Card', 'Community Certificate'],
    applicationUrl: 'https://scholarships.gov.in',
    status: 'open'
  },
  {
    id: 'nsp-merit-means',
    name: 'Merit-cum-Means Scholarship for Professional Courses',
    provider: 'Ministry of Minority Affairs',
    category: 'government',
    amount: 'Full tuition fee (up to ₹20,000)',
    deadline: '2024-12-31',
    eligibility: {
      education: 'Professional/Technical courses',
      income: 'Annual family income below ₹2.5 Lakhs',
      category: 'Minority Community Students',
      other: ['Minimum 50% marks in qualifying exam']
    },
    description: 'Scholarship for meritorious minority students pursuing professional and technical courses.',
    documents: ['Admission Letter', 'Fee Receipt', 'Income Certificate', 'Minority Certificate', 'Marksheets', 'Bank Account'],
    applicationUrl: 'https://scholarships.gov.in',
    status: 'open'
  },
  {
    id: 'tata-trusts',
    name: 'Tata Trusts Scholarship',
    provider: 'Tata Trusts',
    category: 'private',
    amount: '₹50,000 - ₹2,00,000/year',
    deadline: '2024-10-31',
    eligibility: {
      education: 'Undergraduate and Postgraduate',
      income: 'Annual family income below ₹4 Lakhs',
      category: 'All Categories',
      other: ['Minimum 60% in last qualifying exam', 'Indian Citizen']
    },
    description: 'Tata Trusts provides scholarships to meritorious students from economically weaker sections pursuing higher education.',
    documents: ['Academic Transcripts', 'Income Proof', 'Admission Letter', 'Bank Details', 'ID Proof', 'Recommendation Letter'],
    applicationUrl: 'https://www.tatatrusts.org',
    status: 'open'
  },
  {
    id: 'reliance-foundation',
    name: 'Reliance Foundation Undergraduate Scholarship',
    provider: 'Reliance Foundation',
    category: 'private',
    amount: '₹2,00,000/year',
    deadline: '2024-11-15',
    eligibility: {
      education: 'First year Undergraduate students',
      income: 'Annual family income below ₹15 Lakhs',
      category: 'All Categories',
      other: ['Enrolled in STEM, Humanities, or Commerce', 'First-generation graduate preferred']
    },
    description: 'Supports meritorious students from low-income families to pursue undergraduate education in India.',
    documents: ['10th & 12th Marksheets', 'College Admission Proof', 'Income Certificate', 'Aadhaar Card', 'Passport Photo', 'Essay'],
    applicationUrl: 'https://www.reliancefoundation.org',
    status: 'open'
  },
  {
    id: 'infosys-foundation',
    name: 'Infosys Foundation Scholarship',
    provider: 'Infosys Foundation',
    category: 'private',
    amount: '₹1,00,000/year',
    deadline: '2024-12-01',
    eligibility: {
      education: 'Engineering and Science students',
      income: 'Based on merit and need',
      category: 'All Categories',
      other: ['Minimum 75% in previous exam', 'No active backlogs']
    },
    description: 'Scholarship program to support talented students pursuing engineering and science education.',
    documents: ['Marksheets', 'College ID', 'Income Proof', 'Research Proposal (if applicable)', 'Recommendation Letters'],
    applicationUrl: 'https://www.infosys.com/infosys-foundation',
    status: 'open'
  },
  {
    id: 'hdfc-badhte-kadam',
    name: 'HDFC Badhte Kadam Scholarship',
    provider: 'HDFC Bank',
    category: 'private',
    amount: '₹75,000/year',
    deadline: '2024-11-30',
    eligibility: {
      education: 'Class 11 to Graduation',
      income: 'Annual family income below ₹6 Lakhs',
      category: 'All Categories',
      age: '16-25 years'
    },
    description: 'Educational scholarship for students who have overcome challenges and shown academic excellence.',
    documents: ['Academic Records', 'Income Certificate', 'Story of Overcoming Challenges', 'Bank Account', 'Photo ID'],
    applicationUrl: 'https://www.hdfcbank.com',
    status: 'open'
  }
];

export const getScholarshipById = (id: string): Scholarship | undefined => {
  return scholarships.find(s => s.id === id);
};

export const getScholarshipsByCategory = (category: 'government' | 'private'): Scholarship[] => {
  return scholarships.filter(s => s.category === category);
};
