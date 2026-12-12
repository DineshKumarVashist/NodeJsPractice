import mongoose from "mongoose";
import paginate from 'mongoose-paginate-v2';

const contact_schema = mongoose.Schema({
    first_name: {
        type: String
    },
    last_name: {
        type: String
    },
    email: {
        type: String
    },
    phone: {
        type: String
    },
    address: {
        type: String
    }
});

contact_schema.plugin(paginate);
const contactModel = mongoose.model("contact",contact_schema);

export default contactModel;