import { StudentApplicant, TouristApplicant, Application, Task, University, Notification } from '@/types'

export const mockStudentApplicants: StudentApplicant[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1234567890',
    dateOfBirth: '2000-05-15',
    nationality: 'USA',
    passportNumber: 'US123456',
    education: [
      {
        id: 'e1',
        institution: 'Harvard University',
        degree: 'Bachelor',
        field: 'Computer Science',
        startDate: '2018-09',
        endDate: '2022-06',
        gpa: 3.8,
        country: 'USA'
      }
    ],
    testScores: [
      { id: 't1', testType: 'IELTS', score: '7.5', date: '2023-01-15' },
      { id: 't2', testType: 'GRE', score: '325', date: '2023-02-20' }
    ],
    workExperience: [],
    preferredCountries: ['Canada', 'UK', 'Australia'],
    degreePreferences: ['Masters in Computer Science', 'MBA'],
    createdAt: '2024-01-10',
    updatedAt: '2024-01-15',
    consultantId: 'c1'
  }
]

export const mockTouristApplicants: TouristApplicant[] = [
  {
    id: 't1',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '+9876543210',
    dateOfBirth: '1985-08-20',
    nationality: 'India',
    passportNumber: 'IN789012',
    destinationCountry: 'France',
    travelDates: { from: '2024-06-01', to: '2024-06-15' },
    purpose: 'Tourism',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-05',
    consultantId: 'c1'
  }
]

export const mockApplications: Application[] = [
  {
    id: 'app1',
    applicantId: '1',
    applicantName: 'John Doe',
    universityId: 'u1',
    universityName: 'University of Toronto',
    program: 'MSc Computer Science',
    status: 'submitted',
    submittedDate: '2024-01-20',
    deadline: '2024-03-15',
    documents: [],
    notes: 'Strong profile',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20'
  }
]

export const mockTasks: Task[] = [
  {
    id: 'task1',
    title: 'Review application documents',
    description: 'Review all documents for John Doe application',
    status: 'pending',
    priority: 'high',
    dueDate: '2024-02-20',
    assignedTo: 'c1',
    assignedToName: 'Consultant One',
    applicationId: 'app1',
    applicantId: '1',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-10'
  }
]

export const mockUniversities: University[] = [
  {
    id: 'u1',
    name: 'University of Toronto',
    country: 'Canada',
    city: 'Toronto',
    ranking: 18,
    programs: [
      {
        id: 'p1',
        name: 'MSc Computer Science',
        degree: 'Masters',
        duration: '2 years',
        tuitionFee: 45000,
        requirements: ['Bachelor degree', 'IELTS 7.0', 'GRE 320+']
      }
    ],
    website: 'https://www.utoronto.ca',
    logo: ''
  }
]

export const mockNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'task',
    title: 'New Task Assigned',
    message: 'You have been assigned a new task',
    read: false,
    createdAt: new Date().toISOString(),
    link: '/tasks'
  }
]
