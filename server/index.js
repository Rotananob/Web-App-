const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Firebase Admin
let firebaseInitialized = false;
if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
  try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    firebaseInitialized = true;
    console.log('Firebase Admin initialized successfully');
  } catch (error) {
    console.log('Firebase Admin not initialized. Please add FIREBASE_SERVICE_ACCOUNT_KEY to .env');
  }
} else {
  console.log('Firebase Admin not initialized. Please add FIREBASE_SERVICE_ACCOUNT_KEY to .env');
}

// Get Firestore database
const getDb = () => {
  if (!firebaseInitialized) {
    throw new Error('Firebase not initialized');
  }
  return admin.firestore();
};

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    firebase: firebaseInitialized ? 'connected' : 'not configured' 
  });
});

// Get all locations
app.get('/api/locations', async (req, res) => {
  try {
    if (!firebaseInitialized) {
      return res.status(503).json({ error: 'Firebase not configured' });
    }

    const db = getDb();
    const { type, search } = req.query;
    
    let query = db.collection('locations');
    
    if (type) {
      query = query.where('type', '==', type);
    }
    
    const snapshot = await query.get();
    let locations = [];
    
    snapshot.forEach(doc => {
      locations.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    // Filter by search term if provided
    if (search) {
      const searchLower = search.toLowerCase();
      locations = locations.filter(loc => 
        loc.name?.toLowerCase().includes(searchLower) ||
        loc.address?.toLowerCase().includes(searchLower) ||
        loc.description?.toLowerCase().includes(searchLower)
      );
    }
    
    res.json(locations);
  } catch (error) {
    console.error('Error fetching locations:', error);
    res.status(500).json({ error: 'Failed to fetch locations' });
  }
});

// Get location by ID
app.get('/api/locations/:id', async (req, res) => {
  try {
    if (!firebaseInitialized) {
      return res.status(503).json({ error: 'Firebase not configured' });
    }

    const db = getDb();
    const doc = await db.collection('locations').doc(req.params.id).get();
    
    if (!doc.exists) {
      return res.status(404).json({ error: 'Location not found' });
    }
    
    res.json({
      id: doc.id,
      ...doc.data()
    });
  } catch (error) {
    console.error('Error fetching location:', error);
    res.status(500).json({ error: 'Failed to fetch location' });
  }
});

// Add new location
app.post('/api/locations', async (req, res) => {
  try {
    if (!firebaseInitialized) {
      return res.status(503).json({ error: 'Firebase not configured' });
    }

    const db = getDb();
    const { name, type, latitude, longitude, address, description, phone, website } = req.body;
    
    if (!name || !type || !latitude || !longitude) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const locationData = {
      name,
      type,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      address: address || '',
      description: description || '',
      phone: phone || '',
      website: website || '',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };
    
    const docRef = await db.collection('locations').add(locationData);
    res.status(201).json({ id: docRef.id, ...locationData });
  } catch (error) {
    console.error('Error adding location:', error);
    res.status(500).json({ error: 'Failed to add location' });
  }
});

// Update location
app.put('/api/locations/:id', async (req, res) => {
  try {
    if (!firebaseInitialized) {
      return res.status(503).json({ error: 'Firebase not configured' });
    }

    const db = getDb();
    const updateData = {
      ...req.body,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };
    
    // Convert coordinates to numbers if present
    if (updateData.latitude) updateData.latitude = parseFloat(updateData.latitude);
    if (updateData.longitude) updateData.longitude = parseFloat(updateData.longitude);
    
    await db.collection('locations').doc(req.params.id).update(updateData);
    const updatedDoc = await db.collection('locations').doc(req.params.id).get();
    
    res.json({
      id: updatedDoc.id,
      ...updatedDoc.data()
    });
  } catch (error) {
    console.error('Error updating location:', error);
    res.status(500).json({ error: 'Failed to update location' });
  }
});

// Delete location
app.delete('/api/locations/:id', async (req, res) => {
  try {
    if (!firebaseInitialized) {
      return res.status(503).json({ error: 'Firebase not configured' });
    }

    const db = getDb();
    await db.collection('locations').doc(req.params.id).delete();
    res.json({ message: 'Location deleted successfully' });
  } catch (error) {
    console.error('Error deleting location:', error);
    res.status(500).json({ error: 'Failed to delete location' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

