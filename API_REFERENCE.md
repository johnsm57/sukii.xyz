# API Reference Guide

## Base URL
```
http://localhost:3000/api (Development)
https://sukii.xyz/api (Production)
```

---

## Authentication Endpoints

### POST `/auth/signup`
Create a new user account

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "displayName": "John Doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User created successfully",
  "userId": "firebase_uid_here",
  "user": {
    "uid": "firebase_uid_here",
    "email": "user@example.com",
    "displayName": "John Doe"
  }
}
```

**Error (400):**
```json
{
  "error": "Email already in use"
}
```

---

### POST `/auth/login`
Create a session for authenticated user

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "idToken": "firebase_id_token"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "userId": "firebase_uid",
  "user": {
    "email": "user@example.com",
    "displayName": "John Doe",
    "photoURL": null,
    "role": "user"
  }
}
```

**Cookies Set:**
- `session`: HTTP-only secure cookie

---

### GET `/auth/profile`
Get current user profile

**Headers:**
```
Authorization: Bearer <idToken>
Content-Type: application/json
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "user_doc_id",
    "email": "user@example.com",
    "displayName": "John Doe",
    "photoURL": "https://...",
    "role": "user",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### PUT `/auth/profile`
Update user profile

**Headers:**
```
Authorization: Bearer <idToken>
Content-Type: application/json
```

**Request Body:**
```json
{
  "displayName": "New Name",
  "photoURL": "https://example.com/photo.jpg"
}
```

**Note:** Cannot update `email`, `role`, or `createdAt`

**Response (200):**
```json
{
  "success": true,
  "message": "Profile updated",
  "user": { /* updated user object */ }
}
```

---

### POST `/auth/logout`
Logout user and clear session

**Headers:**
```
Content-Type: application/json
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## Events Endpoints

### GET `/events`
Get all events (paginated)

**Query Parameters:**
- `limit` (optional): Number of events to fetch (default: 50)

**Example:**
```
GET /events?limit=20
```

**Response (200):**
```json
{
  "success": true,
  "events": [
    {
      "id": "event_id_123",
      "title": "Tech Meetup",
      "description": "An amazing tech event",
      "date": "2024-03-15T00:00:00Z",
      "time": "14:00",
      "imgUrl": "https://...",
      "eventMedium": "virtual",
      "totalSlots": 100,
      "attendees": ["user_id_1", "user_id_2"],
      "organizerId": "organizer_user_id",
      "createdAt": "2024-01-01T10:00:00Z"
    }
  ]
}
```

---

### POST `/events`
Create a new event (requires authentication)

**Headers:**
```
Authorization: Bearer <idToken>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Tech Workshop",
  "description": "Learn React and Node.js",
  "date": "2024-03-15",
  "time": "14:00",
  "imgUrl": "https://example.com/image.jpg",
  "eventMedium": "virtual",
  "totalSlots": 50
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Event created successfully",
  "eventId": "new_event_id"
}
```

---

### GET `/events/{eventId}`
Get event details by ID

**Example:**
```
GET /events/event_id_123
```

**Response (200):**
```json
{
  "success": true,
  "event": {
    "id": "event_id_123",
    "title": "Tech Meetup",
    "description": "An amazing tech event",
    "date": "2024-03-15T00:00:00Z",
    "time": "14:00",
    "imgUrl": "https://...",
    "eventMedium": "virtual",
    "totalSlots": 100,
    "attendees": ["user_id_1", "user_id_2"],
    "organizerId": "organizer_user_id"
  }
}
```

---

### PUT `/events/{eventId}`
Update event (only organizer can update)

**Headers:**
```
Authorization: Bearer <idToken>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "totalSlots": 75
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Event updated",
  "event": { /* updated event object */ }
}
```

---

### DELETE `/events/{eventId}`
Delete event (only organizer can delete)

**Headers:**
```
Authorization: Bearer <idToken>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Event deleted"
}
```

---

## Event Signups Endpoints

### POST `/events/signup`
Sign up for an event

**Headers:**
```
Authorization: Bearer <idToken>
Content-Type: application/json
```

**Request Body:**
```json
{
  "eventId": "event_id_123",
  "email": "user@example.com"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Successfully signed up for event",
  "signupId": "signup_doc_id"
}
```

**Errors:**
- `400`: User already signed up
- `404`: Event not found

---

### GET `/events/signup`
Get all signups for an event

**Query Parameters:**
- `eventId` (required): The event ID

**Example:**
```
GET /events/signup?eventId=event_id_123
```

**Response (200):**
```json
{
  "success": true,
  "signups": [
    {
      "id": "signup_id",
      "eventId": "event_id_123",
      "userId": "user_id",
      "email": "user@example.com",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### DELETE `/events/signup`
Cancel event signup

**Headers:**
```
Authorization: Bearer <idToken>
Content-Type: application/json
```

**Request Body:**
```json
{
  "eventId": "event_id_123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Signup canceled"
}
```

---

## File Upload Endpoints

### POST `/uploads/image`
Upload image to Firebase Storage

**Headers:**
```
Authorization: Bearer <idToken>
Content-Type: multipart/form-data
```

**Form Data:**
- `image` (required): Image file
- `folder` (optional): Destination folder (default: "uploads")

**Response (201):**
```json
{
  "success": true,
  "message": "Image uploaded successfully",
  "url": "https://storage.googleapis.com/bucket/path/to/image.jpg",
  "fileName": "folder/userId/timestamp-filename.jpg"
}
```

**Max Size:** 25MB (Firebase Storage limit)

---

## Jobs/Careers Endpoints

### GET `/jobs`
Get all job postings

**Query Parameters:**
- `limit` (optional): Number of jobs to fetch (default: 50)

**Response (200):**
```json
{
  "success": true,
  "jobs": [
    {
      "id": "job_id",
      "title": "Senior Developer",
      "description": "Looking for experienced developers",
      "salary": "100k-150k",
      "location": "Remote",
      "postedBy": "admin_user_id",
      "createdAt": "2024-01-01T10:00:00Z"
    }
  ]
}
```

---

### POST `/jobs`
Create job posting (requires authentication)

**Headers:**
```
Authorization: Bearer <idToken>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Full Stack Developer",
  "description": "Seeking talented developers",
  "salary": "100k-150k",
  "location": "Remote",
  "Requirements": ["React", "Node.js", "Firebase"]
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Job posted successfully",
  "jobId": "new_job_id"
}
```

---

## Courses Endpoints

### GET `/courses`
Get all courses

**Query Parameters:**
- `category` (optional): Filter by category (BASI, CASI, CCSA, PASI)
- `limit` (optional): Number of courses (default: 50)

**Example:**
```
GET /courses?category=BASI&limit=20
```

**Response (200):**
```json
{
  "success": true,
  "courses": [
    {
      "id": "course_id",
      "title": "Pilates Basics",
      "category": "BASI",
      "description": "Learn pilates fundamentals",
      "modules": [],
      "createdAt": "2024-01-01T10:00:00Z"
    }
  ]
}
```

---

## Error Codes Reference

| Status | Error | Meaning |
|--------|-------|---------|
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Internal server error |

---

## Common Response Patterns

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

---

## Rate Limiting

- No explicit rate limiting currently
- Firebase has built-in quotas
- Implement client-side request throttling for better UX

---

## CORS

CORS is handled by Next.js. Requests from same domain are allowed by default.

---

## Best Practices

1. **Always validate input** before sending to API
2. **Use the provided hooks** (useAuth, useEvents, useProfile) for cleaner code
3. **Handle errors gracefully** in UI with user-friendly messages
4. **Store sensitive data** only in HTTP-only cookies or sessionStorage
5. **Log requests** for debugging in development mode
6. **Test thoroughly** with different edge cases

---

## Support

For API issues or clarifications, refer to:
- [BACKEND_SETUP.md](./BACKEND_SETUP.md)
- [INTEGRATION_EXAMPLES.md](./INTEGRATION_EXAMPLES.md)
- Firebase Documentation: https://firebase.google.com/docs
