# 🚀 Real-time Chatbot Test (Next.js + Firebase + LINE Webhook)

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&pause=1000&color=00C2FF&center=true&vCenter=true&width=600&lines=Real-time+Chat+System;Firebase+Realtime+Database;LINE+Webhook+Integration;Next.js+Fullstack+App" />
</p>


---

## 🧠 Project Overview

Real-time Chatbot Test คือระบบแชทแบบเรียลไทม์ที่ใช้ Firebase Realtime Database ร่วมกับ LINE Webhook  
เพื่อทดสอบการรับ-ส่งข้อความ และการทำงานของ Bot แบบอัตโนมัติ

---

## ✨ Key Features

- ⚡ Real-time Message Sync (Firebase RTDB)
- 🔐 Social Login (LINE & Facebook via NextAuth)
- 🤖 Automated Bot Reply (API Routes)
- 🔗 LINE Webhook Integration

---

## 🗂️ Folder Structure

```bash
.
├── app/
│   ├── chat/
│   ├── api/
│   │   ├── webhook/
│   │   ├── bot/
│   │   └── auth/
├── components/
├── lib/
├── public/
└── styles/
```

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

---

## 🔑 Environment Variables

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_DATABASE_URL=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=

NEXTAUTH_SECRET=
NEXTAUTH_URL=

LINE_CLIENT_ID=
LINE_CLIENT_SECRET=

FACEBOOK_CLIENT_ID=
FACEBOOK_CLIENT_SECRET=

LINE_CHANNEL_ACCESS_TOKEN=
LINE_CHANNEL_SECRET=
```

---

## ☁️ Deployment

Deploy ได้ง่ายผ่าน Vercel  
อย่าลืมตั้ง Webhook URL:

```
https://your-domain.com/api/webhook
```

---

## 📊 Stats

![GitHub stats](https://github-readme-stats.vercel.app/api?username=USERNAME&show_icons=true&theme=tokyonight)

---

<p align="center">
  Built with ❤️ using Next.js + Firebase
</p>
