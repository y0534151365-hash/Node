// const express = require('express');
// const fetch = require('node-fetch');
// require('dotenv').config();

// const app = express();
// const PORT = process.env.PORT || 3000;

// app.get('/services', async (req, res) => {
//   try {
//     console.log('=== Starting request ===');
//     console.log('API Key exists:', !!process.env.RENDER_API_KEY);
    
//     if (!process.env.RENDER_API_KEY) {
//       console.log('ERROR: API Key is missing!');
//       return res.status(500).json({ error: 'API Key not configured' });
//     }
    
//     console.log('API Key starts with:', process.env.RENDER_API_KEY.substring(0, 10));
//     console.log('Making request to Render API...');
    
//     const response = await fetch('https://api.render.com/v1/services', {
//       method: 'GET',
//       headers: {
//         'Accept': 'application/json',
//         'Authorization': `Bearer ${process.env.RENDER_API_KEY}`
//       }
//     });

//     console.log('Response status:', response.status);
//     console.log('Response OK:', response.ok);

//     if (!response.ok) {
//       const errorText = await response.text();
//       console.error('Error response:', errorText);
//       return res.status(response.status).json({ 
//         error: 'Render API error', 
//         status: response.status,
//         details: errorText 
//       });
//     }

//     const data = await response.json();
//     console.log('Success! Data received');
//     res.json(data);
//   } catch (error) {
//     console.error('Error:', error.message);
//     console.error('Full error:', error);
//     res.status(500).json({ 
//       error: 'Failed to fetch services', 
//       details: error.message 
//     });
//   }
// });

// app.get('/', (req, res) => {
//   res.json({ message: 'Render API App is running!' });
// });

// app.listen(PORT, () => {
//   console.log('Server is running on port', PORT);
//   console.log('Try: http://localhost:' + PORT);
// });

// // מונע סגירה פתאומית
// setInterval(() => {}, 1000000);

const express = require('express');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Endpoint לבדיקה
app.get('/', (req, res) => {
  res.json({ 
    message: 'Render Services API is running!',
    endpoints: {
      services: '/services'
    }
  });
});

// Endpoint שמחזיר את רשימת השירותים
app.get('/services', async (req, res) => {
  try {
    console.log('=== Fetching services from Render ===');
    
    // בדיקה אם יש API Key
    if (!process.env.RENDER_API_KEY) {
      console.error('ERROR: RENDER_API_KEY is missing!');
      return res.status(500).json({ 
        error: 'API Key not configured',
        message: 'Please set RENDER_API_KEY in environment variables'
      });
    }
    
    console.log('API Key exists:', !!process.env.RENDER_API_KEY);
    console.log('Making request to Render API...');
    
    // קריאה ל-Render API
    const response = await fetch('https://api.render.com/v1/services', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${process.env.RENDER_API_KEY}`
      }
    });

    console.log('Response status:', response.status);

    // אם יש שגיאה מה-API
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Render API error:', errorText);
      return res.status(response.status).json({ 
        error: 'Render API error', 
        status: response.status,
        details: errorText 
      });
    }

    // קבלת הנתונים
    const data = await response.json();
    console.log('Success! Services retrieved:', data.length || 0);
    
    // החזרת הנתונים
    res.json({
      success: true,
      count: data.length || 0,
      services: data
    });
    
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch services', 
      details: error.message 
    });
  }
});

// הפעלת השרת
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Try: http://localhost:${PORT}`);
  console.log(`Services endpoint: http://localhost:${PORT}/services`);
});

// מניעת סגירה אוטומטית
setInterval(() => {}, 1000000);