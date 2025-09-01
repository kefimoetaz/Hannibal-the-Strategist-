# Hannibal the Strategist - Next.js Edition

A modern, beautifully designed chatbot powered by Next.js, Tailwind CSS, and Ollama, embodying the strategic wisdom of Hannibal Barca.

## ✨ Features

### 🎨 Modern UI/UX
- **Framer Motion animations** - Smooth fade-ins and transitions
- **Tailwind CSS styling** - Clean, responsive design
- **Custom Hannibal theme** - Gold, bronze, and crimson color palette
- **Background imagery** - Ancient battlefield atmosphere
- **Scroll-like message bubbles** - Parchment-styled responses

### ⚔️ Three Strategic Modes
- **Strategist** 🛡️ - Modern analogies and tactical thinking
- **Historian** 📚 - Neutral historical facts and context  
- **Coach** 👥 - Leadership lessons and personal development

### 🔧 Technical Stack
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Ollama Integration** - Local AI model support
- **Lucide Icons** - Beautiful, consistent icons

## 🚀 Quick Start

### Prerequisites
1. **Node.js 18+** installed
2. **Ollama** running with a model (e.g., `llama3.2:1b`)

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Add images to `/public/`:**
   - `hannibal.jpg` - Portrait for sidebar (recommended: 200x200px)
   - `bg.jpg` - Background battlefield image (recommended: 1920x1080px)

3. **Start development server:**
```bash
npm run dev
```

4. **Open browser:**
   Navigate to `http://localhost:3000`

## 🎯 Usage

### Chat Interface
- **Select mode** from sidebar (Strategist/Historian/Coach)
- **Type your question** in the input field
- **View responses** with smooth animations
- **Expand sources** to see historical references

### Example Interactions
- "How should I approach a difficult negotiation?"
- "What leadership lessons can we learn from Cannae?"
- "How do I build team morale during challenging times?"

## 🎨 Customization

### Colors (Tailwind Config)
```javascript
hannibal: {
  gold: "#D4AF37",
  bronze: "#CD7F32", 
  crimson: "#8B0000",
  parchment: "#F4E4BC",
}
```

### Animations
- Message fade-ins: `fade-in` animation
- Sidebar slide-in: `slide-in` animation
- Hover effects: Framer Motion `whileHover`

## 🔧 Configuration

### Ollama Models
Update the model in `/app/api/chat/route.ts`:
```typescript
model = 'llama3.2:1b' // Change to your preferred model
```

### System Prompts
Modify prompts in `/app/page.tsx` `getSystemPrompt()` function for different personalities.

## 📁 Project Structure
```
├── app/
│   ├── api/chat/route.ts    # Ollama API integration
│   ├── globals.css          # Global styles & animations
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main chat interface
├── lib/
│   └── utils.ts             # Utility functions
├── public/
│   ├── hannibal.jpg         # Portrait image
│   └── bg.jpg               # Background image
└── tailwind.config.js       # Tailwind configuration
```

## 🚀 Deployment

### Build for production:
```bash
npm run build
npm start
```

### Deploy to Vercel:
```bash
npx vercel
```

## 🎭 Character Modes

### Strategist Mode 🛡️
- Focus on tactical analogies
- Modern business/life applications
- Strategic thinking frameworks

### Historian Mode 📚  
- Factual historical information
- Scholarly precision
- Source citations

### Coach Mode 👥
- Leadership development
- Personal growth insights
- Team building wisdom

## 🔍 Troubleshooting

- **Ollama connection issues**: Ensure Ollama is running on `localhost:11434`
- **Images not loading**: Check that `hannibal.jpg` and `bg.jpg` are in `/public/`
- **Build errors**: Run `npm install` to ensure all dependencies are installed

## 🎨 Design Philosophy

The interface embodies ancient Roman/Carthaginian aesthetics with modern usability:
- **Parchment-colored message bubbles** for historical authenticity
- **Gold accents** representing military honors
- **Smooth animations** for engaging user experience
- **Responsive design** for all device sizes

Ready to deploy your strategic advisor with a beautiful, modern interface! 🏛️⚔️