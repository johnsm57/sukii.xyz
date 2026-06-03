# Backend Setup Guide

## Overview
This backend is built with **Next.js API Routes**, **Firebase Admin SDK**, **Firestore**, and **Firebase Storage**.

---

## Prerequisites

1. **Firebase Project** - Create one at [firebase.google.com](https://firebase.google.com)
2. **Node.js and npm** installed
3. **Firebase CLI** (optional, for local testing)

---

## Setup Steps

### 1. Install Dependencies

```bash
npm install firebase-admin
```

The project already has:
- `firebase` (client SDK)
- `firebase-admin` will be used for server-side operations

### 2. Get Firebase Service Account Credentials

1. Go to **Firebase Console** → Your Project
2. Click **⚙️ Settings** → **Service Accounts**
3. Click **Generate New Private Key** (JSON)
4. This file contains your admin credentials

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Copy from your Firebase project settings
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=12345678901
NEXT_PUBLIC_FIREBASE_APP_ID=1:12345678901:web:abcdef123456
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# From Service Account JSON
FIREBASE_TYPE=service_account
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY_ID=key_id_from_json
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your_project.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=123456789
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-xxxxx%40your_project.iam.gserviceaccount.com
```

> **Important**: The `FIREBASE_PRIVATE_KEY` needs proper formatting. Replace literal `\n` with actual newlines when pasting.

### 4. Enable Firestore Database

1. Go to **Firebase Console** → Your Project
2. Go to **Firestore Database**
3. Click **Create Database**
4. Choose **Start in production mode**
5. Select your region and create

### 5. Enable Firebase Storage

1. Go to **Firebase Console** → Your Project
2. Go to **Storage**
3. Click **Get Started**
4. Accept the default security rules and create

### 6. Set Firestore Security Rules

Go to Firestore → Rules tab and add:

```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Allow public read
    match /events/{document=**} {
      allow read;
      allow create, update, delete: if request.auth != null && request.auth.uid == resource.data.organizerId;
    }

    // Users collection
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }

    // Signups collection
    match /signups/{document=**} {
      allow read, create: if request.auth != null;
      allow delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

### 7. Set Firebase Storage Rules

Go to Storage → Rules tab and add:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /event-thumbnails/{allPaths=**} {
      allow read;
      allow write: if request.auth != null;
    }
  }
}
```

---

## API Endpoints

### Authentication

#### Sign Up
- **POST** `/api/auth/signup`
- **Body**: `{ email, password, displayName }`
- **Response**: User ID and profile data

#### Login
- **POST** `/api/auth/login`
- **Body**: `{ idToken }`
- **Response**: Session cookie set automatically

#### Get Profile
- **GET** `/api/auth/profile`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: User profile data

#### Update Profile
- **PUT** `/api/auth/profile`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: Fields to update
- **Response**: Updated profile

#### Logout
- **POST** `/api/auth/logout`

### Events

#### Get All Events
- **GET** `/api/events?limit=50`
- **Response**: List of events

#### Create Event
- **POST** `/api/events`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: 
  ```json
  {
    "title": "Event Name",
    "description": "Description",
    "date": "2024-03-15",
    "time": "14:00",
    "imgUrl": "url_to_image",
    "eventMedium": "virtual or physical",
    "totalSlots": 100
  }
  ```

#### Get Event Details
- **GET** `/api/events/{eventId}`
- **Response**: Event data with attendees

#### Update Event
- **PUT** `/api/events/{eventId}`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: Fields to update

#### Delete Event
- **DELETE** `/api/events/{eventId}`
- **Headers**: `Authorization: Bearer <token>`

### Event Signups

#### Sign Up for Event
- **POST** `/api/events/signup`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ eventId, email }`

#### Get Event Signups
- **GET** `/api/events/signup?eventId={eventId}`

#### Cancel Signup
- **DELETE** `/api/events/signup`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ eventId }`

---

## Frontend Integration

### Step 1: Initialize Firebase Client

```javascript
import { auth } from "@/lib/firebase";
import { signUp, signIn } from "firebase/auth";
```

### Step 2: Sign Up User

```javascript
const handleSignUp = async (email, password, displayName) => {
  try {
    const userCredential = await signUp(auth, email, password);
    
    // Call backend to create profile
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, displayName })
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Signup failed:", error);
  }
};
```

### Step 3: Login User

```javascript
const handleLogin = async (email, password) => {
  try {
    const userCredential = await signIn(auth, email, password);
    const idToken = await userCredential.user.getIdToken();
    
    // Call backend to create session
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken })
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Login failed:", error);
  }
};
```

### Step 4: Call Protected Endpoints

```javascript
const fetchUserProfile = async (token) => {
  const response = await fetch("/api/auth/profile", {
    headers: { "Authorization": `Bearer ${token}` }
  });
  return response.json();
};
```

---

## Running the Backend

### Development

```bash
npm run dev
```

Server runs on `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

---

## Firestore Collection Structure

### Users Collection
```
/users/{userId}
├── email: string
├── displayName: string
├── photoURL: string (optional)
├── role: string ("user" | "admin")
├── createdAt: timestamp
└── updatedAt: timestamp
```

### Events Collection
```
/events/{eventId}
├── title: string
├── description: string
├── date: timestamp
├── time: string
├── imgUrl: string
├── eventMedium: string ("virtual" | "physical")
├── totalSlots: number
├── attendees: array of userIds
├── organizerId: string
├── createdAt: timestamp
└── updatedAt: timestamp
```

### Signups Collection
```
/signups/{signupId}
├── eventId: string
├── userId: string
├── email: string
└── createdAt: timestamp
```

---

## Troubleshooting

### "FIREBASE_PRIVATE_KEY not defined"
- Make sure `.env.local` has proper newline characters in `FIREBASE_PRIVATE_KEY`
- Replace `\n` with actual line breaks

### "Permission denied" errors
- Check Firestore security rules
- Ensure user is authenticated for protected routes

### "Event not found"
- Verify the eventId is correct
- Check if event exists in Firestore

---

## Next Steps

1. ✅ Frontend authentication integration
2. ✅ Event creation and management
3. ✅ User profiles
4. Add courses/curriculum endpoints
5. Add careers/jobs endpoints
6. Implement admin dashboard
7. Set up email notifications
8. Add signups tracking and analytics

---

## Support

For issues or questions, check:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [Firestore Documentation](https://cloud.google.com/firestore/docs)
