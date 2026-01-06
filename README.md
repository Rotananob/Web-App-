# ស្វែងរកទីតាំងនៅកម្ពុជា
## Location Search Cambodia

គម្រោងវេបសាយសម្រាប់ស្វែងរកទីតាំងនានានៅក្នុងប្រទេសកម្ពុជា រួមមានហាង សាលារៀន និងទីតាំងអាជីវកម្មផ្សេងៗ។

A website project for searching locations in Cambodia, including shops, schools, and various business locations.

## បច្ចេកទេស (Technologies)

- **Frontend**: React.js
- **Backend**: Node.js (Express)
- **Database**: Firebase Firestore
- **Maps**: OpenStreetMap (via Leaflet)

## តម្រូវការ (Requirements)

- Node.js (v14 or higher)
- npm or yarn
- Firebase project (for database)

## ការដំឡើង (Installation)

1. **ដំឡើង dependencies ទាំងអស់:**
   ```bash
   npm run install-all
   ```

   ឬដំឡើងដោយឡែក:
   ```bash
   npm install
   cd client && npm install
   cd ../server && npm install
   ```

2. **កំណត់ Firebase Backend:**
   
   - បង្កើត Firebase project នៅ [Firebase Console](https://console.firebase.google.com/)
   - ទាញយក Service Account Key:
     - ទៅ Project Settings > Service Accounts
     - ចុច "Generate new private key"
     - រក្សាទុក JSON file
   
   - បង្កើត file `.env` នៅក្នុង folder `server/`:
     ```env
     PORT=5000
     FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}
     ```
   
   - ឬ copy `server/.env.example` ទៅ `server/.env` ហើយបំពេញព័ត៌មាន

3. **កំណត់ Firebase Frontend (Optional):**
   
   - បង្កើត file `.env` នៅក្នុង folder `client/`:
     ```env
     REACT_APP_API_URL=http://localhost:5000/api
     REACT_APP_FIREBASE_API_KEY=your-api-key
     REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
     REACT_APP_FIREBASE_PROJECT_ID=your-project-id
     REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
     REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
     REACT_APP_FIREBASE_APP_ID=your-app-id
     ```
   
   - ឬ copy `client/.env.example` ទៅ `client/.env` ហើយបំពេញព័ត៌មាន

## ការដំណើរការ (Running the Project)

**ដំណើរការទាំង Frontend និង Backend:**
```bash
npm run dev
```

**ដំណើរការដោយឡែក:**

Backend:
```bash
npm run server
# ឬ
cd server && npm start
```

Frontend:
```bash
npm run client
# ឬ
cd client && npm start
```

## រចនាសម្ព័ន្ធ Project (Project Structure)

```
.
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── firebase/      # Firebase config
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── index.js           # Express server
│   └── package.json
├── package.json
└── README.md
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/locations` - Get all locations (with optional `?type=shop&search=term`)
- `GET /api/locations/:id` - Get location by ID
- `POST /api/locations` - Add new location
- `PUT /api/locations/:id` - Update location
- `DELETE /api/locations/:id` - Delete location

## Location Types

- `shop` - ហាង
- `school` - សាលារៀន
- `business` - អាជីវកម្ម

## Features

- ✅ ស្វែងរកទីតាំង (Location search)
- ✅ តម្រងតាមប្រភេទ (Filter by type)
- ✅ ផែនទី OpenStreetMap (OpenStreetMap integration)
- ✅ បង្ហាញទីតាំងនៅលើផែនទី (Map markers)
- ✅ ព័ត៌មានលម្អិតទីតាំង (Location details)
- ✅ Firebase integration

## License

MIT

