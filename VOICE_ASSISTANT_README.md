# Voice Assistant - Simple Addon for JanAI

## 📦 What's Included

This is a **simple addon** that adds voice assistant to your existing website **without changing anything else**.

### Files:
- `index_with_voice.html` - Your original HTML + voice assistant
- `voice-assistant.css` - Voice assistant styles (new)
- `voice-assistant.js` - Voice assistant functionality (new)

## 🚀 Quick Installation

### Option 1: Use the Combined File (Easiest)
1. Replace your `index.html` with `index_with_voice.html`
2. Add `voice-assistant.css` to your folder
3. Add `voice-assistant.js` to your folder
4. Done! Open in browser

### Option 2: Add to Your Existing HTML
Add these lines to your existing `index.html`:

**In the `<head>` section, after your styles.css:**
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link rel="stylesheet" href="voice-assistant.css">
```

**Before the closing `</body>` tag, after script.js:**
```html
<script src="voice-assistant.js"></script>
```

**Before the closing `</body>` tag, add this HTML:**
```html
<!-- Voice Assistant Float Button -->
<button class="voice-assistant-fab" id="voiceFab" aria-label="Voice Assistant">
    <i class="fas fa-microphone"></i>
    <span class="pulse-ring"></span>
</button>

<!-- Voice Assistant Modal -->
<div id="voiceModal" class="voice-modal">
    <div class="voice-modal-content">
        <div class="voice-modal-header">
            <h3>🎤 Voice Assistant</h3>
            <button class="voice-close" id="voiceClose">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="voice-modal-body">
            <div class="voice-visualizer">
                <div class="voice-icon">
                    <i class="fas fa-microphone"></i>
                </div>
                <div class="voice-status" id="voiceStatus">Tap to speak</div>
                <div class="voice-wave">
                    <span></span><span></span><span></span><span></span><span></span>
                </div>
            </div>
            
            <div class="voice-controls">
                <button class="voice-btn voice-btn-primary" id="voiceToggle">
                    <i class="fas fa-microphone"></i>
                    <span>Start Listening</span>
                </button>
            </div>

            <div class="voice-language-selector">
                <label for="voiceLanguage">
                    <i class="fas fa-language"></i>
                    Select Language
                </label>
                <select id="voiceLanguage" class="voice-language-select">
                    <option value="en-IN">English (India)</option>
                    <option value="hi-IN">हिन्दी (Hindi)</option>
                    <option value="bn-IN">বাংলা (Bengali)</option>
                    <option value="te-IN">తెలుగు (Telugu)</option>
                    <option value="mr-IN">मराठी (Marathi)</option>
                    <option value="ta-IN">தமிழ் (Tamil)</option>
                    <option value="gu-IN">ગુજરાતી (Gujarati)</option>
                    <option value="kn-IN">ಕನ್ನಡ (Kannada)</option>
                    <option value="ml-IN">മലയാളം (Malayalam)</option>
                    <option value="pa-IN">ਪੰਜਾਬੀ (Punjabi)</option>
                </select>
            </div>

            <div class="voice-transcript">
                <div class="transcript-header">Conversation</div>
                <div class="transcript-content" id="transcriptContent">
                    <div class="transcript-empty">
                        <i class="fas fa-comment-dots"></i>
                        <p>Your conversation will appear here</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
```

## 🎤 How to Use

1. **Open your website** in Chrome or Edge browser
2. **Click the purple microphone button** at bottom-right
3. **Select your language** from dropdown
4. **Click "Start Listening"**
5. **Speak your question**
6. **Get AI response** in voice and text!

## 🌐 Supported Languages

✅ English (India)
✅ हिन्दी (Hindi)
✅ বাংলা (Bengali)
✅ తెలుగు (Telugu)
✅ मराठी (Marathi)
✅ தமிழ் (Tamil)
✅ ગુજરાતી (Gujarati)
✅ ಕನ್ನಡ (Kannada)
✅ മലയാളം (Malayalam)
✅ ਪੰਜਾਬੀ (Punjabi)

## 🔧 Requirements

### Browser Support:
- ✅ Google Chrome (Recommended)
- ✅ Microsoft Edge
- ⚠️ Firefox (limited support)
- ⚠️ Safari (limited support)

### Important:
- **HTTPS** or **localhost** required for microphone access
- **Microphone permission** must be granted
- Works **100% offline** using browser's built-in API

## 📁 File Structure

```
Your Website/
├── index.html (or index_with_voice.html)
├── styles.css (your original)
├── script.js (your original)
├── voice-assistant.css (NEW)
└── voice-assistant.js (NEW)
```

## 🎨 What Changed?

### ✅ Your Original Files:
- `index.html` - **NOT changed** (we created index_with_voice.html)
- `styles.css` - **NOT changed**
- `script.js` - **NOT changed**
- `app.py` - **NOT changed**

### ✨ New Files Added:
- `voice-assistant.css` - Styles for voice feature only
- `voice-assistant.js` - Voice functionality only
- `index_with_voice.html` - Your HTML + voice assistant

## 🔒 Privacy & Security

- **100% Local** - Voice processing happens in your browser
- **No Server Calls** - Uses browser's Web Speech API
- **No Recording** - Audio is not saved or transmitted
- **No Data Collection** - Completely private
- **Permission Based** - Requires user approval for microphone

## 🐛 Troubleshooting

### Voice Not Working?

**1. Check Browser**
- Use Chrome or Edge (best support)
- Update to latest version

**2. Check Microphone**
- Click the lock icon in address bar
- Allow microphone access
- Test microphone in system settings

**3. Check URL**
- Use `https://` OR `localhost`
- `http://` won't work (except localhost)

**4. Check Language**
- Some browsers support fewer languages
- Try English first to test

### Button Not Showing?
- Make sure `voice-assistant.css` is loaded
- Check browser console (F12) for errors
- Verify Font Awesome is loading

### Modal Not Opening?
- Make sure `voice-assistant.js` is loaded
- Check browser console (F12) for errors
- Try refreshing the page

## 🎯 Features

### What Works:
✅ Voice input in 10+ languages
✅ Text-to-speech responses
✅ Real-time transcription
✅ Animated visualizer
✅ Multilingual support
✅ Works offline
✅ Mobile responsive

### What's Next (You Can Add):
- Connect to your existing `app.py` backend
- Save conversation history
- Add more languages
- Integrate with chat page
- Add voice commands for navigation

## 💡 Tips

1. **Speak Clearly** - Pause briefly before and after speaking
2. **Quiet Environment** - Reduce background noise
3. **Short Phrases** - Break long queries into smaller parts
4. **Test First** - Try "Hello" or "Help" to test
5. **Use Chrome** - Best compatibility and language support

## 🔗 Integration with Your Backend

To connect with your `app.py`, edit `voice-assistant.js`:

```javascript
// Find the generateAIResponse function
// Replace it with:
async function generateAIResponse(query) {
    try {
        const response = await fetch('http://localhost:5000/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: query })
        });
        const data = await response.json();
        return data.response;
    } catch (error) {
        console.error('Error:', error);
        return 'Sorry, I could not connect to the server. Please try again.';
    }
}
```

## 📞 Support

- Check browser console (F12) for errors
- Ensure microphone permissions are granted
- Use Chrome for best experience
- Test on `localhost` or `https://`

## ✨ That's It!

Your website now has a voice assistant!

**No other changes made to your original design or functionality.**

---

Made with ❤️ for JanAI Community
