const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect
    ('mongodb://localhost:27017/',
         {
    
        });
        console.log(' Mongodb ket noi thanh cong ');
    } catch (err){
        console.error(' Ket noi Mongodb that bai ', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;