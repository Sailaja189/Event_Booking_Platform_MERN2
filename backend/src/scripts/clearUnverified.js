import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '../../.env') });

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  isVerified: Boolean,
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpire: Date
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

const clearUnverifiedUsers = async () => {
  try {
    await connectDB();
    
    const result = await User.deleteMany({ isVerified: false });
    
    console.log(`✅ Deleted ${result.deletedCount} unverified users`);
    
    const allUsers = await User.find({});
    console.log('\n📋 Remaining users:');
    allUsers.forEach(user => {
      console.log(`- ${user.email} (${user.role}) - Verified: ${user.isVerified}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

clearUnverifiedUsers();
