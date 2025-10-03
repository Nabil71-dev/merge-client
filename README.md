# Merge  
A developer-centric social networking platform inspired by LinkedIn + daily.dev.  
Users can share posts, follow others, and build meaningful connections.  

---

## 🚀 Tech Stack
- [Next.js 15](https://nextjs.org/) (App Router, SSR/SSG/ISR/CSR mix)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) for UI components
- [TanStack Query](https://tanstack.com/query/latest) for data fetching & caching
---

## 📦 Features (MVP)
- 🔐 Authentication (login/signup, profile management)
- 👥 Follow/unfollow, connections, followers/following counts
- 📝 Post creation (text + media + tags)
- 💬 Engagement (like, comment, share/repost)
- 🔔 Notifications (likes, comments, follows, thread activity)
- 🏷️ Tag discovery (browse by tags, trending topics)
- 📰 Personalized + trending feed
---

## 🛠️ Getting Started

### Prerequisites
- Node.js >= 20
- pnpm / npm / yarn

### Installation
```bash
git clone https://github.com/Nabil71-dev/merge-client.git
cd merge
npm install
npm run dev
```
---

```bash
src/
 ├─ app/             # Next.js App Router
 ├─ components/      # Reusable UI
 ├─ lib/             # Utilities (api, auth)
 ├─ store/           # React Query, global state
 ├─ types/           # TS types/interfaces
 └─ styles/          # Tailwind globals
```