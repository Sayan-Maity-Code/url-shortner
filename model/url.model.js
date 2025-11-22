
import mongoose from "mongoose";


const urlshortener = new mongoose.Schema({
    shorturlid: {
        type: String,
        required: true,
        unique: true
    },
    redirecturl: {
        type: String,
        required: true,
        unique: true
    },
    clicks: [{
        timeStamp: {
            type: Number
        }
    }],

}, { timeStamps: true });

const url = mongoose.model("shorturl", urlshortener);

export default url;