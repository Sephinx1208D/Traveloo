const mongoose = require("mongoose");
const data = require("./data.js");
const Listing = require("../models/listing");

const MONGO_URL = 'mongodb://127.0.0.1:27017/Traveloo';

async function main(){
    await mongoose.connect(MONGO_URL);
}

main().then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});

const initDB = async () =>{
    await Listing.deleteMany({});
    data.data = data.data.map((obj) => ({ ...obj, owner: "68b374a91b167a731517f243" }));  // Assign a default user ID to each listing by re initializing the data to a specific owner
    await Listing.insertMany(data.data);
    console.log("Data was initialized");
}

initDB();