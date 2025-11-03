# JobTrackr

A web application to track and manage your job applications. Build with **React**, **Node.js**, **Express**, **MongoDB**, **Tailwind CSS**, and **Framer Motion**. 

---

## 📝 Features

- **Add/Edit/Delete Jobs**: Keep track of all your applications.
- **Filter Jobs by Status**: Applied, Interview, Offer, Rejected.
- **Visualize Data**: Pie chart for job status distribution, bar chart for applications over time.
- **User Authentication**: Signup/Login with JWT tokens.
- **Responsive Design**: Works well on desktop and mobile devices.
- **Smooth Animations**: Transition between job list and chart views.

---

## 💻 Tech Stack

- **Frontend**: React, React Router, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **API Calls**: Axios
- **Charts**: Recharts

---

## 📸 Screenshots

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)

---

## 🚀 Installation

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/JobTrackr.git
cd JobTrackr 
```

2. Install dependencies:
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```
3. Create a .env file in the backend folder:
```bash
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

4. Run the project:
```bash
# Backend
cd backend
npm run dev

# Frontend
cd ../frontend
npm run dev
```


## 📁 Folder Structure

```bash
JobTrackr/
│
├─ backend/          # Express server, MongoDB models, routes
├─ frontend/         # React app, pages, components
├─ README.md
└─ .gitignore
```