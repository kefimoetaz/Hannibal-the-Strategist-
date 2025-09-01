# Hannibal the Strategist 🏛️⚔️

> *Strategic wisdom through the lens of ancient warfare*

An AI-powered educational chatbot that embodies the tactical genius of Hannibal Barca, offering modern strategic insights through historical military wisdom.

![Hannibal Strategist](https://img.shields.io/badge/AI-Strategist-gold?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🎯 Overview

Hannibal the Strategist is a sophisticated AI chatbot that transforms ancient military wisdom into modern strategic counsel. Inspired by Hannibal Barca (247–183 BCE), the legendary Carthaginian general who crossed the Alps and revolutionized warfare, this application provides tactical insights for contemporary challenges in leadership, decision-making, and strategic planning.

## ✨ Key Features

### 🎭 **Three Strategic Personas**
- **🛡️ Strategist Mode** - Modern analogies and tactical thinking
- **📚 Historian Mode** - Neutral historical facts and scholarly precision  
- **👥 Coach Mode** - Leadership lessons and personal development

### 🎨 **Premium User Experience**
- **Immersive Design** - Ancient battlefield backgrounds with parchment-styled messages
- **Smooth Animations** - Framer Motion powered transitions and interactions
- **Responsive Layout** - Optimized for desktop, tablet, and mobile devices
- **Historical Authenticity** - Gold, bronze, and crimson color palette

### 🧠 **AI-Powered Intelligence**
- **Local AI Integration** - Powered by Ollama for privacy and performance
- **Context-Aware Responses** - Mode-specific system prompts for tailored advice
- **Source Attribution** - Expandable historical references and citations
- **Real-time Processing** - Instant strategic analysis and counsel

## 🛠️ Technology Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Framework** | Next.js 14 | React-based full-stack framework |
| **Language** | TypeScript | Type-safe development |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Animations** | Framer Motion | Smooth UI transitions |
| **Icons** | Lucide React | Beautiful, consistent iconography |
| **AI Backend** | Ollama | Local language model integration |
| **Image Handling** | Next.js Image | Optimized image loading |

## 🚀 Quick Start

### Prerequisites

Ensure you have the following installed:
- **Node.js** 18.0 or higher
- **npm** or **yarn** package manager
- **Ollama** with a compatible model

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kefimoeataz/hannibal-strategist.git
   cd hannibal-strategist
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up Ollama**
   ```bash
   # Install Ollama (if not already installed)
   # Visit: https://ollama.ai
   
   # Pull a compatible model
   ollama pull llama3.2:1b
   
   # Start Ollama server
   ollama serve
   ```

4. **Add required images**
   Place the following images in the `/public` directory:
   - `hannibal.jpg` - Portrait for sidebar (recommended: 200x200px)
   - `bg.jpg` - Background battlefield image (recommended: 1920x1080px)

5. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
hannibal-strategist/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Ollama API integration
│   ├── globals.css               # Global styles and animations
│   ├── layout.tsx                # Root application layout
│   └── page.tsx                  # Main chat interface
├── lib/
│   └── utils.ts                  # Utility functions
├── public/
│   ├── hannibal.jpg              # Hannibal portrait
│   └── bg.jpg                    # Background image
├── package.json                  # Dependencies and scripts
├── tailwind.config.js            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # Project documentation
```

## 🎮 Usage Guide

### Starting a Conversation

1. **Select Your Mode** - Choose from Strategist, Historian, or Coach in the sidebar
2. **Ask Your Question** - Type your strategic challenge or leadership question
3. **Receive Counsel** - Get historically-informed advice with smooth animations
4. **Explore Sources** - Click on source citations to expand historical references

### Example Interactions

**Strategic Planning:**
> "How should I approach a difficult business negotiation?"

**Leadership Development:**
> "What can the Battle of Cannae teach us about team coordination?"

**Decision Making:**
> "How do I maintain morale during organizational change?"

**Historical Inquiry:**
> "What were the key factors in Hannibal's Alpine crossing?"

## ⚙️ Configuration

### Ollama Models

The application supports various Ollama models. Update the model in `/app/api/chat/route.ts`:

```typescript
const { prompt, system, model = 'llama3.2:1b' } = await request.json()
```

**Recommended Models:**
- `llama3.2:1b` - Fast, efficient (default)
- `llama3.2:3b` - Better quality responses
- `mistral:7b` - Alternative model option

### Customizing Personas

Modify system prompts in `/app/page.tsx` within the `getSystemPrompt()` function:

```typescript
const modeSpecific = {
  strategist: 'Focus on strategic analogies...',
  historian: 'Provide neutral historical facts...',
  coach: 'Emphasize leadership lessons...'
}
```

### Visual Customization

Update the color scheme in `/tailwind.config.js`:

```javascript
hannibal: {
  gold: "#D4AF37",
  bronze: "#CD7F32", 
  crimson: "#8B0000",
  parchment: "#F4E4BC",
}
```

## 🚀 Deployment

### Production Build

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npx vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload 'out' directory to Netlify
```

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality

The project includes:
- **TypeScript** for type safety
- **ESLint** for code linting
- **Prettier** for code formatting (recommended)

## 🎨 Design Philosophy

### Historical Authenticity
- **Color Palette** - Inspired by ancient Roman and Carthaginian aesthetics
- **Typography** - Clean, readable fonts that evoke classical inscriptions
- **Imagery** - Battlefield backgrounds and historical portraits

### User Experience
- **Intuitive Navigation** - Clear mode selection and conversation flow
- **Responsive Design** - Seamless experience across all devices
- **Accessibility** - WCAG compliant color contrasts and keyboard navigation

### Performance
- **Optimized Images** - Next.js Image component for fast loading
- **Efficient Animations** - Hardware-accelerated Framer Motion
- **Local AI** - Ollama integration for privacy and speed

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Setup

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## �‍💻 Creaetor

**Kefi Moeataz** - Full Stack Developer & Strategic AI Enthusiast

## 🙏 Acknowledgments

- **Hannibal Barca** - The historical inspiration
- **Ollama Team** - For the excellent local AI platform
- **Next.js Team** - For the outstanding React framework
- **Tailwind CSS** - For the utility-first CSS framework
- **Framer Motion** - For beautiful animations

## 📞 Support

- **Documentation** - Check this README and inline code comments
- **Issues** - Report bugs via GitHub Issues
- **Discussions** - Join community discussions in GitHub Discussions

---

<div align="center">

**"In war, the way is to avoid what is strong and to strike at what is weak."**  
*— Hannibal Barca*

Made with ⚔️ by **Kefi Moetaz** - A developer who appreciates strategic thinking

</div>