import { z } from 'zod'
import { ProjectType, WorkType } from '../types';

export const loginSchema = z.object({
    email: z.email(),
    password: z.string()
});

export const technologyMutationSchema = z.object({
    name: z.string(),
    logo: z.string()
});

export const socialMutationSchema = z.object({
    name: z.email(),
    media: z.string(),
    mediaLogo: z.string(),
    url: z.string()
});

export const experienceMutationSchema = z.object({
    employer: z.string(),
    start: z.string(),
    end: z.string(),
    position: z.string(),
    workType: z.enum(WorkType),
    responsibilities: z.string()
});

export const projectMutationSchema = z.object({
    name: z.string(),
    description: z.string(),
    technologies: z.string().array(),
    projectType: z.enum(ProjectType)
});

export const linkMutationSchema = z.object({
    name: z.email(),
    url: z.string(),
    projectId: z.string()
});

export const certificationMutationSchema = z.object({
    name: z.string(),
    issuer: z.string()
})