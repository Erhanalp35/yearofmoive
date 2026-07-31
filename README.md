# 🎬 Movie of the Year

A premium cinematic web application that showcases the **Movie of the Year** through an immersive public homepage and a powerful password-protected moderation panel.

Designed with modern UI principles, elegant animations, responsive layouts, and a premium editorial aesthetic, the project allows administrators to update movie information without modifying the source code.

---

# ✨ Features

## 🌐 Public Homepage

The homepage presents the selected Movie of the Year in a premium cinematic style.

### Includes

- Movie of the Year hero section
- Beautiful animated landing page
- Award year
- Movie title
- IMDb rating
- Genres
- Full movie description
- Large poster / cover image
- Cast section
- Actor & character names
- Smooth scroll animations
- Glassmorphism effects
- Responsive design
- Light & Dark themes
- System theme detection
- Theme preference memory
- Accessibility support

---

## 🔐 Admin Panel

A secure moderation panel located at:

```text
/admin
```

Only authorized users can modify movie information.

### The administrator can edit

- Movie title
- Award year
- IMDb rating
- Genres
- Movie description
- Poster image
- Cover image
- Cast members
- Character names

The panel also includes:

- Live preview
- Form validation
- Save confirmation
- Unsaved changes warning
- Logout
- Image replacement
- Image removal
- Upload progress
- Error handling

---

# 🎭 Movie Information

Each movie contains

- Title
- Award Year
- IMDb Rating
- Genres
- Synopsis
- Poster
- Cover Image
- Ordered Cast List

Each cast member contains

- Actor Name
- Character Name

---

# 🎨 Design Philosophy

Movie of the Year focuses on delivering a premium cinematic experience.

The interface includes

- Editorial layouts
- Cinematic typography
- Layered gradients
- Glass surfaces
- Film grain
- Smooth animations
- Hover interactions
- Responsive spacing
- Modern cards
- Elegant transitions

The goal is to make every featured movie feel like the winner of a prestigious international award.

---

# 🌙 Theme System

Supports

- Dark Theme
- Light Theme
- System Theme

The selected theme is automatically remembered for future visits.

---

# 🖼 Image Support

The moderator can choose between

### Uploading an image

or

### Providing an image URL

Images are validated before saving.

Supported features

- Preview
- Replace
- Remove
- Invalid image fallback
- File validation
- Size validation

---

# 🔒 Security

The administrator password is never hardcoded.

It is loaded from the environment file.

Example

```env
ADMIN_PASSWORD=your_secure_password
```

Only `.env.example` should be uploaded to GitHub.

Never upload

- .env
- API Keys
- Secrets
- Database credentials

---

# 💾 Persistent Storage

Movie information remains available after

- Refreshing the page
- Restarting the application
- Restarting the development server

Changes are applied immediately without rebuilding the project.

---

# ⚙️ Technologies

- Next.js
- React
- TypeScript
- Tailwind CSS
- Modern CSS Animations
- Responsive Design
- Local Persistent Storage

---

# 📱 Responsive

Optimized for

- Desktop
- Laptop
- Tablet
- Mobile

---

# ♿ Accessibility

The project includes

- Keyboard navigation
- Focus indicators
- Reduced Motion support
- High contrast
- Accessible forms
- Semantic HTML

---

# 🚀 Installation

Clone the repository

```bash
git clone https://github.com/Erhanalp35/yearofmoive.git
```

Open the project

```bash
cd yearofmoive
```

Install dependencies

```bash
npm install
```

Create your environment file

```bash
copy .env.example .env
```

Run the development server

```bash
npm run dev
```

Open

```text
http://localhost:3000
```

Admin panel

```text
http://localhost:3000/admin
```

---

# 📂 Project Structure

```
/
├── app
├── components
├── public
├── lib
├── styles
├── admin
└── ...
```

---

# 🧪 Testing

The project has been designed to support testing for

- Login
- Authentication
- Validation
- Image Upload
- Theme Switching
- Responsive Layout
- Form Validation
- Content Persistence
- Production Build

---

# 📈 Roadmap

## Completed

- Public Homepage
- Admin Panel
- Password Protection
- Movie Editing
- Cast Management
- Theme System
- Image Upload
- Responsive Design
- Animations

## Planned

- Multiple Movies
- Previous Winners Archive
- Movie Categories
- Public Voting
- Trailer Support
- Search
- Cloud Storage
- Online Database
- Multiple Administrators
- Role Permissions
- Analytics Dashboard

---

# 📸 Screenshots

Screenshots will be added soon.

---

# 🤝 Contributing

Contributions, suggestions, and feature requests are always welcome.

Feel free to fork the repository and submit a pull request.

---

# 📄 License

This project is available for educational and portfolio purposes.

---

# 👨‍💻 Author

**Erhan Alp Göçmen**

Built with ❤️ using modern web technologies.
