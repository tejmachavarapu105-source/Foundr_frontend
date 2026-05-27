export type Project = {
  id: string;
  ownerId: string;
  name: string;
  tagline: string;
  description: string;
  pitch: string;
  category: string;
  industryTags: string[];
  projectType: string;
  stage: string;
  fundingStage: string;
  teamSize: number;
  foundedYear: number | null;
  location: string;
  websiteUrl: string;
  demoUrl: string;
  pitchDeckUrl: string;
  pitchVideoUrl: string;
  githubUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  logoUrl: string;
  coverUrl: string;
  techStack: string[];
  lookingFor: string[];
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ProjectPayload = {
  name: string;
  tagline: string;
  description: string;
  pitch: string;
  category: string;
  industryTags: string[];
  projectType: string;
  stage: string;
  fundingStage: string;
  teamSize: number;
  foundedYear: number | null;
  location: string;
  websiteUrl: string;
  demoUrl: string;
  pitchDeckUrl: string;
  pitchVideoUrl: string;
  githubUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  logoUrl: string;
  coverUrl: string;
  techStack: string[];
  lookingFor: string[];
  isPublished: boolean;
};

export type ProjectMember = {
  id: string;
  role: string;
  userId: string;
};

export type ProjectApplicationPayload = {
  role: string;
  message: string;
  jobId?: string;
};

export type ProjectFilters = {
  query: string;
  stage: string;
  projectType: string;
};
