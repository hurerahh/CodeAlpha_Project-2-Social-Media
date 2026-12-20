# SocialConnect - Social Media Platform

A full-stack social media platform built using the MERN stack. SocialConnect allows users to connect with others, share posts, upload images, interact through likes and comments, and manage their profiles.

## Features

### Authentication
- User Registration and Login
- Secure Password Hashing using bcrypt
- JWT Authentication
- Protected Routes
- Logout Functionality

### User Profiles
- View User Profiles
- Edit Profile Information
- Update Profile Picture
- View User Posts
- Followers and Following Lists

### Posts
- Create Text Posts
- Create Image Posts
- Upload Images using Cloudinary
- Edit Posts
- Delete Posts
- View Recent Posts

### Social Interactions
- Like and Unlike Posts
- Add Comments
- Delete Comments
- Follow and Unfollow Users
- View Followers and Following

### User Search
- Search Users
- Search by Username
- Search by Name
- Open User Profiles

### User Interface
- Responsive Design
- Mobile, Tablet and Desktop Support
- Interactive Navigation
- Toast Notifications
- Loading and Empty States

## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- React Hot Toast

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Cloud Services**
- MongoDB Atlas
- Cloudinary

## Project Structure

```text
CodeAlpha_Project-2-Social-Media/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd CodeAlpha_Project-2-Social-Media
```

### 3. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Screenshots

Add your project screenshots inside a `screenshots` folder and display them here.

### Home Page
![Home Page](./screenshots/home.png)

### Login Page
![Login Page](./screenshots/login.png)

### Register Page
![Register Page](./screenshots/register.png)

### User Profile
![User Profile](./screenshots/profile.png)

### Create Post
![Create Post](./screenshots/create-post.png)

### People Page
![People Page](./screenshots/people.png)

### Post-Details Page
![Post-Details Page](./screenshots/post-details.png)

## Project Updates

### Completed Development
- MERN stack project setup
- Backend API development
- User authentication
- User profile management
- Social media feed
- Post creation, editing and deletion
- Cloudinary image upload integration
- Like and unlike functionality
- Comment management
- Follow and unfollow system
- Followers and following lists
- User search functionality
- Post details page
- Responsive UI improvements

## Future Enhancements

The following features are planned for future development:

- Real-time private messaging using Socket.IO
- Real-time notifications
- Stories with 24-hour expiration
- Short video and reels sharing
- Save and bookmark posts
- Forgot password and email verification
- Hashtags and trending posts
- Dark mode
- Admin dashboard
- Post reporting and content moderation
- Pagination and infinite scrolling

## Environment Variables

Never upload actual `.env` files, API keys, database credentials or JWT secrets to GitHub.

Use `.env.example` files with placeholder values for configuration documentation.

## Acknowledgements

This project was developed as part of the **CodeAlpha Full Stack Development Internship**.

Special thanks to CodeAlpha for providing the opportunity to gain practical experience in full-stack web development.

## Author

**Hurerah**

Full Stack Developer | MERN Stack Developer

---

⭐ If you like this project, consider giving it a star on GitHub!
