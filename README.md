# Photo Folio

A React-based photo gallery application with Firebase integration for managing albums and images, featuring a modern and elegant UI design.

## ✨ Features

- 📸 **Album Management**: Create and organize photo albums with descriptions
- 🖼️ **Image Upload**: Add images with titles and live URL preview
- 🎠 **Interactive Carousel**: Full-screen image viewer with navigation and thumbnails
- 🔥 **Firebase Integration**: Real-time data synchronization with Firestore
- 📱 **Responsive Design**: Modern UI that works on all devices
- ⚡ **Live Preview**: See image previews before adding them
- 🎨 **Modern UI**: Dark theme with gradient accents and smooth animations
- ⌨️ **Keyboard Navigation**: Use arrow keys and Esc in carousel mode
- � **Toast Notifications**: User-friendly feedback for all actions

## 🛠️ Tech Stack

- **Frontend**: React.js with modern hooks
- **Database**: Firebase Firestore
- **Styling**: Custom CSS with CSS Variables and Grid/Flexbox
- **Build Tool**: Create React App
- **UI Features**: CSS animations, backdrop filters, and responsive design

## Project Structure

```
photo-folio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AlbumForm.jsx      # Create/edit albums
│   │   ├── AlbumsList.jsx     # Display all albums
│   │   ├── CarouselModal.jsx  # Image carousel viewer
│   │   ├── ImageForm.jsx      # Add/edit images
│   │   ├── ImagesList.jsx     # Display images in album
│   │   └── Navbar.jsx         # Navigation component
│   ├── App.jsx                # Main app component
│   ├── firebase.js            # Firebase configuration
│   ├── index.jsx              # App entry point
│   └── styles.css             # Global styles
├── .env.local                 # Environment variables
└── package.json
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Firebase account

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd photo-folio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Setup

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable Firestore Database:
   - Click on "Firestore Database" in the left sidebar
   - Click "Create database"
   - Choose "Start in test mode" (you can change security rules later)
   - Select a region close to your users
4. Get your Firebase configuration:
   - Go to Project Settings (gear icon)
   - Scroll down to "Your apps" section
   - Click the web icon (`</>`) to add a web app
   - Register your app and copy the config object

### 4. Environment Configuration

Create a `.env.local` file in the project root and add your Firebase configuration:

```env
# Firebase configuration for photo-folio project
REACT_APP_FIREBASE_CONFIG={"apiKey":"your-api-key","authDomain":"your-project.firebaseapp.com","projectId":"your-project-id","storageBucket":"your-project.appspot.com","messagingSenderId":"123456789","appId":"your-app-id"}
```

**Important**: Replace the placeholder values with your actual Firebase configuration.

### 5. Run the Application

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

## Usage

### Creating Albums

1. Navigate to the main page
2. Click on "Create Album" or use the album form
3. Enter an album name and description
4. Click "Create" to save the album

### Adding Images

1. Select an album from the albums list
2. Click "Add Image"
3. Provide image URL and title
4. Click "Add" to save the image to the album

### Viewing Images

1. Click on any album to view its images
2. Click on an image to open it in carousel mode
3. Use navigation arrows to browse through images
4. Click outside or use close button to exit carousel

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Firebase Security Rules

For production, update your Firestore security rules. Here's a basic example:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to all users (adjust as needed)
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**Note**: The above rules allow unrestricted access. Implement proper authentication and authorization for production use.

## Environment Variables

The application uses the following environment variables:

- `REACT_APP_FIREBASE_CONFIG` - Firebase configuration object (required)

## Troubleshooting

### Common Issues

1. **Firebase connection errors**:

   - Verify your `.env.local` file has the correct Firebase configuration
   - Ensure Firestore is enabled in your Firebase project

2. **Build warnings**:

   - Deprecation warnings about webpack dev server are normal and don't affect functionality

3. **Images not loading**:
   - Ensure image URLs are valid and accessible
   - Check browser console for CORS errors

### Dependencies Issues

If you encounter dependency conflicts:

```bash
npm audit fix
```

For security vulnerabilities:

```bash
npm audit fix --force
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions, please:

1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information about the problem

---

Built with ❤️ using React and Firebase
