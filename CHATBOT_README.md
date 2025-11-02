# Stack E Systems Chatbot

A professional, AI-powered chatbot for your website design agency with live chat takeover capability.

## 🚀 Features

- **Automated Responses**: Handles common queries about services, pricing, portfolio, and contact information
- **Live Chat Mode**: You can take over the conversation at any time
- **Smart Keyword Detection**: Understands user intent and provides relevant responses
- **Quick Reply Buttons**: Easy navigation for users
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Chat History**: Saves conversation history in browser localStorage
- **Typing Indicators**: Shows when the bot is "thinking"
- **Notification Badge**: Alerts users to start a conversation
- **Beautiful UI**: Modern gradient design with smooth animations

## 📁 Files Included

1. **chatbot.html** - Standalone demo page
2. **chatbot-widget.html** - Widget code to integrate into existing pages
3. **chatbot-style.css** - All styling for the chatbot
4. **chatbot.js** - Chatbot logic and functionality

## 🔧 Installation

### Option 1: Add to Existing Pages

Copy the content from `chatbot-widget.html` and paste it just before the closing `</body>` tag on any page:

```html
<!-- Your existing page content -->

<!-- Chatbot Widget (paste this before </body>) -->
<link rel="stylesheet" href="chatbot-style.css">
<div id="chatbot-container">
    <!-- ... widget code ... -->
</div>
<script src="chatbot.js"></script>

</body>
</html>
```

### Option 2: Test Standalone

Open `chatbot.html` in your browser to see the chatbot in action.

## 🎨 Customization

### Change Colors

Edit `chatbot-style.css` and modify the gradient colors:

```css
/* Change the main gradient (purple theme) */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* To blue theme */
background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);

/* To green theme */
background: linear-gradient(135deg, #10b981 0%, #059669 100%);
```

### Modify Responses

Edit `chatbot.js` and update the `CHATBOT_CONFIG.responses` object:

```javascript
const CHATBOT_CONFIG = {
    agencyName: "Stack E Systems",
    responses: {
        services: {
            text: "Your custom text here",
            options: ["Option 1", "Option 2"],
            followUp: "Your follow-up question?"
        }
        // ... add more responses
    }
};
```

### Add New Keywords

In `chatbot.js`, find the `processUserMessage` function and add new conditions:

```javascript
if (lowerMessage.includes('your-keyword')) {
    response = CHATBOT_CONFIG.responses.yourResponse;
}
```

## 💬 Live Chat Mode

### Enable Live Chat

Open your browser console (F12) and type:

```javascript
chatbotAPI.enableLiveChatMode()
```

This will:
- Change status to "Live Agent"
- Notify the user that a live agent has joined
- Queue messages for you to respond to

### Send Messages as Admin

```javascript
chatbotAPI.sendAdminMessage("Hello! I'm here to help you personally.")
```

### View Chat History

```javascript
chatbotAPI.getMessageHistory()
```

### Disable Live Chat

```javascript
chatbotAPI.disableLiveChatMode()
```

## 🔌 Backend Integration (Optional)

To connect the chatbot to your backend for real live chat:

1. **Modify the `handleLiveChatMode` function** in `chatbot.js`:

```javascript
function handleLiveChatMode(message) {
    // Send to your backend
    fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            message: message,
            userId: getUserId(), // implement this
            timestamp: Date.now()
        })
    });
    
    // Show confirmation to user
    addMessage("An agent will respond shortly!", 'bot');
}
```

2. **Create a WebSocket connection** for real-time messaging:

```javascript
const socket = new WebSocket('ws://your-server.com/chat');

socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    addMessage(data.message, 'bot');
};
```

3. **Build an admin panel** where you can:
   - See all active chats
   - Respond to users in real-time
   - View chat history
   - Manage chatbot settings

## 📱 Responsive Breakpoints

The chatbot automatically adapts to different screen sizes:

- **Desktop**: 380px width, 600px height
- **Mobile**: Full width minus 40px margin, full height minus 100px

## 🎯 Best Practices

1. **Response Time**: Keep automated responses under 2 seconds
2. **Message Length**: Keep bot messages concise (2-3 sentences max)
3. **Quick Replies**: Offer 3-4 quick reply options maximum
4. **Live Chat**: Respond within 1-2 minutes when in live mode
5. **Personalization**: Use the user's name if collected
6. **Fallback**: Always have a default response for unrecognized queries

## 🐛 Troubleshooting

### Chatbot doesn't appear
- Check that all three files (HTML, CSS, JS) are in the same directory
- Verify file paths in the HTML are correct
- Check browser console for errors (F12)

### Styles look broken
- Ensure `chatbot-style.css` is loaded before the widget HTML
- Clear browser cache (Ctrl+F5)
- Check for CSS conflicts with existing styles

### Messages not sending
- Check browser console for JavaScript errors
- Verify the `chatbot.js` file is loaded
- Test in a different browser

## 🔒 Privacy & Data

- Chat history is stored in browser localStorage (client-side only)
- No data is sent to external servers by default
- Users can clear history by clearing browser data
- Implement your own backend for persistent storage

## 📊 Analytics (Optional)

Track chatbot usage by adding analytics:

```javascript
// In chatbot.js, add to sendMessage function
function sendMessage() {
    // ... existing code ...
    
    // Track with Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'chatbot_message', {
            'event_category': 'Chatbot',
            'event_label': message
        });
    }
}
```

## 🚀 Advanced Features to Add

1. **File Upload**: Allow users to send images/documents
2. **Voice Input**: Add speech-to-text capability
3. **Multi-language**: Support multiple languages
4. **Sentiment Analysis**: Detect user mood and adjust responses
5. **AI Integration**: Connect to ChatGPT or other AI services
6. **Appointment Booking**: Integrate calendar scheduling
7. **Payment Processing**: Accept payments through chat
8. **Video Chat**: Escalate to video call

## 📞 Support

For questions or customization help, contact:
- Email: info@stackesystems.com
- Phone: +1 (555) 123-4567

## 📄 License

This chatbot is created for Stack E Systems. Feel free to modify and use for your agency.

---

**Version**: 1.0.0  
**Last Updated**: November 2, 2025  
**Created by**: Stack E Systems Development Team
