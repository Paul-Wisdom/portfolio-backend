import {Schema, model} from 'mongoose';
import { ProjectType } from '../types';

const projectSchema = new Schema({
    name: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    technologies: [{
        type: Schema.Types.ObjectId,
        ref: 'Technology'
    }],

    links: [{
        type: Schema.Types.ObjectId,
        ref: 'Link'
    }],

    projectType: {
        type: Number,
        enum: ProjectType,
        required: true
    }
});

const Project = model('Project', projectSchema);

export default Project;