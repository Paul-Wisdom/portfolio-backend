import {Schema, model} from 'mongoose';
import { WorkType } from '../types';

const schema = new Schema({
    employer: {
        type: String,
        required: true
    },

    start: {
        type: String,
        required: true
    },

    end: {
        type: String,
        required: true
    },

    position: {
        type: String,
        required: true
    },

    workType: {
        type: Number,
        enum: WorkType,
        required: true
    },

    responsibilities: {
        type: String,
        required: true
    }
})

const Experience = model('Experience', schema);
export default Experience;