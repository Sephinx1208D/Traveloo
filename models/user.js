//USING PASSPORT.JS FOR AUTHENTIFICATION

const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalmongoose = require("passport-local-mongoose");          //So here we have required the passport-local-mongoose for storing the info of the login or signin authentification

const userSchema = new Schema({
    email:{                                //As we are using passport we are not defining the username field as passport automatically takes care of it and does the required hashing and salting before the data to the db.
        type:String,
        required:true,
        unique:true
    }
});

userSchema.plugin(passportLocalmongoose);   //Here we have implemented passport-local-mongoose for user authentication 

module.exports = mongoose.model("User",userSchema);