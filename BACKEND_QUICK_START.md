# Sukii.xyz Backend - Quick Start Guide ⚡

## 🎯 What's Built

Your complete backend is now ready with:

✅ **Firebase Authentication** - Sign up, login, profile management  
✅ **Firestore Database** - Events, users, signups storage  
✅ **Firebase Storage** - Image uploads  
✅ **API Routes** - RESTful endpoints for all operations  
✅ **Custom Hooks** - React hooks for easy frontend integration  
✅ **Error Handling** - Comprehensive error management  
✅ **Security** - Authenticated & protected endpoints  

---

## 🚀 Getting Started in 5 Minutes

### Step 1: Set Up Firebase (2 min)

1. Go to [Firebase Console](https://firebase.google.com/console)
2. Create a new project or select existing one
3. Get your config from **Settings → General**
4. Download service account from **Settings → Service Accounts**

### Step 2: Configure Environment (2 min)

Create `.env.local` in project root:

```bash
# Copy from Firebase Console
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Copy from Service Account JSON
FIREBASE_TYPE=service_account
FIREBASE_PROJECT_ID=your_project
FIREBASE_PRIVATE_KEY_ID=your_key_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_service_account@your_project.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your_client_id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=https://www.googleapis.com/robot/v1/metadata/x509/...
```

### Step 3: Install Dependencies (1 min)

```bash
npm install firebase-admin
```

Thats it! Firebase Admin is already added to package.json ✅

---

## 📚 Documentation

- **[API_REFERENCE.md](./API_REFERENCE.md)** - All endpoint documentation
- **[BACKEND_SETUP.md](./BACKEND_SETUP.md)** - Detailed setup guide  
- **[INTEGRATION_EXAMPLES.md](./INTEGRATION_EXAMPLES.md)** - React component examples

---

## 🔧 Quick API Usage Examples

### Sign Up User
```javascript
import apiClient from "@/lib/apiClient";

const result = await apiClient.auth.signup(
  "email@example.com",
  "password123",
  "John Doe"
);
```

### Get Events
```javascript
const events = await apiClient.events.getAll(50);
```

### Create Event
```javascript
const event = await apiClient.events.create(idToken, {
  title: "My Event",
  description: "Description",
  date: "2024-03-15",
  time: "14:00",
  imgUrl: "https://example.com/img.jpg",
  eventMedium: "virtual",
  totalSlots: 100,
});
```

### Sign Up for Event
```javascript
await apiClient.events.signup(idToken, eventId, "user@email.com");
```

---

## 🎣 React Hooks Created

### useAuth()
User authentication and profile

```javascript
const { user, idToken, loginWithEmail, logout } = useAuth();
```

### useEvents()
Event management

```javascript
const { events, createEvent, fetchEvents } = useEvents();
```

### useProfile()
User profile operations

```javascript
const { profile, updateProfile, uploadImage } = useProfile();
```

**See [INTEGRATION_EXAMPLES.md](./INTEGRATION_EXAMPLES.md) for complete hook examples!**

---

## 📁 Project Structure

```
lib/
├── firebase.js              # Client-side Firebase config
├── firebaseAdmin.js         # Admin SDK initialization  
├── firebaseAuth.js          # Auth utilities
├── firestoreUtils.js        # Firestore operations
├── apiClient.js             # API request helper
├── apiMiddleware.js         # Route protection
├── validators.js            # Input validation
├── errorHandler.js          # Error handling

app/api/
├── auth/
│   ├── signup/              # User registration
│   ├── login/               # User login
│   ├── logout/              # User logout
│   └── profile/             # Profile management
├── events/
│   ├── /                    # List & create events
│   ├── [eventId]/           # Event details
│   └── signup/              # Event signups
└── uploads/
    └── image/               # Image upload

features/
├── authentication/
│   ├── hooks/useAuth.js     # Auth hook
│   ├── hooks/useProfile.js  # Profile hook
│   └── context/AuthContext.js
└── events/
    └── hooks/useEvents.js   # Events hook
```

---

## 🔐 Security Features

✅ **JWT Verification** - All endpoints verify tokens  
✅ **Role-based Access** - Admin-only endpoints  
✅ **Firestore Rules** - Database-level security  
✅ **HTTP-only Cookies** - Secure session storage  
✅ **Input Validation** - All inputs validated  

---

## 📊 Database Collections

### users
```
/users/{userId}
├── email
├── displayName
├── photoURL
├── role
├── createdAt
└── updatedAt
```

### events
```
/events/{eventId}
├── title
├── description
├── date
├── time
├── imgUrl
├── eventMedium (virtual/physical)
├── totalSlots
├── attendees (array of userIds)
├── organizerId
├── createdAt
└── updatedAt
```

### signups
```
/signups/{signupId}
├── eventId
├── userId
├── email
└── createdAt
```

---

## 🚨 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "FIREBASE_PRIVATE_KEY not defined" | Check `.env.local` - must have real newlines, not `\n` |
| "Permission denied" | Check Firestore security rules |
| "User not found" | Verify user email exists in Firebase Auth |
| "[eventId] not found" | Check event was created; IDs are case-sensitive |
| Image upload fails | Check Firebase Storage rules; resize image if > 5MB |

---

## 📞 Support Files

- [BACKEND_SETUP.md](./BACKEND_SETUP.md) - Full setup walkthrough
- [API_REFERENCE.md](./API_REFERENCE.md) - Complete API documentation
- [INTEGRATION_EXAMPLES.md](./INTEGRATION_EXAMPLES.md) - Copy-paste React examples
- `.env.example` - Environment template

---

## ✨ Features Summary

| Feature | Location | Status |
|---------|----------|--------|
| User Sign Up | `/api/auth/signup` | ✅ |
| User Login | `/api/auth/login` | ✅ |
| User Logout | `/api/auth/logout` | ✅ |
| Get Profile | `/api/auth/profile` | ✅ |
| Update Profile | `/api/auth/profile` (PUT) | ✅ |
| Create Events | `/api/events` | ✅ |
| Get Events | `/api/events` | ✅ |
| Event Details | `/api/events/{id}` | ✅ |
| Update Event | `/api/events/{id}` (PUT) | ✅ |
| Delete Event | `/api/events/{id}` (DELETE) | ✅ |
| Sign Up for Event | `/api/events/signup` | ✅ |
| Get Signups | `/api/events/signup` | ✅ |
| Cancel Signup | `/api/events/signup` (DELETE) | ✅ |
| Image Upload | `/api/uploads/image` | ✅ |
| Jobs Listing | `/api/jobs` | ✅ |
| Courses | `/api/courses` | ✅ |

---

## 🎬 Next Steps

1. **Set up Firebase** - Follow Step 1-3 above
2. **Test API** - Use Postman or the provided hooks
3. **Connect Frontend** - Use examples from INTEGRATION_EXAMPLES.md
4. **Deploy** - Push to production with proper env vars

---

## 📝 Notes

- Backend runs on same Next.js server (no separate server needed)
- All data is stored in Firestore (not MongoDB)
- Storage uses Firebase Storage (not ImageKit for main files)
- Authentication uses Firebase Auth + Admin SDK
- No external API calls needed (everything is Firebase)

---

## 💪 You're All Set!

Your complete backend is ready to integrate with the frontend. Refer to the documentation files for detailed usage examples and API references.

**Happy coding! 🚀**
