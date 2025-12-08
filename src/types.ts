import { Types } from "mongoose"
import Experience from "./models/experience"

export enum WorkType {
    "FULLTIME",
    "CONTRACT"
};

export enum ProjectType {
    "PERSONAL",
    "COMMERCIAL"
};

export interface LoginBody {
    email: string
    password: string
};

export interface JWTPayload {
    id: string
};
export interface ErrorMessage {
    error: {
        cause: string,
        message: string
    }
};

export interface SuccessMessage {
    message: string
};

export interface User {
    email: string
    profilePhoto?: string | null
    about?: string | null
    resume?: string | null
};

export interface Technology {
    id: string
    name: string
    logo: string
};

export type NewTechnology = Omit<Technology, 'id'>;

export interface Social {
    id: string
    name: string
    media: string
    mediaLogo: string,
    url: string
};

export type NewSocial = Omit<Social, 'id'>;

export interface Experience {
    id: string
    employer: string
    start: string
    end: string
    position: string
    workType: WorkType
    responsibilities: string
};

export type NewExperience = Omit<Experience, 'id'>;

export interface NewProject {
    name: string
    description: string
    technologies: string[]
    projectType: ProjectType
}; 


export type Project  = Omit<NewProject, 'technologies'> &{
    id: string
    links: Types.ObjectId[]
    technologies: Types.ObjectId[]
};

type PopulatedProject = Omit<NewProject, 'technologies'> &{
    id: string
    links: Link[]
    technologies: Technology[]
};

export interface Link{
    name: string
    url: string
    id: string
};

export type NewLink = Omit<Link, 'id'>;

export interface Certification{
    id: string
    name: string
    issuer?: string | null
    photo?: string | null
};

export type NewCertification = Omit<Certification, 'id'>;

export interface UserProfile{
    email: string
    resume?: string | null
    profilePhoto?: string | null
    about?: string | null
    technologies: Technology[]
    socials: Social[]
    projects: PopulatedProject[]
    experiences: Experience[]
    certifications: Certification[]
}