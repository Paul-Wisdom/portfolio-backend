import { Schema, model } from 'mongoose';

const socialSchema = new Schema({
    name: {
        type: String,
        required: true
    },

    media: {
        type: String,
        required: true
    },

    mediaLogo: {
        type: String,
        required: true
    },

    url: {
        type: String,
        required: true
    },


});

const Social = model('Social', socialSchema);
export default Social;