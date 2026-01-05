# Profile Portal

A modern, full-stack TypeScript application for user authentication and profile management, featuring secure image uploads to **AWS S3**

## 🚀 Features

- **Full Stack TypeScript**: End-to-end type safety with React (Frontend) and Node.js/Express (Backend).
- **Secure Authentication**: JWT-based secure registration and login system.
- **Cloud Storage**: Profile images are uploaded directly to **AWS S3** using high-performance streams.
- **Next-Gen UI**:
    - **Monochrome Theme**: Sophisticated Zinc-950 dark mode aesthetic.
    - **Glassmorphism**: Translucent panels and modern backdrop blurs.
    - **Real-Time Feedback**: Visual progress bar for file uploads.
- **Scalable Architecture**: PostgreSQL database for user management, designed for easy scaling.

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Axios.
- **Backend**: Node.js, Express, TypeScript, PostgreSQL (pg, pg-pool), Multer.
- **Cloud**: AWS S3 (Storage), AWS IAM (Security).
- **Tools**: Postman (Testing), Git (Version Control).

## 📋 Prerequisites

Ensure you have the following installed:
- **Node.js** (v18+)
- **PostgreSQL** (Running locally on default port 5432)
- **AWS Account** (With an S3 bucket created)

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/Peterase-1/Aws-profile-service.git
cd Aws-profile-service
```

### 2. Backend Setup
Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
PORT=5000
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/profile_db
JWT_SECRET=your_super_secret_key_change_this

# AWS Configuration
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_BUCKET_NAME=your-bucket-name
MEDIA_BASE_URL=https://your-bucket-name.s3.amazonaws.com
```

Initialize the database:
```bash
npm run db:init
```

Start the server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal, navigate to the client directory, and install dependencies:
```bash
cd client
npm install
```

Create a `.env` file in the `client` directory:
```env
VITE_MEDIA_BASE_URL=https://your-bucket-name.s3.amazonaws.com
```

Start the development server:
```bash
npm run dev
```

## 🖥️ Usage

1.  Open your browser and navigate to the Local URL provided by Vite (usually `http://localhost:5173`).
2.  **Register** a new account.
3.  **Login** with your credentials.
4.  Go to the **Profile** page.
5.  Click the **Camera Icon** to upload a minimalist profile picture.
6.  Watch the progress bar and see your image update instantly!

## 🤝 Contributing

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.


