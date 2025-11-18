# Hope Street Health - Medication Lookup

## Overview
A free, accessible medication lookup tool built for Hope Street Health Center in South Los Angeles. This web application helps Maria Rodriguez (volunteer coordinator), Dr. James Chen, and 12,000 low-income patients quickly find basic medication information.

### Purpose
After the 43-day government shutdown (October-November 2025), the clinic lost access to their Electronic Health Records system and medication database. This tool provides free, immediate access to critical medication information for patients who cannot afford expensive pharmacist consultations.

### Current State
- **Live**: Fully functional medication lookup tool
- **Database**: 10 common medications (expandable)
- **Mobile-responsive**: Works on all devices (320px phones to desktop)
- **Accessible**: High contrast, large text, simple language

## Recent Changes
**November 18, 2025**
- Initial build completed
- Created medication database with 10 most common medications
- Implemented real-time search functionality
- Built mobile-responsive interface with accessibility features
- Fixed CSV parsing to handle comma-separated values in fields

## Project Architecture

### File Structure
```
.
├── index.html          # Main HTML structure
├── styles.css          # Responsive, accessible styling
├── script.js           # Search functionality and CSV parsing
├── medications.csv     # Database of 10 medications
└── replit.md          # This documentation file
```

### Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Data Storage**: CSV file (client-side loading)
- **Server**: Python HTTP server (port 5000)
- **No dependencies**: Works offline after initial load

### Key Features
1. **Real-time Search**: Type-as-you-search with instant results
2. **Medication Display**: Shows 6 critical information fields per medication
3. **Mobile-Responsive**: Adapts to screen sizes from 320px to 1024px+
4. **Accessible Design**: 
   - High contrast colors (#2C5F8D blue, #C41E3A red warnings)
   - Minimum 16px font size
   - 44px minimum touch targets
   - Works with screen readers
5. **Error Handling**: Shows available medications when search fails

### Medications in Database
1. Lisinopril (blood pressure)
2. Metformin (diabetes)
3. Amlodipine (blood pressure/chest pain)
4. Atorvastatin (cholesterol)
5. Levothyroxine (thyroid)
6. Omeprazole (heartburn/GERD)
7. Sertraline (depression/anxiety)
8. Azithromycin (antibiotic)
9. Gabapentin (nerve pain/seizures)
10. Hydrochlorothiazide (blood pressure)

## User Preferences
- **Simple language**: No medical jargon
- **High contrast**: For patients with vision issues
- **Large text**: Readable without glasses
- **Mobile-first**: Many patients use smartphones
- **Fast loading**: Works on slow clinic internet

## Success Metrics
✅ Search works in under 1 second
✅ All 10 medications load correctly
✅ Mobile-responsive (320px to 1024px+)
✅ Accessible design (WCAG guidelines)
✅ Works without internet after initial load

## Future Enhancements
- Add more medications to database based on patient needs
- Add Spanish language support (60% of patients)
- Add pill identification by shape/color
- Add drug interaction warnings
- Track most-searched medications to prioritize additions

## Deployment
- Server runs on port 5000
- Uses Python's built-in HTTP server
- No external dependencies required
- Can be deployed to Replit or any static hosting service
