# 🎉 Wish-Yo-Buddy

**AI-powered birthday reminder app that helps you remember special events and generates personalized wishes**

![Wish-Yo-Buddy](https://img.shields.io/badge/React%20Native-Expo-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![AI](https://img.shields.io/badge/AI-Powered-orange?style=for-the-badge&logo=openai)

## 📱 Overview

Wish-Yo-Buddy is an intelligent reminder app that helps you never miss important birthdays, anniversaries, and special events. The app uses AI to generate personalized wishes that can be shared instantly via WhatsApp, SMS, or other messaging platforms.

### ✨ Key Features

- **📅 Smart Timeline View** - See all upcoming events in a beautiful timeline
- **🤖 AI Wish Generation** - Generate personalized wishes with different tones
- **🎨 Beautiful UI** - Modern design with smooth animations
- **📱 Cross-Platform** - Works on iOS, Android, and Web
- **🔔 Smart Notifications** - Get reminded 3 days, 1 day, and on the day
- **📤 One-Tap Sharing** - Share wishes instantly via WhatsApp, SMS, Telegram
- **🎭 Multiple Tones** - Choose from Warm, Funny, Professional, Loving, or Casual
- **👥 Relationship Tracking** - Organize contacts by relationship type
- **📝 Personal Notes** - Add notes to help AI generate better wishes

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/wish-yo-buddy.git
   cd wish-yo-buddy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - Install Expo Go app on your phone
   - Scan the QR code from the terminal
   - Or press `i` for iOS simulator / `a` for Android emulator

## 📱 Screenshots

### Home Screen
- Timeline view with upcoming events
- Color-coded event cards
- Floating action button for adding events

### Event Creation
- Search and select contacts
- Choose event type (Birthday, Anniversary, Custom)
- Add relationship and personal notes

### AI Wish Generation
- Generate personalized wishes
- Multiple tone options
- One-tap sharing functionality

## 🛠️ Tech Stack

- **Frontend**: React Native with Expo
- **Navigation**: Expo Router
- **Animations**: React Native Animatable
- **Icons**: Expo Vector Icons
- **State Management**: React Hooks
- **TypeScript**: Full type safety
- **Styling**: StyleSheet with custom theme system

## 📁 Project Structure

```
wishyobuddyapp/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation
│   ├── search-name.tsx    # Contact search screen
│   └── saved-cards.tsx    # AI wish display screen
├── components/            # Reusable components
│   └── screens/          # Screen components
├── constants/            # Theme and configuration
│   └── wishyobuddy-theme.ts
├── assets/              # Images and static files
└── hooks/              # Custom React hooks
```

## 🎨 Design System

The app uses a custom design system with:

- **Primary Color**: Teal (#20B2AA)
- **Event Colors**: 
  - Birthday: Light Blue
  - Anniversary: Orange
  - Custom: Yellow/Gray/Orange
- **Typography**: Custom font scale
- **Spacing**: Consistent spacing system
- **Shadows**: Platform-appropriate shadows

## 🔮 Future Features

- [ ] Supabase integration for data persistence
- [ ] OpenAI API integration for AI wish generation
- [ ] Push notifications
- [ ] Contact synchronization
- [ ] Calendar integration
- [ ] Event insights and analytics
- [ ] Group notifications
- [ ] Custom event templates

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Expo team for the amazing React Native framework
- React Native community for the excellent packages
- OpenAI for AI capabilities (to be integrated)

## 📞 Support

If you have any questions or need help, please:

1. Check the [Issues](https://github.com/YOUR_USERNAME/wish-yo-buddy/issues) page
2. Create a new issue if your question isn't answered
3. Contact me directly at your.email@example.com

---

⭐ **Star this repository if you found it helpful!**