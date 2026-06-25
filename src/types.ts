export interface ManpowerRequirement {
  id: string;
  userId: string;
  userEmail: string;
  orgName: string;
  industry: string;
  address: string;
  website: string;
  gstNumber: string;
  contactName: string;
  designation: string;
  mobile: string;
  email: string;
  requirementType: string; // Permanent Staffing, Contract Staffing, etc.
  resourcesCount: string;
  positions: string;
  department: string; // Administration, IT, HR, Creative, etc.
  keyResponsibilities: string;
  qualifications: string;
  experience: string; // Fresher, 1-3, 3-5, etc.
  specificSkills: string;
  workLocation: string;
  workingDays: string; // 5 Days, 6 Days, etc.
  workTimings: string;
  joiningDate: string;
  projectDuration: string;
  salaryRange: string;
  additionalBenefits: string[]; // PF, ESI, Insurance, etc.
  bgVerification: boolean;
  genderPreference: string;
  languageRequirements: string;
  specialInstructions: string;
  signatureName: string;
  declarationConfirmed: boolean;
  status: 'Under Review' | 'Candidate Sourcing Initiated' | 'Profiles Shared' | 'Requirement Closed';
  createdAt: string;
}

export interface MediaProfessionalRegistration {
  id: string;
  userId: string;
  userEmail: string;
  fullName: string;
  dob: string;
  gender: string;
  city: string;
  state: string;
  mobile: string;
  whatsApp: string;
  email: string;
  portfolioUrl: string;
  socialLinks: string;
  primaryProfession: string; // Actor, Model, Anchor, Photographer, Writer, etc.
  experience: string; // Fresher, <1 Year, 1-3 Years, etc.
  employmentStatus: string; // Freelancer, Full-time, etc.
  previousClients: string;
  keySkills: string;
  softwareTools: string[]; // Photoshop, Illustrator, Premiere, Canva, etc.
  interests: string[]; // Full-Time, Freelance, Brand Collab, etc.
  workMode: string; // Remote, On-Site, Hybrid, etc.
  willingToTravel: string; // Yes, No, Depends
  compensationModel: string; // Monthly, Per Project, Per Day, etc.
  expectedCompensation: string;
  whyWorkWithUs: string;
  additionalInfo: string;
  declarationConfirmed: boolean;
  status: 'Under Review' | 'Portfolio Evaluated' | 'Shortlisted' | 'Interview Scheduled' | 'Assignment Offered' | 'Not Selected';
  createdAt: string;
}

export interface ActorRegistration {
  id: string;
  userId: string;
  userEmail: string;
  fullName: string;
  stageName: string;
  dob: string;
  age: string;
  gender: string;
  city: string;
  state: string;
  nationality: string;
  mobile: string;
  whatsApp: string;
  email: string;
  height: string;
  weight: string;
  buildType: string; // Slim, Athletic, Average, Heavy
  hairColor: string;
  eyeColor: string;
  languagesSpoken: string[]; // English, Hindi, Punjabi, etc.
  actingExperience: string; // Fresher, <1 Year, 1-3, etc.
  formalTraining: boolean;
  trainingInstitute: string;
  previousExperience: string;
  interestedIn: string[]; // Films, Web Series, TV, Ads, etc.
  preferredRoles: string[]; // Lead, Supporting, Comic, etc.
  specialSkills: string[]; // Dance, Singing, Martial Arts, Swimming, etc.
  specialSkillsDescription: string;
  introduction: string;
  youtubeLinks: string;
  driveLinks: string;
  socialMediaLinks: string;
  willingToTravel: string; // Yes, No, Depends
  outstationAssignments: string; // Yes, No
  commitToSchedules: string; // Yes, No
  declarationConfirmed: boolean;
  status: 'Under Review' | 'Audition Requested' | 'Shortlisted' | 'Selected' | 'Not Selected';
  createdAt: string;
}

// Drops down and checkboxes options constants
export const DEPARTMENTS = [
  'Administration',
  'Human Resources',
  'Information Technology',
  'Sales & Marketing',
  'Customer Support',
  'Finance & Accounts',
  'Operations',
  'Creative & Media',
  'Education & Training',
  'Other'
];

export const REQUIREMENT_TYPES = [
  'Permanent Staffing',
  'Contract Staffing',
  'Project-Based Deployment',
  'Temporary Staffing',
  'Event-Based Staffing',
  'Outsourced Workforce Management',
  'Other'
];

export const EXPERIENCE_RANGES = [
  'Fresher',
  '1–3 Years',
  '3–5 Years',
  '5–10 Years',
  'Above 10 Years'
];

export const WORKING_DAYS_OPTIONS = [
  '5 Days',
  '6 Days',
  'Rotational'
];

export const ADDITIONAL_BENEFITS_OPTIONS = [
  'PF',
  'ESI',
  'Insurance',
  'Incentives',
  'Travel Allowance',
  'Accommodation'
];

export const PRIMARY_PROFESSIONS = [
  'Actor / Actress',
  'Model',
  'Anchor / Host',
  'Influencer',
  'Content Creator',
  'Photographer',
  'Videographer',
  'Video Editor',
  'Graphic Designer',
  'Motion Graphics Artist',
  'Content Writer',
  'Script Writer',
  'Copywriter',
  'Social Media Manager',
  'Digital Marketing Executive',
  'Makeup Artist',
  'Stylist',
  'Voice-over Artist',
  'Dancer',
  'Musician',
  'Creative Director',
  'Production Coordinator',
  'Event Professional',
  'Other'
];

export const EMPLOYMENT_STATUS_OPTIONS = [
  'Full-Time Employee',
  'Freelancer',
  'Self-Employed',
  'Student',
  'Looking for Opportunities',
  'Available for Assignments'
];

export const SOFTWARE_TOOLS_OPTIONS = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Premiere Pro',
  'After Effects',
  'Final Cut Pro',
  'Canva',
  'Lightroom',
  'DaVinci Resolve',
  'Figma'
];

export const ENGAGEMENT_PREFERENCES_OPTIONS = [
  'Full-Time Employment',
  'Part-Time Employment',
  'Freelance Projects',
  'Contract Assignments',
  'Event-Based Engagements',
  'Brand Collaborations',
  'Casting Opportunities',
  'Influencer Campaigns',
  'Creative Consulting'
];

export const BUILD_TYPES = [
  'Slim',
  'Athletic',
  'Average',
  'Heavy',
  'Other'
];

export const LANGUAGES_OPTIONS = [
  'English',
  'Hindi',
  'Punjabi',
  'Tamil',
  'Telugu',
  'Malayalam',
  'Bengali',
  'Marathi',
  'Gujarati'
];

export const INTERESTED_IN_MEDIA_OPTIONS = [
  'Films',
  'Web Series',
  'OTT Productions',
  'Television',
  'Advertisements',
  'Corporate Videos',
  'Music Videos',
  'Short Films',
  'Digital Content',
  'Social Media Campaigns',
  'Print Modelling',
  'Fashion Shows'
];

export const PREFERRED_ROLES_OPTIONS = [
  'Lead Role',
  'Supporting Role',
  'Character Role',
  'Child Artist',
  'Senior Character',
  'Comic Role',
  'Negative Role',
  'Voice Acting',
  'Open to All Roles'
];

export const ACTOR_SPECIAL_SKILLS_OPTIONS = [
  'Dance',
  'Singing',
  'Theatre',
  'Martial Arts',
  'Gymnastics',
  'Horse Riding',
  'Swimming',
  'Driving',
  'Public Speaking',
  'Anchoring',
  'Musical Instruments'
];

export interface UserProfile {
  userId: string;
  userEmail: string;
  fullName: string;
  displayName?: string;
  mobile?: string;
  bio?: string;
  profession?: string;
  experience?: string;
  city?: string;
  state?: string;
  instagram?: string;
  linkedin?: string;
  portfolioUrl?: string;
  createdAt: string;
  updatedAt: string;
}

