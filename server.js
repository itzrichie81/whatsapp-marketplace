const express = require('express');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Homepage
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>WhatsApp Marketplace Nigeria</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 0;
                    padding: 20px;
                    background: #e5ddd5;
                }
                .container {
                    max-width: 600px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                h1 {
                    color: #075E54;
                    text-align: center;
                }
                .whatsapp-btn {
                    display: inline-block;
                    background: #25D366;
                    color: white;
                    padding: 12px 24px;
                    text-decoration: none;
                    border-radius: 5px;
                    margin-top: 20px;
                }
                .form-group {
                    margin-bottom: 15px;
                }
                label {
                    display: block;
                    margin-bottom: 5px;
                    font-weight: bold;
                }
                input, textarea {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ddd;
                    border-radius: 5px;
                    font-size: 16px;
                }
                button {
                    background: #25D366;
                    color: white;
                    padding: 12px 24px;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 16px;
                }
                .success {
                    background: #d4edda;
                    color: #155724;
                    padding: 15px;
                    border-radius: 5px;
                    margin-top: 20px;
                }
                .whatsapp-link {
                    word-break: break-all;
                    background: #f0f0f0;
                    padding: 10px;
                    border-radius: 5px;
                    margin: 10px 0;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🇳🇬 WhatsApp Marketplace Nigeria</h1>
                <p style="text-align: center;">Connect buyers & sellers directly on WhatsApp</p>
                
                <h2>📢 Sell Your Item</h2>
                <form action="/create-listing" method="POST">
                    <div class="form-group">
                        <label>Your WhatsApp Number *</label>
                        <input type="tel" name="phone" placeholder="08012345678 or 2348012345678" required>
                        <small>Buyers will message you here</small>
                    </div>
                    
                    <div class="form-group">
                        <label>Item Title *</label>
                        <input type="text" name="title" placeholder="e.g., Toyota Camry 2018" required>
                    </div>
                    
                    <div class="form-group">
                        <label>Price (₦) *</label>
                        <input type="number" name="price" placeholder="3500000" required>
                    </div>
                    
                    <div class="form-group">
                        <label>Description</label>
                        <textarea name="description" rows="4" placeholder="Describe your item..."></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label>Location</label>
                        <input type="text" name="location" placeholder="e.g., Ikeja, Lagos">
                    </div>
                    
                    <button type="submit">Generate WhatsApp Link</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

// Handle form submission and generate WhatsApp link
app.post('/create-listing', (req, res) => {
    const { phone, title, price, description, location } = req.body;
    
    // Clean the phone number for Nigeria
    let cleanPhone = phone.replace(/\D/g, ''); // Remove all non-digits
    
    // Format to international format
    if (cleanPhone.startsWith('0')) {
        cleanPhone = '234' + cleanPhone.substring(1);
    } else if (cleanPhone.startsWith('234')) {
        // Already good
    } else if (cleanPhone.startsWith('+234')) {
        cleanPhone = cleanPhone.substring(1);
    } else if (cleanPhone.length === 10) {
        cleanPhone = '234' + cleanPhone;
    }
    
    // Format price with commas
    const formattedPrice = `₦${parseInt(price).toLocaleString('en-NG')}`;
    
    // Create the WhatsApp message
    let message = `Hi! I'm interested in your ${title} listed for ${formattedPrice}.`;
    
    if (description) {
        message += `\n\nDescription: ${description.substring(0, 100)}`;
    }
    
    if (location) {
        message += `\n\nLocation: ${location}`;
    }
    
    message += `\n\nIs it still available?`;
    message += `\n\nThanks!`;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Generate WhatsApp link
    const whatsappLink = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
    
    // Send response with the link
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>WhatsApp Link Generated</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 0;
                    padding: 20px;
                    background: #e5ddd5;
                }
                .container {
                    max-width: 600px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    text-align: center;
                }
                h1 { color: #075E54; }
                .whatsapp-link {
                    background: #f0f0f0;
                    padding: 15px;
                    border-radius: 8px;
                    margin: 20px 0;
                    word-break: break-all;
                }
                .btn {
                    display: inline-block;
                    background: #25D366;
                    color: white;
                    padding: 12px 24px;
                    text-decoration: none;
                    border-radius: 5px;
                    margin: 10px;
                }
                .btn-secondary {
                    background: #075E54;
                }
                .success {
                    background: #d4edda;
                    color: #155724;
                    padding: 15px;
                    border-radius: 5px;
                    margin: 20px 0;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>✅ WhatsApp Link Ready!</h1>
                <div class="success">
                    <strong>Listing Details:</strong><br>
                    📱 Phone: ${phone}<br>
                    📝 Title: ${title}<br>
                    💰 Price: ${formattedPrice}<br>
                    📍 Location: ${location || 'Not specified'}
                </div>
                
                <p>Share this link with buyers. When they click it, WhatsApp will open with a pre-filled message:</p>
                
                <div class="whatsapp-link">
                    <a href="${whatsappLink}" target="_blank">${whatsappLink}</a>
                </div>
                
                <p><strong>📱 On Phone:</strong> Clicking opens WhatsApp<br>
                <strong>💻 On Computer:</strong> Opens WhatsApp Web</p>
                
                <a href="/" class="btn">Post Another Listing</a>
                <a href="${whatsappLink}" target="_blank" class="btn btn-secondary">Test WhatsApp Link →</a>
            </div>
        </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ════════════════════════════════════════
    🚀 WhatsApp Marketplace is running!
    ════════════════════════════════════════
    📱 Visit: http://localhost:${PORT}
    🌍 Target Market: Nigeria
    💚 WhatsApp Integration Ready
    ════════════════════════════════════════
    `);
});