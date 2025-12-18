export interface Application {
  id: string;
  scholarshipId: string;
  scholarshipName: string;
  applicantName: string;
  appliedDate: string;
  status: 'pending' | 'under-review' | 'documents-requested' | 'approved' | 'rejected';
  statusHistory: {
    status: string;
    date: string;
    message?: string;
  }[];
}

// Mock applications for demo
export const mockApplications: Application[] = [
  {
    id: 'APP-2024-001',
    scholarshipId: 'nsp-post-matric',
    scholarshipName: 'Post Matric Scholarship for SC Students',
    applicantName: 'Rahul Kumar',
    appliedDate: '2024-10-15',
    status: 'under-review',
    statusHistory: [
      { status: 'Application Submitted', date: '2024-10-15', message: 'Your application has been received successfully.' },
      { status: 'Documents Verified', date: '2024-10-20', message: 'All submitted documents have been verified.' },
      { status: 'Under Review', date: '2024-10-25', message: 'Your application is currently under review by the scholarship committee.' },
    ]
  },
  {
    id: 'APP-2024-002',
    scholarshipId: 'tata-trusts',
    scholarshipName: 'Tata Trusts Scholarship',
    applicantName: 'Priya Sharma',
    appliedDate: '2024-09-20',
    status: 'approved',
    statusHistory: [
      { status: 'Application Submitted', date: '2024-09-20', message: 'Your application has been received successfully.' },
      { status: 'Documents Verified', date: '2024-09-25', message: 'All submitted documents have been verified.' },
      { status: 'Under Review', date: '2024-10-01', message: 'Your application is currently under review.' },
      { status: 'Interview Scheduled', date: '2024-10-10', message: 'You have been selected for an interview.' },
      { status: 'Approved', date: '2024-10-20', message: 'Congratulations! Your scholarship has been approved. Amount will be disbursed soon.' },
    ]
  },
  {
    id: 'APP-2024-003',
    scholarshipId: 'reliance-foundation',
    scholarshipName: 'Reliance Foundation Undergraduate Scholarship',
    applicantName: 'Amit Patel',
    appliedDate: '2024-11-01',
    status: 'documents-requested',
    statusHistory: [
      { status: 'Application Submitted', date: '2024-11-01', message: 'Your application has been received successfully.' },
      { status: 'Additional Documents Requested', date: '2024-11-10', message: 'Please upload your updated income certificate and 12th marksheet.' },
    ]
  }
];

export const getApplicationById = (id: string): Application | undefined => {
  return mockApplications.find(a => a.id === id);
};