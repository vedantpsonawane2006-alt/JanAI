/* ============================================
   ENHANCED JANAI JAVASCRIPT
   Voice Assistant, Animations & Modern UX
   ============================================ */

// ============================================
// GLOBAL STATE
// ============================================

const state = {
    currentPage: 'home',
    chatHistory: [],
    voiceRecognition: null,
    voiceSynthesis: window.speechSynthesis,
    isListening: false,
    selectedLanguage: 'en-IN'
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Hide loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }, 1500);
    
    // Initialize navigation
    initializeNavigation();
    
    // Initialize voice assistant
    initializeVoiceAssistant();
    
    // Initialize animations
    initializeAnimations();
    
    // Initialize scroll effects
    initializeScrollEffects();
    
    // Initialize chat
    initializeChat();
    
    // Initialize counter animations
    initializeCounters();
    
    console.log('🚀 JanAI Enhanced - Initialized successfully!');
}

// ============================================
// NAVIGATION
// ============================================

function initializeNavigation() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link, [data-page]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page') || link.getAttribute('href').substring(1);
            navigateToPage(pageId);
        });
    });
    
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinksContainer = document.getElementById('navLinks');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinksContainer && navLinksContainer.classList.contains('active')) {
            if (!e.target.closest('.nav-container')) {
                navLinksContainer.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        }
    });
}

function navigateToPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Close mobile menu
        const navLinksContainer = document.getElementById('navLinks');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        if (navLinksContainer) navLinksContainer.classList.remove('active');
        if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
        
        state.currentPage = pageId;
    }
}

// ============================================
// VOICE ASSISTANT
// ============================================

function initializeVoiceAssistant() {
    // Check for browser support
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        console.warn('Speech Recognition not supported in this browser');
        return;
    }
    
    // Initialize Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    state.voiceRecognition = new SpeechRecognition();
    state.voiceRecognition.continuous = false;
    state.voiceRecognition.interimResults = false;
    state.voiceRecognition.lang = state.selectedLanguage;
    
    // Voice recognition event handlers
    state.voiceRecognition.onstart = () => {
        console.log('🎤 Voice recognition started');
        state.isListening = true;
        updateVoiceUI(true);
    };
    
    state.voiceRecognition.onend = () => {
        console.log('🎤 Voice recognition ended');
        state.isListening = false;
        updateVoiceUI(false);
    };
    
    state.voiceRecognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        console.log('📝 Transcript:', transcript);
        handleVoiceInput(transcript);
    };
    
    state.voiceRecognition.onerror = (event) => {
        console.error('❌ Voice recognition error:', event.error);
        state.isListening = false;
        updateVoiceUI(false);
        
        if (event.error === 'no-speech') {
            showVoiceStatus('No speech detected. Please try again.');
        } else if (event.error === 'not-allowed') {
            showVoiceStatus('Microphone access denied. Please enable it in settings.');
        }
    };
    
    // Voice modal controls
    const voiceFab = document.getElementById('voiceFab');
    const voiceModal = document.getElementById('voiceModal');
    const voiceClose = document.getElementById('voiceClose');
    const voiceToggle = document.getElementById('voiceToggle');
    const voiceLanguage = document.getElementById('voiceLanguage');
    const chatVoiceBtn = document.getElementById('chatVoiceBtn');
    const chatVoiceInputBtn = document.getElementById('chatVoiceInputBtn');
    
    if (voiceFab) {
        voiceFab.addEventListener('click', () => {
            voiceModal.classList.add('active');
        });
    }
    
    if (voiceClose) {
        voiceClose.addEventListener('click', () => {
            voiceModal.classList.remove('active');
            if (state.isListening) {
                stopListening();
            }
        });
    }
    
    if (voiceToggle) {
        voiceToggle.addEventListener('click', toggleVoiceRecognition);
    }
    
    if (voiceLanguage) {
        voiceLanguage.addEventListener('change', (e) => {
            state.selectedLanguage = e.target.value;
            if (state.voiceRecognition) {
                state.voiceRecognition.lang = state.selectedLanguage;
            }
            console.log('🌐 Language changed to:', state.selectedLanguage);
        });
    }
    
    if (chatVoiceBtn) {
        chatVoiceBtn.addEventListener('click', () => {
            voiceModal.classList.add('active');
        });
    }
    
    if (chatVoiceInputBtn) {
        chatVoiceInputBtn.addEventListener('click', toggleQuickVoice);
    }
    
    // Close modal on outside click
    voiceModal?.addEventListener('click', (e) => {
        if (e.target === voiceModal) {
            voiceModal.classList.remove('active');
            if (state.isListening) {
                stopListening();
            }
        }
    });
}

function toggleVoiceRecognition() {
    if (state.isListening) {
        stopListening();
    } else {
        startListening();
    }
}

function startListening() {
    if (!state.voiceRecognition) {
        showVoiceStatus('Voice recognition not available');
        return;
    }
    
    try {
        state.voiceRecognition.start();
        showVoiceStatus('Listening... Speak now');
    } catch (error) {
        console.error('Error starting recognition:', error);
        showVoiceStatus('Error starting voice recognition');
    }
}

function stopListening() {
    if (state.voiceRecognition) {
        state.voiceRecognition.stop();
        showVoiceStatus('Tap to speak');
    }
}

function toggleQuickVoice() {
    if (!state.voiceRecognition) {
        alert('Voice recognition not supported in your browser');
        return;
    }
    
    if (state.isListening) {
        stopListening();
    } else {
        state.voiceRecognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            const chatInput = document.getElementById('chatInput');
            if (chatInput) {
                chatInput.value = transcript;
            }
        };
        startListening();
    }
}

function updateVoiceUI(isListening) {
    const voiceIcon = document.querySelector('.voice-icon');
    const voiceWave = document.querySelector('.voice-wave');
    const voiceToggle = document.getElementById('voiceToggle');
    const chatVoiceInputBtn = document.getElementById('chatVoiceInputBtn');
    
    if (voiceIcon) {
        if (isListening) {
            voiceIcon.classList.add('listening');
        } else {
            voiceIcon.classList.remove('listening');
        }
    }
    
    if (voiceWave) {
        if (isListening) {
            voiceWave.classList.add('active');
        } else {
            voiceWave.classList.remove('active');
        }
    }
    
    if (voiceToggle) {
        if (isListening) {
            voiceToggle.classList.add('listening');
            voiceToggle.innerHTML = '<i class="fas fa-stop"></i><span>Stop Listening</span>';
        } else {
            voiceToggle.classList.remove('listening');
            voiceToggle.innerHTML = '<i class="fas fa-microphone"></i><span>Start Listening</span>';
        }
    }
    
    if (chatVoiceInputBtn) {
        if (isListening) {
            chatVoiceInputBtn.style.color = 'var(--primary-red)';
        } else {
            chatVoiceInputBtn.style.color = '';
        }
    }
}

function showVoiceStatus(message) {
    const voiceStatus = document.getElementById('voiceStatus');
    if (voiceStatus) {
        voiceStatus.textContent = message;
    }
}

function handleVoiceInput(transcript) {
    // Add to transcript display
    addToTranscript(transcript, 'user');
    
    // Speak the transcript back (optional)
    // speakText(`You said: ${transcript}`);
    
    // Process the input
    processVoiceQuery(transcript);
}

function addToTranscript(text, type = 'user') {
    const transcriptContent = document.getElementById('transcriptContent');
    if (!transcriptContent) return;
    
    // Remove empty state
    const emptyState = transcriptContent.querySelector('.transcript-empty');
    if (emptyState) {
        emptyState.remove();
    }
    
    // Add new transcript item
    const item = document.createElement('div');
    item.className = `transcript-item ${type}`;
    item.innerHTML = `
        <div class="transcript-text">${escapeHtml(text)}</div>
        <div class="transcript-time">Just now</div>
    `;
    transcriptContent.appendChild(item);
    
    // Scroll to bottom
    transcriptContent.scrollTop = transcriptContent.scrollHeight;
}

function processVoiceQuery(query) {
    // Generate AI response
    const response = generateAIResponse(query);
    
    // Add AI response to transcript
    setTimeout(() => {
        addToTranscript(response, 'ai');
        speakText(response);
    }, 500);
}

function speakText(text) {
    if (!state.voiceSynthesis) return;
    
    // Cancel any ongoing speech
    state.voiceSynthesis.cancel();
    
    // Create utterance
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = state.selectedLanguage;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    // Speak
    state.voiceSynthesis.speak(utterance);
}

// ============================================
// CHAT FUNCTIONALITY
// ============================================

function initializeChat() {
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');
    
    if (chatSendBtn) {
        chatSendBtn.addEventListener('click', sendChatMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendChatMessage();
            }
        });
    }
    
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const prompt = btn.getAttribute('data-prompt');
            if (prompt && chatInput) {
                chatInput.value = prompt;
                sendChatMessage();
            }
        });
    });
}

function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput?.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const response = generateAIResponse(message);
        addChatMessage(response, 'ai');
    }, 1000);
}

function addChatMessage(text, type = 'user') {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const messageGroup = document.createElement('div');
    messageGroup.className = `message-group ${type}-message`;
    
    if (type === 'ai') {
        messageGroup.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-bubble">
                <div class="message-text">${escapeHtml(text)}</div>
                <div class="message-time">Just now</div>
            </div>
        `;
    } else {
        messageGroup.innerHTML = `
            <div class="message-bubble">
                <div class="message-text">${escapeHtml(text)}</div>
                <div class="message-time">Just now</div>
            </div>
        `;
    }
    
    chatMessages.appendChild(messageGroup);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIResponse(query) {
    // Simple AI response generator (replace with actual AI API)
    const responses = {
        'government schemes': 'I can help you find government schemes! Based on your profile, you may be eligible for PM-KISAN (farmers), Ayushman Bharat (healthcare), and housing schemes. Would you like detailed information about any of these?',
        'job': 'Great! I can help you find job opportunities. What field are you interested in? We have listings for IT, healthcare, education, manufacturing, and more.',
        'education': 'There are many educational programs available! I can show you scholarships, online courses, vocational training, and university programs. What level of education are you looking for?',
        'ration card': 'To apply for a ration card, you\'ll need: 1) Proof of identity (Aadhar), 2) Proof of address, 3) Recent photograph. You can apply online through your state\'s food & civil supplies website. Would you like the direct link?',
        'rights': 'As a citizen of India, you have fundamental rights including: Right to Equality, Freedom, Against Exploitation, Freedom of Religion, Cultural & Educational rights, and Constitutional Remedies. Which specific right would you like to know more about?'
    };
    
    const lowerQuery = query.toLowerCase();
    
    for (const [key, response] of Object.entries(responses)) {
        if (lowerQuery.includes(key)) {
            return response;
        }
    }
    
    return 'I\'m here to help! I can assist you with government schemes, job opportunities, educational programs, legal rights, and much more. Could you please tell me more about what you\'re looking for?';
}

// ============================================
// ANIMATIONS
// ============================================

function initializeAnimations() {
    // Implement simple AOS (Animate On Scroll) alternative
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    // Observe all elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

function initializeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && current === 0) {
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        counter.textContent = Math.floor(current).toLocaleString() + '+';
                    }, 16);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// ============================================
// SCROLL EFFECTS
// ============================================

function initializeScrollEffects() {
    const navbar = document.getElementById('navbar');
    const scrollToTop = document.getElementById('scrollToTop');
    
    window.addEventListener('scroll', () => {
        // Navbar shadow on scroll
        if (window.scrollY > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
        
        // Show/hide scroll to top button
        if (window.scrollY > 500) {
            scrollToTop?.classList.add('visible');
        } else {
            scrollToTop?.classList.remove('visible');
        }
    });
    
    // Scroll to top functionality
    scrollToTop?.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// SERVICE WORKER (for offline support)
// ============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('✅ Service Worker registered'))
        //     .catch(err => console.error('❌ Service Worker registration failed:', err));
    });
}

// ============================================
// EXPORT FOR TESTING
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        navigateToPage,
        sendChatMessage,
        toggleVoiceRecognition,
        state
    };
}

console.log('✨ JanAI Enhanced JavaScript Loaded');
