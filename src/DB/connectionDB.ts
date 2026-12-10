
import mongoose from 'mongoose';
import { DB_URI } from '../config/config.service.js';
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);



const connectionDB = async () => {
    try {
        await mongoose.connect(DB_URI,{
            serverSelectionTimeoutMS:5000
        });
        console.log("database connected successfuly");
        
    } catch (error) {
        console.log("database failed to connect");
        
    }
}


export default connectionDB
