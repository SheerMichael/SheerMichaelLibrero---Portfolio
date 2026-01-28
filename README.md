# Portfolio Project - Vanilla HTML, Tailwind CSS & JavaScript

A modern, responsive portfolio website built with vanilla HTML, Tailwind CSS, and JavaScript. All data is stored in browser localStorage - no server or database required!

## Features

- **Fully Client-Side**: No PHP or database needed - runs entirely in the browser
- **localStorage Persistence**: All your data persists across browser sessions
- **Responsive Design**: Beautiful UI built with Tailwind CSS
- **Dynamic Sections**: Projects, Skills, Education, Experience, and Certifications
- **CRUD Operations**: Add, edit, and delete entries for all sections
- **Mock Data**: Comes pre-loaded with sample data that you can edit

## Project Structure

```
ADS/
├── index.html              # Main HTML page
├── js/
│   └── portfolio.js        # All JavaScript logic with localStorage
├── src/
│   ├── input.css           # Tailwind CSS source
│   └── output.css          # Compiled Tailwind CSS
└── assets/                 # Images and icons
```

## Setup Instructions

### Quick Start

1. Simply open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari)
2. That's it! The app will automatically initialize with sample data on first run

### No Installation Required

- ✅ No PHP server needed
- ✅ No MySQL database needed  
- ✅ No npm install needed (Tailwind CSS already compiled)
- ✅ Just open the HTML file and start using it!

## How It Works

### Data Storage

All data is stored in your browser's localStorage with these keys:
- `portfolio_profile` - Your profile information
- `portfolio_projects` - Your projects
- `portfolio_skills` - Your skills
- `portfolio_education` - Education history
- `portfolio_experience` - Work experience
- `portfolio_certifications` - Certifications
- `portfolio_technologies` - Tech stack/technologies

### First Run

On the first run, the application automatically populates localStorage with sample data including:
- A sample profile with contact information
- Example projects with technologies
- Sample skills at various proficiency levels
- Education and experience entries
- Sample certification

You can edit or delete this data through the UI.

## Features by Section

### Profile
- Display name, title, bio
- Contact information sidebar (email, phone, GitHub, LinkedIn)
- Profile photo
- Location

### Projects
- Add/Edit/Delete projects
- Project title, description, GitHub link
- Project images
- Technology tags with icons
- Responsive grid layout

### Skills
- Add/Delete skills
- Skill name and proficiency level
- Table view with actions

### Education
- Add/Edit/Delete education entries
- Degree, institution, dates
- Timeline display with icons

### Experience
- Add/Edit/Delete work experience
- Position, company, description
- Start and end dates (with "Present" option)
- Visual timeline with connector lines
- Fun "dinosaur ending" when you reach the end

### Certifications
- Add/Edit/Delete certifications
- Certificate title, issuer, date
- Credential URL links

## Technologies Used

- **HTML5**: Semantic markup
- **Tailwind CSS v4.1**: Utility-first styling
- **Vanilla JavaScript**: No frameworks, pure ES6+
- **localStorage API**: Client-side data persistence

## Browser Compatibility

Works on all modern browsers that support:
- localStorage
- ES6 JavaScript
- CSS Grid/Flexbox
- Modern CSS features

Tested on:
- Google Chrome 90+
- Mozilla Firefox 88+
- Microsoft Edge 90+
- Safari 14+

##Data Management

### Viewing Your Data

1. Open browser DevTools (F12)
2. Navigate to Application → Storage → Local Storage
3. Select your domain
4. View all `portfolio_*` keys

### Clearing Data

To start fresh:
1. Open DevTools → Application → Local Storage
2. Right-click on the domain → Clear
3. Refresh the page - sample data will be reloaded

### Exporting Data

Your data is in localStorage as JSON. To export:
```javascript
// Open browser console and run:
Object.keys(localStorage)
    .filter(key => key.startsWith('portfolio_'))
    .forEach(key => console.log(key, localStorage.getItem(key)));
```

## Customization

### Changing Colors

The color scheme uses CSS custom properties in `src/output.css`:
- `--color-primary`: Main accent color (#1E0073)
- `--color-divider`: Divider lines
- `--color-nav-bg`: Navigation background
- `--color-section-bg`: Card backgrounds

### Adding New Technologies

Edit the `mockTechnologies` array in `js/portfolio.js` (lines ~20-30) before first run, or use localStorage directly.

## Advantages Over PHP Version

✅ **No Server Required**: Works with just a web browser  
✅ **Instant Setup**: No XAMPP, LAMP, or server configuration  
✅ **Portable**: Share as a ZIP file - works anywhere  
✅ **Fast**: No database queries or network latency  
✅ **Privacy**: All data stays on your device  
✅ **Easy Deployment**: Host on any static file server (GitHub Pages, Netlify, Vercel)

## Limitations

⚠️ **Local Only**: Data doesn't sync across devices or browsers  
⚠️ **No Authentication**: Anyone with access to the browser can edit  
⚠️ **Storage Limit**: ~5-10MB localStorage limit per origin  
⚠️ **No Backup**: Clearing browser data will delete everything  

## Author

Sheer Michael C. Librero - Full Stack Developer Portfolio

## License

This project is for educational and personal use.
