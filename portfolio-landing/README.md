# Portfolio Landing Page

A modern, responsive landing page built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- **Expertise Section**: Showcase your skills and areas of expertise with beautiful card layouts
- **About Me Section**: Tell your story and share your professional background
- **Contact Section**: Interactive contact form and contact information display
- **Responsive Design**: Fully responsive layout that works on all devices
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **Modern UI**: Clean, professional design with smooth animations and transitions
- **Google Fonts**: Uses Inter font family for a modern, clean typography

## Getting Started

### Prerequisites

- Node.js 18+ installed on your system
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd portfolio-landing
```

2. Install dependencies (already done):
```bash
npm install
```

### Development

To run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build

To create a production build:
```bash
npm run build
```

### Start Production Server

To start the production server:
```bash
npm start
```

## Customization

### Update Content

Edit `/app/page.tsx` to customize:
- Hero section text
- Expertise cards (skills and descriptions)
- About me content
- Contact information (email, phone, location)

### Update Styling

- Global styles: `/app/globals.css`
- Tailwind configuration: `tailwind.config.ts`
- Component-specific styles are inline using Tailwind utility classes

### Update Metadata

Edit `/app/layout.tsx` to change:
- Page title
- Meta description
- Font family

## Project Structure

```
portfolio-landing/
├── app/
│   ├── globals.css       # Global styles and Tailwind directives
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main landing page component
├── node_modules/         # Dependencies
├── public/               # Static assets
├── next.config.ts        # Next.js configuration
├── package.json          # Project dependencies and scripts
├── postcss.config.mjs    # PostCSS configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Technologies Used

- **Next.js 16**: React framework for production
- **React 19**: JavaScript library for building user interfaces
- **TypeScript**: Typed superset of JavaScript
- **Tailwind CSS 4**: Utility-first CSS framework
- **PostCSS**: CSS transformation tool

## Features Breakdown

### Navigation
- Fixed navigation bar with smooth scrolling to sections
- Responsive design with backdrop blur effect

### Hero Section
- Eye-catching gradient text
- Clear value proposition

### Expertise Section
- Three customizable skill cards
- Gradient icons and hover effects
- Clean, modern card design

### About Me Section
- Detailed professional background
- Easy-to-read layout with proper spacing

### Contact Section
- Contact information cards (email, phone, location)
- Functional contact form with validation
- Success message on form submission
- Responsive two-column layout

### Footer
- Simple, clean footer with copyright information

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC

## Notes

- The contact form currently shows a success message but doesn't send emails. To add email functionality, integrate with a service like SendGrid, Resend, or EmailJS.
- Update the contact information with your actual details before deploying.
- Consider adding your own images, logo, and branding elements.
