// Chatbot Script
class Chatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.responses = {
            greetings: [
                "Hello! 👋 Welcome to our Festival Shop! How can I help you today?",
                "Hi there! 😊 I'm here to help you find what you need!",
                "Welcome! 🎉 What would you like to know about our shop?"
            ],
            products: {
                festivals: "We have amazing collections for Holi and Diwali! 🎊 Click on 'Festival Section' in the menu to explore colors, decorations, sweets, and more!",
                clothes: "Check out our Winter Wear section! 🧥 We have clothes for kids aged 1-12 years. Perfect for keeping your little ones warm!",
                snacks: "Yum! 😋 We offer Namkeen (savory snacks) and traditional Sweets. Browse our Snacks Section to see all varieties!",
                marriage: "We offer complete Marriage Services including Coffee Service ☕, Ice Cream Station 🍦, and Sugarcane Juice Machine 🌿!"
            },
            timing: "We're open Monday to Saturday: 10 AM - 8 PM, Sunday: 11 AM - 6 PM 🕐",
            delivery: "Yes! We deliver to your doorstep. 🚚 Add items to cart and proceed to checkout for delivery options.",
            contact: "📞 Phone: +1 234 567 890\n📧 Email: shop@festival.com\n📍 Address: 123 Festival St.",
            payment: "We accept Cash, Card, UPI, and all digital payment methods! 💳",
            help: "I can help you with:\n• Product information\n• Shop timings\n• Delivery details\n• Contact information\n• Marriage services\nJust ask me anything! 😊"
        };
        
        this.init();
    }

    init() {
        this.createChatbotHTML();
        this.attachEventListeners();
        // Welcome message after 2 seconds
        setTimeout(() => this.addBotMessage(this.getRandomGreeting(), true), 2000);
    }

    createChatbotHTML() {
        const chatbotHTML = `
            <div class="chatbot-container">
                <button class="chatbot-button" id="chatbot-toggle">
                    💬
                    <span class="chatbot-notification" id="chatbot-notification"></span>
                </button>
                <div class="chatbot-window" id="chatbot-window">
                    <div class="chatbot-header">
                        <h3>Festival Shop Assistant</h3>
                        <button class="chatbot-close" id="chatbot-close">×</button>
                    </div>
                    <div class="chatbot-messages" id="chatbot-messages"></div>
                    <div class="chatbot-input-area">
                        <input 
                            type="text" 
                            class="chatbot-input" 
                            id="chatbot-input" 
                            placeholder="Type your message..."
                            autocomplete="off"
                        />
                        <button class="chatbot-send" id="chatbot-send">▶</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }

    attachEventListeners() {
        const toggleBtn = document.getElementById('chatbot-toggle');
        const closeBtn = document.getElementById('chatbot-close');
        const sendBtn = document.getElementById('chatbot-send');
        const input = document.getElementById('chatbot-input');

        toggleBtn.addEventListener('click', () => this.toggleChat());
        closeBtn.addEventListener('click', () => this.toggleChat());
        sendBtn.addEventListener('click', () => this.sendMessage());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    toggleChat() {
        this.isOpen = !this.isOpen;
        const window = document.getElementById('chatbot-window');
        const button = document.getElementById('chatbot-toggle');
        const notification = document.getElementById('chatbot-notification');
        
        if (this.isOpen) {
            window.classList.add('active');
            button.classList.add('active');
            notification.style.display = 'none';
            document.getElementById('chatbot-input').focus();
        } else {
            window.classList.remove('active');
            button.classList.remove('active');
        }
    }

    addBotMessage(text, showQuickReplies = false) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message bot';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">${text}</div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        
        if (showQuickReplies) {
            this.addQuickReplies();
        }
        
        this.scrollToBottom();
        
        // Show notification if chat is closed
        if (!this.isOpen) {
            document.getElementById('chatbot-notification').style.display = 'block';
        }
    }

    addUserMessage(text) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message user';
        
        messageDiv.innerHTML = `
            <div class="message-content">${text}</div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    addQuickReplies() {
        const messagesContainer = document.getElementById('chatbot-messages');
        const quickRepliesDiv = document.createElement('div');
        quickRepliesDiv.className = 'chatbot-message bot';
        
        quickRepliesDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="quick-replies">
                <button class="quick-reply-btn" data-reply="Show products">🛍️ Products</button>
                <button class="quick-reply-btn" data-reply="Shop timings">🕐 Timings</button>
                <button class="quick-reply-btn" data-reply="Delivery">🚚 Delivery</button>
                <button class="quick-reply-btn" data-reply="Contact">📞 Contact</button>
            </div>
        `;
        
        messagesContainer.appendChild(quickRepliesDiv);
        
        // Attach click events to quick reply buttons
        const buttons = quickRepliesDiv.querySelectorAll('.quick-reply-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const reply = btn.getAttribute('data-reply');
                this.handleQuickReply(reply);
            });
        });
        
        this.scrollToBottom();
    }

    handleQuickReply(reply) {
        this.addUserMessage(reply);
        this.showTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            const response = this.getResponse(reply.toLowerCase());
            this.addBotMessage(response);
        }, 1000);
    }

    sendMessage() {
        const input = document.getElementById('chatbot-input');
        const message = input.value.trim();
        
        if (message === '') return;
        
        this.addUserMessage(message);
        input.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Simulate bot thinking and respond
        setTimeout(() => {
            this.removeTypingIndicator();
            const response = this.getResponse(message.toLowerCase());
            this.addBotMessage(response);
        }, 1000);
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatbot-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chatbot-message bot';
        typingDiv.id = 'typing-indicator';
        
        typingDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        this.scrollToBottom();
    }

    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    getResponse(message) {
        // Check for greetings
        if (this.containsAny(message, ['hi', 'hello', 'hey', 'namaste'])) {
            return this.getRandomGreeting();
        }
        
        // Check for products
        if (this.containsAny(message, ['product', 'show', 'what do you sell', 'items', 'categories'])) {
            return "We have 4 main categories:\n\n🎊 Festival Items (Holi, Diwali)\n🧥 Winter Wear for Kids\n🥘 Snacks (Namkeen & Sweets)\n💒 Marriage Services\n\nWhich one interests you?";
        }
        
        // Festival products
        if (this.containsAny(message, ['holi', 'diwali', 'festival', 'celebration'])) {
            return this.responses.products.festivals;
        }
        
        // Clothes
        if (this.containsAny(message, ['cloth', 'winter', 'jacket', 'wear', 'kids'])) {
            return this.responses.products.clothes;
        }
        
        // Snacks
        if (this.containsAny(message, ['snack', 'sweet', 'namkeen', 'food', 'eat'])) {
            return this.responses.products.snacks;
        }
        
        // Marriage services
        if (this.containsAny(message, ['marriage', 'wedding', 'coffee', 'ice cream', 'sugarcane'])) {
            return this.responses.products.marriage;
        }
        
        // Timing
        if (this.containsAny(message, ['time', 'timing', 'open', 'close', 'hours'])) {
            return this.responses.timing;
        }
        
        // Delivery
        if (this.containsAny(message, ['deliver', 'shipping', 'ship'])) {
            return this.responses.delivery;
        }
        
        // Contact
        if (this.containsAny(message, ['contact', 'phone', 'email', 'address', 'location'])) {
            return this.responses.contact;
        }
        
        // Payment
        if (this.containsAny(message, ['payment', 'pay', 'card', 'cash', 'upi'])) {
            return this.responses.payment;
        }
        
        // Help
        if (this.containsAny(message, ['help', 'support', 'assist'])) {
            return this.responses.help;
        }
        
        // Default response
        return "I'm not sure about that. 🤔 But I can help you with:\n• Products & Categories\n• Shop Timings\n• Delivery Information\n• Contact Details\n• Marriage Services\n\nWhat would you like to know?";
    }

    containsAny(text, keywords) {
        return keywords.some(keyword => text.includes(keyword));
    }

    getRandomGreeting() {
        return this.responses.greetings[Math.floor(Math.random() * this.responses.greetings.length)];
    }

    scrollToBottom() {
        const messagesContainer = document.getElementById('chatbot-messages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

// Initialize chatbot when page loads
document.addEventListener('DOMContentLoaded', () => {
    new Chatbot();
});