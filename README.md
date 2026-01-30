Contact Manager

A full-stack web application to manage personal contacts. Frontend built with React, backend with Node.js + Express, and MongoDB for storage.

Features:
- Add new contacts (name, phone, optional email)
- View all contacts
- Delete contacts
- Persistent storage using MongoDB
- Simple, responsive interface

Folder Structure:
contact-manager/
  frontend/   - React frontend
  backend/    - Node.js + Express backend
  .gitignore  - Ignored files
  README.md   - This file

Installation:

Backend:
1. Open terminal in backend folder
2. Run: npm install
3. Create .env file with:
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
4. Start server: npm start

Frontend:
1. Open terminal in frontend folder
2. Run: npm install
3. Start React app: npm start
4. Open browser at http://localhost:3000

Usage:
1. Add contacts using the form
2. View contacts under "Your Contacts"
3. Delete contacts using the delete button
4. Contacts are saved in MongoDB and persist on reload

Notes:
- Make sure backend is running before frontend
- Update API URL in frontend if backend port is different

Technologies:
- Frontend: React, CSS
- Backend: Node.js, Express
- Database: MongoDB

License:
MIT License
