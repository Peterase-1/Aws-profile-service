import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

interface AWSConfig {
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
}

const config = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET as string,
  aws: {
    region: process.env.AWS_REGION as string,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID as string,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY as string,
    bucketName: process.env.AWS_BUCKET_NAME as string,
  } as AWSConfig,
  mediaBaseUrl: process.env.MEDIA_BASE_URL as string,
  pool,
};

export default config;
