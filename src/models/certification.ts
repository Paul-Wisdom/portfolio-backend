import {Schema, model} from 'mongoose';

const schema = new Schema({
    name: {
        type: String,
        required: true
    },

    issuer: String,

    photo: String
});

const Certification = model('Certification', schema);
export default Certification;