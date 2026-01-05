import { Request, Response } from 'express';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import config from '../config/config';

const s3 = new S3Client({
  region: config.aws.region,
  credentials: {
    accessKeyId: config.aws.accessKeyId,
    secretAccessKey: config.aws.secretAccessKey,
  },
});

export const uploadProfile = async (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const userId = req.user.id;
  const file = req.file;

  // Format: pp/{username}-(random).jpg (As per PDF guide approximation)
  const fileExtension = file.originalname.split('.').pop();
  const key = `pp/user-${userId}-${Date.now()}.${fileExtension}`;

  const params = {
    Bucket: config.aws.bucketName,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype,
  };

  try {
    // Upload to S3
    await s3.send(new PutObjectCommand(params));

    // Update DB with ONLY the key (As per PDF)
    const updateQuery = 'UPDATE users SET profile_image_key = $1 WHERE id = $2 RETURNING profile_image_key';
    const result = await config.pool.query(updateQuery, [key, userId]);

    res.json({
      message: 'Profile image uploaded successfully',
      profile_image_key: result.rows[0].profile_image_key,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error uploading image' });
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const result = await config.pool.query('SELECT name, email, profile_image_key FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
}
