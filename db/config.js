import mongoose from "mongoose";
import 'dotenv/config'

const url = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.ljqgjuq.mongodb.net/${process.env.DB_NAME}?appName=Cluster0`;

mongoose.connect(url);

export default mongoose;
