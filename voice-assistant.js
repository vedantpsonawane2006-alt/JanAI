/* ============================================
   VOICE ASSISTANT JAVASCRIPT - Addon Only
   Works with your existing website
   ============================================ */

(function() {
    'use strict';
    
    // Voice Assistant State
    const voiceState = {
        recognition: null,
        synthesis: window.speechSynthesis,
        isListening: false,
        selectedLanguage: 'en-IN'
    };
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initVoiceAssistant);
    } else {
        initVoiceAssistant();
    }
    
    function initVoiceAssistant() {
        console.log('🎤 Initializing Voice Assistant...');
        
        // Check browser support
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            console.warn('⚠️ Speech Recognition not supported in this browser');
            const fab = document.getElementById('voiceFab');
            if (fab) {
                fab.style.display = 'none';
            }
            return;
        }
        
        // Setup Speech Recognition
        setupSpeechRecognition();
        
        // Setup Event Listeners
        setupEventListeners();
        
        console.log('✅ Voice Assistant initialized successfully!');
    }
    
    function setupSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        voiceState.recognition = new SpeechRecognition();
        
        voiceState.recognition.continuous = false;
        voiceState.recognition.interimResults = false;
        voiceState.recognition.lang = voiceState.selectedLanguage;
        
        // Event handlers
        voiceState.recognition.onstart = function() {
            console.log('🎤 Voice recognition started');
            voiceState.isListening = true;
            updateVoiceUI(true);
        };
        
        voiceState.recognition.onend = function() {
            console.log('🎤 Voice recognition ended');
            voiceState.isListening = false;
            updateVoiceUI(false);
        };
        
        voiceState.recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            console.log('📝 Transcript:', transcript);
            handleVoiceInput(transcript);
        };
        
        voiceState.recognition.onerror = function(event) {
            console.error('❌ Voice recognition error:', event.error);
            voiceState.isListening = false;
            updateVoiceUI(false);
            
            let errorMessage = 'Error occurred. Please try again.';
            
            switch(event.error) {
                case 'no-speech':
                    errorMessage = 'No speech detected. Please try again.';
                    break;
                case 'audio-capture':
                    errorMessage = 'No microphone found. Please check your device.';
                    break;
                case 'not-allowed':
                    errorMessage = 'Microphone access denied. Please enable it in settings.';
                    break;
                case 'network':
                    errorMessage = 'Network error. Please check your connection.';
                    break;
            }
            
            showVoiceStatus(errorMessage);
        };
    }
    
    function setupEventListeners() {
        // Voice FAB button
        const voiceFab = document.getElementById('voiceFab');
        if (voiceFab) {
            voiceFab.addEventListener('click', openVoiceModal);
        }
        
        // Close button
        const voiceClose = document.getElementById('voiceClose');
        if (voiceClose) {
            voiceClose.addEventListener('click', closeVoiceModal);
        }
        
        // Toggle button
        const voiceToggle = document.getElementById('voiceToggle');
        if (voiceToggle) {
            voiceToggle.addEventListener('click', toggleVoiceRecognition);
        }
        
        // Language selector
        const voiceLanguage = document.getElementById('voiceLanguage');
        if (voiceLanguage) {
            voiceLanguage.addEventListener('change', function(e) {
                voiceState.selectedLanguage = e.target.value;
                if (voiceState.recognition) {
                    voiceState.recognition.lang = voiceState.selectedLanguage;
                }
                console.log('🌐 Language changed to:', voiceState.selectedLanguage);
            });
        }
        
        // Modal overlay click
        const voiceModal = document.getElementById('voiceModal');
        if (voiceModal) {
            voiceModal.addEventListener('click', function(e) {
                if (e.target === voiceModal) {
                    closeVoiceModal();
                }
            });
        }
    }
    
    function openVoiceModal() {
        const voiceModal = document.getElementById('voiceModal');
        if (voiceModal) {
            voiceModal.classList.add('active');
        }
    }
    
    function closeVoiceModal() {
        const voiceModal = document.getElementById('voiceModal');
        if (voiceModal) {
            voiceModal.classList.remove('active');
        }
        
        if (voiceState.isListening) {
            stopListening();
        }
    }
    
    function toggleVoiceRecognition() {
        if (voiceState.isListening) {
            stopListening();
        } else {
            startListening();
        }
    }
    
    function startListening() {
        if (!voiceState.recognition) {
            showVoiceStatus('Voice recognition not available');
            return;
        }
        
        try {
            voiceState.recognition.start();
            showVoiceStatus('Listening... Speak now');
        } catch (error) {
            console.error('Error starting recognition:', error);
            showVoiceStatus('Error starting voice recognition');
        }
    }
    
    function stopListening() {
        if (voiceState.recognition) {
            voiceState.recognition.stop();
            showVoiceStatus('Tap to speak');
        }
    }
    
    function updateVoiceUI(isListening) {
        const voiceIcon = document.querySelector('.voice-icon');
        const voiceWave = document.querySelector('.voice-wave');
        const voiceToggle = document.getElementById('voiceToggle');
        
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
    }
    
    function showVoiceStatus(message) {
        const voiceStatus = document.getElementById('voiceStatus');
        if (voiceStatus) {
            voiceStatus.textContent = message;
        }
    }
    
    function handleVoiceInput(transcript) {
        // Add user message to transcript
        addToTranscript(transcript, 'user');
        
        // Generate AI response
        const response = generateAIResponse(transcript);
        
        // Add AI response after a short delay
        setTimeout(function() {
            addToTranscript(response, 'ai');
            speakText(response);
        }, 500);
    }
    
    function addToTranscript(text, type) {
        const transcriptContent = document.getElementById('transcriptContent');
        if (!transcriptContent) return;
        
        // Remove empty state
        const emptyState = transcriptContent.querySelector('.transcript-empty');
        if (emptyState) {
            emptyState.remove();
        }
        
        // Create new transcript item
        const item = document.createElement('div');
        item.className = 'transcript-item ' + type;
        
        const textDiv = document.createElement('div');
        textDiv.className = 'transcript-text';
        textDiv.textContent = text;
        
        const timeDiv = document.createElement('div');
        timeDiv.className = 'transcript-time';
        timeDiv.textContent = 'Just now';
        
        item.appendChild(textDiv);
        item.appendChild(timeDiv);
        
        transcriptContent.appendChild(item);
        
        // Scroll to bottom
        transcriptContent.scrollTop = transcriptContent.scrollHeight;
    }
    
    function speakText(text) {
        if (!voiceState.synthesis) return;
        
        // Cancel any ongoing speech
        voiceState.synthesis.cancel();
        
        // Create utterance
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = voiceState.selectedLanguage;
        utterance.rate = 0.9;
        utterance.pitch = 1;
        
        // Speak
        voiceState.synthesis.speak(utterance);
    }
    
    function generateAIResponse(query) {
        // Simple AI response generator
        const lowerQuery = query.toLowerCase();
        
        // Government schemes
        if (lowerQuery.includes('government') || lowerQuery.includes('scheme')) {
            return 'I can help you find government schemes! Based on your profile, you may be eligible for PM-KISAN for farmers, Ayushman Bharat for healthcare, and housing schemes. Would you like detailed information about any of these?';
        }
        
        // Jobs
        if (lowerQuery.includes('job') || lowerQuery.includes('employment') || lowerQuery.includes('work')) {
            return 'Great! I can help you find job opportunities. What field are you interested in? We have listings for IT, healthcare, education, manufacturing, and more.';
        }
        
        // Education
        if (lowerQuery.includes('education') || lowerQuery.includes('study') || lowerQuery.includes('course') || lowerQuery.includes('scholarship')) {
            return 'There are many educational programs available! I can show you scholarships, online courses, vocational training, and university programs. What level of education are you looking for?';
        }
        
        // Ration card
        if (lowerQuery.includes('ration') || lowerQuery.includes('card')) {
            return 'To apply for a ration card, you will need: Proof of identity like Aadhar, Proof of address, and a recent photograph. You can apply online through your state food and civil supplies website. Would you like the direct link?';
        }
        
        // Rights
        if (lowerQuery.includes('rights') || lowerQuery.includes('legal')) {
            return 'As a citizen of India, you have fundamental rights including: Right to Equality, Freedom, Against Exploitation, Freedom of Religion, Cultural and Educational rights, and Constitutional Remedies. Which specific right would you like to know more about?';
        }
        
        // Helpline
        if (lowerQuery.includes('help') || lowerQuery.includes('emergency') || lowerQuery.includes('police') || lowerQuery.includes('ambulance')) {
            return 'For emergencies: Police dial 100, Ambulance dial 108, Fire dial 101. For other helplines: Women helpline 1091, Child helpline 1098, Mental health support 080-46110007. Do you need information about any specific helpline?';
        }
        
        // Default response
        return 'I am here to help! I can assist you with government schemes, job opportunities, educational programs, legal rights, emergency helplines, and much more. Could you please tell me more about what you are looking for?';
    }
    
    // Export for external use (optional)
    window.VoiceAssistant = {
        open: openVoiceModal,
        close: closeVoiceModal,
        startListening: startListening,
        stopListening: stopListening
    };
    
    console.log('✨ Voice Assistant loaded successfully');
    
})();
