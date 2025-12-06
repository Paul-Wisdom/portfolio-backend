import {Schema, model} from 'mongoose';

const technologySchema = new Schema({
    name: {
        type: String,
        required: true
    },

    logo: {
        type: String,
        required: true
    }
});

const Technology = model('Technology', technologySchema);

export default Technology;