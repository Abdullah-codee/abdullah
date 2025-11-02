// Chatbot Configuration
const CHATBOT_CONFIG = {
    agencyName: "Stack E Systems",
    liveChatMode: false, // Set to true when you want to take over the chat
    typingDelay: 1000,
    responses: {
        services: {
            text: "We offer comprehensive web design services including:",
            options: [
                "🎨 Custom Website Design",
                "💻 Responsive Web Development",
                "🛒 E-commerce Solutions",
                "📱 Mobile App Development",
                "🔍 SEO Optimization",
                "🎯 Digital Marketing",
                "🔧 Website Maintenance"
            ],
            followUp: "Which service interests you the most?"
        },
        pricing: {
            text: "Our pricing is flexible and tailored to your needs:",
            options: [
                "💼 Basic Package - Starting at $999",
                "🚀 Professional Package - Starting at $2,499",
                "⭐ Enterprise Package - Custom pricing"
            ],
            followUp: "Would you like a detailed quote for your project?"
        },
        portfolio: {
            text: "We've successfully delivered 100+ projects across various industries!",
            options: [
                "🏢 Corporate Websites",
                "🛍️ E-commerce Stores",
                "📰 News & Blogs",
                "🎓 Educational Platforms",
                "🏥 Healthcare Solutions"
            ],
            followUp: "Would you like to see examples from any specific category?"
        },
        contact: {
            text: "We'd love to hear from you! Here's how to reach us:",
            options: [
                "📧 Email: info@stackesystems.com",
                "📞 Phone: +1 (555) 123-4567",
                "💬 Live Chat: Available now!",
                "📍 Office: 123 Tech Street, Silicon Valley"
            ],
            followUp: "How would you prefer to be contacted?"
        },
        default: {
            text: "I'm here to help! I can assist you with:",
            options: [
                "Our Services",
                "Pricing Information",
                "Portfolio Examples",
                "Contact Details"
            ],
            followUp: "What would you like to know more about?"
        }
    }
};

// DOM Elements
const chatToggleBtn = document.getElementById('chat-toggle-btn');
const chatWindow = document.getElementById('chat-window');
const minimizeBtn = document.getElementById('minimize-btn');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');
const notificationBadge = document.getElementById('notification-badge');

// State
let messageHistory = [];
let isTyping = false;

// Initialize Chatbot
function initChatbot() {
    // Event Listeners
    chatToggleBtn.addEventListener('click', toggleChat);
    minimizeBtn.addEventListener('click', toggleChat);
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Quick Reply Buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-reply-btn')) {
            const reply = e.target.getAttribute('data-reply');
            handleQuickReply(reply);
        }
    });

    // Load chat history from localStorage
    loadChatHistory();
}

// Toggle Chat Window
function toggleChat() {
    chatWindow.classList.toggle('active');
    chatToggleBtn.classList.toggle('active');
    
    if (chatWindow.classList.contains('active')) {
        chatInput.focus();
        notificationBadge.style.display = 'none';
        scrollToBottom();
    }
}

// Send Message
function sendMessage() {
    const message = chatInput.value.trim();
    
    if (message === '' || isTyping) return;
    
    // Add user message
    addMessage(message, 'user');
    chatInput.value = '';
    
    // Save to history
    messageHistory.push({ type: 'user', text: message, timestamp: Date.now() });
    saveChatHistory();
    
    // Process message
    if (CHATBOT_CONFIG.liveChatMode) {
        handleLiveChatMode(message);
    } else {
        processUserMessage(message);
    }
}

// Add Message to Chat
function addMessage(text, type, options = null, followUp = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = type === 'bot' ? 'SE' : 'You';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const textP = document.createElement('p');
    textP.textContent = text;
    content.appendChild(textP);
    
    // Add options if provided
    if (options && options.length > 0) {
        const optionsP = document.createElement('p');
        optionsP.innerHTML = options.map(opt => `• ${opt}`).join('<br>');
        content.appendChild(optionsP);
    }
    
    // Add follow-up question
    if (followUp) {
        const followUpP = document.createElement('p');
        followUpP.textContent = followUp;
        followUpP.style.fontWeight = '500';
        content.appendChild(followUpP);
    }
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    chatMessages.appendChild(messageDiv);
    
    scrollToBottom();
}

// Handle Quick Reply
function handleQuickReply(reply) {
    // Remove all quick reply buttons
    document.querySelectorAll('.quick-replies').forEach(el => el.remove());
    
    // Add user message
    const replyText = reply.charAt(0).toUpperCase() + reply.slice(1);
    addMessage(`Tell me about ${replyText}`, 'user');
    
    // Save to history
    messageHistory.push({ type: 'user', text: replyText, timestamp: Date.now() });
    saveChatHistory();
    
    // Show bot response
    showTypingIndicator();
    setTimeout(() => {
        hideTypingIndicator();
        const response = CHATBOT_CONFIG.responses[reply] || CHATBOT_CONFIG.responses.default;
        addMessage(response.text, 'bot', response.options, response.followUp);
        
        messageHistory.push({ type: 'bot', text: response.text, timestamp: Date.now() });
        saveChatHistory();
    }, CHATBOT_CONFIG.typingDelay);
}

// Process User Message
function processUserMessage(message) {
    showTypingIndicator();
    
    setTimeout(() => {
        hideTypingIndicator();
        
        const lowerMessage = message.toLowerCase();
        let response;
        
        // Keyword matching
        if (lowerMessage.includes('service') || lowerMessage.includes('what do you do') || lowerMessage.includes('offer')) {
            response = CHATBOT_CONFIG.responses.services;
        } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('pricing') || lowerMessage.includes('package')) {
            response = CHATBOT_CONFIG.responses.pricing;
        } else if (lowerMessage.includes('portfolio') || lowerMessage.includes('work') || lowerMessage.includes('example') || lowerMessage.includes('project')) {
            response = CHATBOT_CONFIG.responses.portfolio;
        } else if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('phone') || lowerMessage.includes('reach')) {
            response = CHATBOT_CONFIG.responses.contact;
        } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            addMessage(`Hello! 👋 Welcome to ${CHATBOT_CONFIG.agencyName}! How can I help you today?`, 'bot');
            messageHistory.push({ type: 'bot', text: 'Greeting', timestamp: Date.now() });
            saveChatHistory();
            return;
        } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
            addMessage("You're welcome! Feel free to ask if you have any other questions. 😊", 'bot');
            messageHistory.push({ type: 'bot', text: 'Thanks response', timestamp: Date.now() });
            saveChatHistory();
            return;
        } else {
            response = CHATBOT_CONFIG.responses.default;
        }
        
        addMessage(response.text, 'bot', response.options, response.followUp);
        messageHistory.push({ type: 'bot', text: response.text, timestamp: Date.now() });
        saveChatHistory();
    }, CHATBOT_CONFIG.typingDelay);
}

// Handle Live Chat Mode
function handleLiveChatMode(message) {
    showTypingIndicator();
    
    setTimeout(() => {
        hideTypingIndicator();
        addMessage("Thank you for your message! An agent will respond shortly. In the meantime, you can also reach us at info@stackesystems.com", 'bot');
        
        // Here you would typically send the message to your backend/admin panel
        console.log('Live Chat Message:', message);
        
        messageHistory.push({ type: 'bot', text: 'Live chat pending', timestamp: Date.now() });
        saveChatHistory();
    }, CHATBOT_CONFIG.typingDelay);
}

// Show Typing Indicator
function showTypingIndicator() {
    isTyping = true;
    typingIndicator.style.display = 'flex';
    scrollToBottom();
}

// Hide Typing Indicator
function hideTypingIndicator() {
    isTyping = false;
    typingIndicator.style.display = 'none';
}

// Scroll to Bottom
function scrollToBottom() {
    setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 100);
}

// Save Chat History
function saveChatHistory() {
    try {
        localStorage.setItem('chatbot_history', JSON.stringify(messageHistory));
    } catch (e) {
        console.error('Failed to save chat history:', e);
    }
}

// Load Chat History
function loadChatHistory() {
    try {
        const saved = localStorage.getItem('chatbot_history');
        if (saved) {
            messageHistory = JSON.parse(saved);
            // Optionally restore messages (commented out to start fresh each time)
            // messageHistory.forEach(msg => {
            //     addMessage(msg.text, msg.type);
            // });
        }
    } catch (e) {
        console.error('Failed to load chat history:', e);
    }
}

// Enable Live Chat Mode (call this function when you want to take over)
function enableLiveChatMode() {
    CHATBOT_CONFIG.liveChatMode = true;
    document.getElementById('agent-status').textContent = 'Live Agent';
    addMessage("A live agent has joined the chat! 👋", 'bot');
}

// Disable Live Chat Mode
function disableLiveChatMode() {
    CHATBOT_CONFIG.liveChatMode = false;
    document.getElementById('agent-status').textContent = 'Online';
}

// Admin Functions (for you to send messages as live agent)
function sendAdminMessage(message) {
    addMessage(message, 'bot');
    messageHistory.push({ type: 'bot', text: message, timestamp: Date.now() });
    saveChatHistory();
}

// Export functions for external use
window.chatbotAPI = {
    enableLiveChatMode,
    disableLiveChatMode,
    sendAdminMessage,
    getMessageHistory: () => messageHistory
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', initChatbot);

// Show notification after 3 seconds if chat is not opened
setTimeout(() => {
    if (!chatWindow.classList.contains('active')) {
        notificationBadge.style.display = 'flex';
    }
}, 3000);
