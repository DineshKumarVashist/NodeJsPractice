import sequelize from "../db.js";
import { DataTypes } from "sequelize";

//create a model using define() function of sequelize

const Contact = sequelize.define('Contact',{
    first_name: { type : DataTypes.STRING , allowNull : false}, 
    last_name: { type : DataTypes.STRING } ,
    email: { type :DataTypes.STRING, allowNull : false , unique : true , } ,
    phone: {type :DataTypes.STRING} ,
    address:{type: DataTypes.STRING} ,
}
// ,
// {
//     timestamps : false
// }
)

export default Contact;
