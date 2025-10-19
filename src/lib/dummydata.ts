// 👤 Users
export const users = [
  {
    id: "u1",
    name: "Hasan Nabil",
    email: "nabil@example.com",
    avatar_url: "https://s3.amazonaws.com/devapp/avatars/nabil.png",
    bio: "Frontend SWE, loves React & Next.js",
    username: "nabil_dev",
    position: "Software Engineer L3",
    industry: "Tech",
    cv: "https://s3.amazonaws.com/devapp/cv/nabil.pdf",
    created_at: "2025-10-01T10:00:00Z",
    followers: ["u2", "u3"], // Sarah + John follow Nabil
    following: ["u2"],       // Nabil follows Sarah
    connections: ["u2"]      // mutual follow with Sarah
  },
  {
    id: "u2",
    name: "Sarah Ahmed",
    email: "sarah@example.com",
    avatar_url: "https://s3.amazonaws.com/devapp/avatars/sarah.png",
    bio: "Fullstack dev, JS/TS geek",
    username: "sarah_codes",
    position: "Fullstack Engineer",
    industry: "FinTech",
    cv: null,
    created_at: "2025-09-25T12:00:00Z",
    followers: ["u1"],     // Nabil follows Sarah
    following: ["u1"],     // Sarah follows Nabil
    connections: ["u1"]    // mutual
  },
  {
    id: "u3",
    name: "John Doe",
    email: "john@example.com",
    avatar_url: "https://s3.amazonaws.com/devapp/avatars/john.png",
    bio: "Backend specialist, NestJS fan",
    username: "john_backend",
    position: "Backend Engineer",
    industry: "HealthTech",
    cv: null,
    created_at: "2025-09-20T09:30:00Z",
    followers: [],        // none
    following: ["u1"],    // John follows Nabil
    connections: []       // no mutual
  }
];


// 📝 Posts
export const posts = [
  {
    id: "p1",
    user_id: "u1",
    content: "Just finished integrating Google Auth in my NestJS app 🚀",
    image_url: "https://s3.amazonaws.com/devapp/posts/post1.png",
    created_at: "2025-10-01T14:00:00Z",
    likes: ["u2", "u3"], // Sarah + John liked
    comments: ["c1", "c2"] // top-level comments
  },
  {
    id: "p2",
    user_id: "u2",
    content: "Exploring serverless with AWS Lambda, pretty exciting! ⚡",
    image_url: null,
    created_at: "2025-10-02T08:00:00Z",
    likes: [],
    comments: []
  },
  {
    id: "p3",
    user_id: "u3",
    content: "Database migrations made simple with Prisma 💾",
    image_url: "https://s3.amazonaws.com/devapp/posts/post2.png",
    created_at: "2025-10-02T11:30:00Z",
    likes: ["u1"],
    comments: ["c3"]
  }
];


// 💬 Comments (supports nested replies via parent_id)
export const comments = [
  {
    id: "c1",
    post_id: "p1",
    user_id: "u3",
    parent_id: null, // top-level
    content: "Nice work! Did you use Passport.js or NextAuth?",
    created_at: "2025-10-01T15:00:00Z",
    replies: ["c4"] // John’s comment got a reply
  },
  {
    id: "c2",
    post_id: "p1",
    user_id: "u2",
    parent_id: null,
    content: "Love this 🚀 I need to try NestJS soon.",
    created_at: "2025-10-01T15:10:00Z",
    replies: []
  },
  {
    id: "c3",
    post_id: "p3",
    user_id: "u1",
    parent_id: null,
    content: "Totally agree, Prisma saves so much time!",
    created_at: "2025-10-02T12:00:00Z",
    replies: []
  },
  {
    id: "c4",
    post_id: "p1",
    user_id: "u1",
    parent_id: "c1", // reply to John’s comment
    content: "Thanks John! I used Passport.js with JWT here.",
    created_at: "2025-10-01T15:20:00Z",
    replies: []
  }
];


// 🔔 Notifications
export const notifications = [
  {
    id: "n1",
    user_id: "u1", // Nabil
    type: "like",
    entity_id: "p1",
    is_read: false,
    message: "Sarah Ahmed liked your post",
    created_at: "2025-10-02T09:00:00Z"
  },
  {
    id: "n2",
    user_id: "u1",
    type: "comment",
    entity_id: "p1",
    is_read: false,
    message: "John Doe commented on your post",
    created_at: "2025-10-02T09:15:00Z"
  },
  {
    id: "n3",
    user_id: "u1",
    type: "follow",
    entity_id: "u3",
    is_read: true,
    message: "John Doe started following you",
    created_at: "2025-10-02T10:00:00Z"
  },
  {
    id: "n4",
    user_id: "u3",
    type: "connection",
    entity_id: "u1",
    is_read: false,
    message: "You and Hasan Nabil are now connected",
    created_at: "2025-10-02T11:00:00Z"
  }
];