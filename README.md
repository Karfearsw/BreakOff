# BreakOff - Homeless Resource Connection Platform

BreakOff is a comprehensive web application designed to bridge the gap between homeless individuals and available resources. It provides clear, accessible information about assistance programs while enabling organizations, individuals, and businesses to offer help efficiently.

## Features

### For Resource Seekers
- **Resource Search**: Find shelters, food banks, medical care, employment services, mental health support, and legal aid
- **Location-Based Results**: Search by location to find nearby resources
- **Detailed Information**: Get complete details including:
  - **Where**: Exact addresses and locations
  - **When**: Operating hours and availability
  - **How Much**: Cost information (many services are free)
  - **Who**: Contact information and eligibility requirements
- **Mobile-Friendly**: Responsive design works on all devices

### For Resource Providers
- **Organization Registration**: Non-profits and service organizations can list their services
- **Individual Help Offers**: People can offer direct assistance like meals, transportation, or mentoring
- **Business Partnerships**: Companies can partner to provide employment opportunities or services
- **Easy Management**: Simple forms to add and update resource information

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Modern CSS with Flexbox and Grid
- **Icons**: Font Awesome
- **Responsive**: Mobile-first design approach

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs as a static website

### Installation

1. Clone or download the project files
2. Ensure all files are in the same directory:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`

3. Open `index.html` in your web browser

### File Structure
```
breakoff/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Usage

### Finding Resources
1. Navigate to the "Find Resources" section
2. Enter your location in the search box
3. Select a specific resource type or leave as "All Resources"
4. Click "Search" to see available resources
5. Click "Get Help" on any resource card to see contact information

### Providing Help
1. Go to the "Provide Help" section
2. Choose your category:
   - **Organizations**: Register your non-profit or service organization
   - **Individuals**: Offer personal assistance like meals, rides, or support
   - **Businesses**: Partner to provide jobs or services
3. Fill out the appropriate form
4. Submit to be added to the resource network

## Sample Resources

The application comes with sample data including:
- Downtown Shelter (24/7 emergency shelter)
- Community Food Bank (free food pantry)
- Free Health Clinic (basic medical care)
- Job Training Center (employment services)
- Mental Health Support (counseling and support groups)
- Legal Aid Society (free legal assistance)

## Customization

### Adding New Resources
To add new resources, modify the `sampleResources` array in `script.js`:

```javascript
const newResource = {
    id: 7,
    name: "Your Resource Name",
    type: "shelter", // shelter, food, medical, employment, mental-health, legal
    address: "123 Your Street, City",
    phone: "(555) 123-4567",
    hours: "Mon-Fri 9AM-5PM",
    cost: "Free",
    description: "Description of services",
    contact: "Contact Person",
    email: "contact@email.com"
};
```

### Styling Changes
Modify `styles.css` to change:
- Colors and branding
- Layout and spacing
- Typography
- Mobile responsiveness

### Adding New Features
Extend `script.js` to add:
- Map integration
- Real-time chat
- User accounts
- Database connectivity
- API integrations

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

### Planned Features
- **Interactive Maps**: Visual location display with Google Maps integration
- **Real-time Updates**: Live availability status for shelters and services
- **User Accounts**: Personal profiles for both seekers and providers
- **Rating System**: Community feedback on resources
- **Multi-language Support**: Spanish, French, and other languages
- **SMS Integration**: Text message alerts and updates
- **Database Backend**: Persistent data storage
- **Admin Dashboard**: Management interface for administrators
- **Mobile App**: Native iOS and Android applications

### Technical Improvements
- Backend API development
- Database integration (PostgreSQL/MongoDB)
- User authentication system
- Content management system
- Analytics and reporting
- SEO optimization

## Contributing

We welcome contributions to improve BreakOff:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Areas for Contribution
- UI/UX improvements
- Accessibility enhancements
- New feature development
- Bug fixes
- Documentation updates
- Translation support

## License

This project is open source and available under the MIT License.

## Contact

For questions, suggestions, or partnership opportunities, please contact:
- Email: info@breakoff.org
- Website: www.breakoff.org

## Acknowledgments

- Font Awesome for icons
- Community organizations for resource data
- Volunteers and contributors
- Homeless advocacy groups for guidance

---

**BreakOff - Making a difference, one connection at a time.**