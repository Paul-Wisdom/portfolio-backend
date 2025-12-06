import {Schema, model} from 'mongoose';

const linkSchema = new Schema({
    name: {
        type: String,
        required: true
    },

    url: {
        type: String,
        required: true
    }
});

const Link = model('Link', linkSchema);

export default Link;