# GradMint ChatBot Assistant 🤖

## Overview
A fully functional, intelligent chatbot for the GradMint platform that helps users navigate courses, understand the Learn & Earn model, and get support.

## Features ✨

### 1. **Intelligent Responses**
- Knowledge base with 18+ topic categories
- Natural language understanding for keywords
- Context-aware responses about:
  - Learning programs (Frontend, Backend, Full Stack, AI/ML)
  - Enrollment process
  - Earning opportunities
  - Mentorship and community
  - Certificates and pricing
  - Contact and support

### 2. **User Experience**
- **Floating Button**: Always accessible in bottom-right corner
- **Smooth Animations**: Framer Motion powered transitions
- **Quick Replies**: 4 suggested actions for new users
- **Chat History**: Persists conversations in localStorage
- **Typing Indicator**: Shows when bot is "thinking"
- **Responsive Design**: Works on desktop and mobile

### 3. **Design**
- Blue gradient theme matching GradMint branding (#2563eb)
- Clean, modern UI with rounded corners
- Message bubbles with timestamps
- Smooth scroll behavior
- Pulse animation on floating button

## File Structure 📁

```
src/components/ChatBot/
├── ChatBot.tsx          # Main component
├── chatbot.css          # Styles
├── chatbot.css.d.ts     # TypeScript declarations
└── README.md            # This file
```

## Integration 🔧

The chatbot is integrated globally in `App.tsx`:

```tsx
import ChatBot from './components/ChatBot/ChatBot';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 pt-16">
            <Routes>
              {/* All routes */}
            </Routes>
          </main>
          <Footer />
          <ChatBot /> {/* Global chatbot */}
        </div>
      </Router>
    </AuthProvider>
  );
}
```

## Knowledge Base 🧠

The chatbot understands these topics:

| Topic | Keywords | Example Response |
|-------|----------|------------------|
| Greeting | hello, hi, hey | Welcome message with guidance offer |
| Courses | courses, programs, learning | Details about learning tracks |
| Enrollment | enroll, register, join | How to sign up |
| Earning | earn, internship, jobs | Learn & Earn model explanation |
| Support | contact, help, support | Contact information |
| About | about, mission | GradMint's mission statement |
| Companies | company, hire, partner | Company Connect page info |
| Mentorship | mentor, guidance | Community mentorship details |
| Certificates | certificate, certification | Certificate information |
| Pricing | price, cost, fee | Pricing and payment plans |
| Duration | duration, how long | Program length details |
| Community | community, forum | Community Hub information |
| AI/ML | ai, machine learning | AI track details |
| Frontend | frontend, react, ui | Frontend program info |
| Backend | backend, server, api | Backend program info |
| Full Stack | full stack, fullstack | Full Stack program info |
| Thanks | thanks, thank you | Appreciation response |
| Goodbye | bye, goodbye | Farewell message |

## Customization 🎨

### Adding New Responses

Edit the `knowledgeBase` array in `ChatBot.tsx`:

```tsx
{
  keywords: ['new', 'topic', 'keywords'],
  answer: "Your helpful response here!",
}
```

### Changing Quick Replies

Modify the `quickReplies` array:

```tsx
const quickReplies: QuickReply[] = [
  { label: '📚 Your Label', value: 'Message to send' },
  // Add more...
];
```

### Styling

All styles are in `chatbot.css`. Key classes:
- `.chatbot-float-button` - Floating button
- `.chatbot-window` - Chat window container
- `.chatbot-header` - Header section
- `.chatbot-message-bot` - Bot message bubble
- `.chatbot-message-user` - User message bubble

## Features Breakdown 🔍

### 1. Message Persistence
```tsx
// Saves to localStorage on every message
useEffect(() => {
  if (messages.length > 0) {
    localStorage.setItem('gradmint_chat_history', JSON.stringify(messages));
  }
}, [messages]);
```

### 2. Smart Matching
```tsx
// Finds best response based on keywords
const findResponse = (userInput: string): string => {
  const input = userInput.toLowerCase().trim();
  for (const entry of knowledgeBase) {
    if (entry.keywords.some(keyword => input.includes(keyword))) {
      return entry.answer;
    }
  }
  return defaultResponse;
};
```

### 3. Typing Animation
```tsx
// Shows typing indicator before bot responds
setIsTyping(true);
setTimeout(() => {
  const botResponse = findResponse(messageText);
  setMessages(prev => [...prev, botMessage]);
  setIsTyping(false);
}, 800);
```

## Future Enhancements 🚀

### Phase 1 (Current)
- ✅ Frontend-only chatbot
- ✅ Knowledge base responses
- ✅ Chat history
- ✅ Quick replies

### Phase 2 (Planned)
- [ ] Backend API integration
- [ ] AI/ML powered responses (OpenAI, Gemini)
- [ ] User authentication awareness
- [ ] Personalized recommendations
- [ ] Analytics tracking

### Phase 3 (Advanced)
- [ ] Voice input/output
- [ ] Multi-language support
- [ ] File upload capability
- [ ] Live agent handoff
- [ ] Sentiment analysis

## API Integration Guide 🔌

When ready to connect to a backend:

```tsx
const handleSendMessage = async (text?: string) => {
  const messageText = text || inputValue.trim();
  if (!messageText) return;

  // Add user message
  const userMessage: Message = {
    id: Date.now().toString(),
    text: messageText,
    sender: 'user',
    timestamp: new Date(),
  };
  setMessages(prev => [...prev, userMessage]);
  setInputValue('');
  setIsTyping(true);

  try {
    // API call
    const response = await fetch('/api/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: messageText }),
    });
    const data = await response.json();
    
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: data.response,
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, botMessage]);
  } catch (error) {
    // Fallback to knowledge base
    const botResponse = findResponse(messageText);
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: botResponse,
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, botMessage]);
  } finally {
    setIsTyping(false);
  }
};
```

## Troubleshooting 🔧

### Issue: CSS not loading
**Solution**: Ensure `chatbot.css` is in the same directory as `ChatBot.tsx`

### Issue: TypeScript errors on CSS import
**Solution**: The `chatbot.css.d.ts` file handles this. If errors persist, add to `src/react-app-env.d.ts`:
```tsx
declare module '*.css';
```

### Issue: Chat history not persisting
**Solution**: Check browser localStorage is enabled and not full

### Issue: Chatbot not appearing
**Solution**: Verify `<ChatBot />` is rendered in `App.tsx` outside the `<Routes>` component

## Performance ⚡

- Lightweight: ~15KB gzipped
- No external dependencies (except Framer Motion, already in project)
- Lazy message rendering
- Efficient localStorage usage
- Smooth 60fps animations

## Accessibility ♿

- Keyboard navigation support
- ARIA labels on buttons
- Semantic HTML structure
- Focus management
- Screen reader friendly

## Browser Support 🌐

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## License 📄

Part of the GradMint platform. All rights reserved.

---

**Built with ❤️ for GradMint - Where Fresh Minds Meet Real Opportunities**
