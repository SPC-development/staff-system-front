# Project Structure

This document outlines the structure and purpose of various directories and components in the project. It is designed to support a Next.js application with a focus on modularity, reusability, and scalability.

---

## Directory Structure

```
.
├── app/                # Application routes and layouts
│   ├── page.tsx        # Main page (home route)
│   ├── layout.tsx      # Root layout for all routes
│   ├── globals.css     # Global styles
│   ├── fonts/          # Custom fonts
│   ├── about/          # Example of nested route (app/about/page.tsx)
│   │   └── page.tsx
│   └── contact/        # Example of nested route (app/contact/page.tsx)
│       └── page.tsx
├── components/         # Reusable components (not treated as routes)
│   ├── ui/             # UI components (buttons, modals, etc.)
│   │   ├── forms/
│   │   │   ├── InputField.tsx
│   │   │   ├── TextareaField.tsx
│   │   │   ├── SelectField.tsx
│   │   │   ├── CheckboxField.tsx
│   │   │   └── ValidationMessage.tsx
│   │   ├── buttons/
│   │   │   ├── Button.tsx
│   │   │   ├── IconButton.tsx
│   │   │   └── ToggleButton.tsx
│   │   ├── feedback/
│   │   │   ├── Alert.tsx
│   │   │   ├── Toast.tsx
│   │   │   └── Spinner.tsx
│   │   ├── navigation/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Tabs.tsx
│   │   │   └── Pagination.tsx
│   │   │   └── ContentWrapper.tsx
│   │   │   └── MonthlyNav.tsx
│   │   ├── display/
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── Tooltip.tsx
│   │   │   └── ProgressBar.tsx
│   │   │   └── ProjectSummaryCards.tsx
│   │   │   └── RecentProgressCard.tsx
│   │   │   └── TasksDetails.tsx
│   │   ├── typography/
│   │   │   ├── Heading.tsx
│   │   │   ├── Text.tsx
│   │   │   └── Divider.tsx
│   │   ├── media/
│   │   │   ├── Image.tsx
│   │   │   ├── VideoPlayer.tsx
│   │   │   └── Gallery.tsx
│   ├── layout/         # Layout components (headers, footers, etc.)
│   │   ├── Container.tsx
│   │   ├── Grid.tsx
│   │   ├── Flex.tsx
│   │   └── Section.tsx
│   ├── hooks/          # Custom React hooks
│   │   ├── useTheme.ts
│   │   ├── useAuth.ts
│   │   └── useFetch.ts
│   ├── utils/          # Utility functions and constants
│   │   ├── helpers.ts
│   │   ├── constants.ts
│   │   └── validations.ts
│   ├── context/        # Context providers for global state management
│   │   ├── ThemeContext.tsx
│   │   ├── AuthContext.tsx
│   │   └── UserContext.tsx
├── public/             # Static assets (images, icons, etc.)
│   ├── favicon.ico
│   ├── images/
│   │   ├── logo.png
│   │   └── banner.jpg
│   ├── icons/
│   │   ├── menu.svg
│   │   └── close.svg
│   └── videos/
│       └── intro.mp4
├── styles/             # Global and modular CSS/SCSS files
│   ├── globals.css
│   └── Home.module.css
├── doc/                # Documentation and guidelines
│   ├── README.md
│   ├── CHANGELOG.md
│   └── CONTRIBUTING.md
├── next.config.js      # Next.js configuration file
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
└── README.md           # Project documentation
```

---

## Component Descriptions

### **1. Forms**

Reusable components for form fields and validation.

- **`InputField.tsx`**: A generic input field for text, email, password, etc.
- **`TextareaField.tsx`**: A multiline text area for longer input.
- **`SelectField.tsx`**: A dropdown menu for selecting options.
- **`CheckboxField.tsx`**: A checkbox input for true/false values.
- **`ValidationMessage.tsx`**: Displays validation errors or help text for form fields.

### **2. Buttons**

Components for various types of buttons.

- **`Button.tsx`**: A standard button component with primary, secondary, or other styles.
- **`IconButton.tsx`**: A button with an icon, useful for actions like "close" or "edit".
- **`ToggleButton.tsx`**: A button that toggles between states (e.g., on/off).

### **3. Feedback**

Components to provide feedback to the user.

- **`Alert.tsx`**: Displays alert messages (e.g., success, error, warning).
- **`Toast.tsx`**: Temporary notifications that appear and disappear after a timeout.
- **`Spinner.tsx`**: A loading spinner to indicate progress.

### **4. Navigation**

Components for navigating the application.

- **`Navbar.tsx`**: The main navigation bar for the application.
- **`Sidebar.tsx`**: A side menu for additional navigation options.
- **`Tabs.tsx`**: A tabbed interface for switching between views.
- **`Pagination.tsx`**: A component for paginating large datasets or lists.

### **5. Display**

Components to display information visually.

- **`Card.tsx`**: A container for grouping related information.
- **`Modal.tsx`**: A dialog box overlay for displaying content or forms.
- **`Avatar.tsx`**: A component to display user profile pictures.
- **`Badge.tsx`**: A small indicator for notifications or statuses.
- **`Tooltip.tsx`**: An information popup that appears on hover or focus.

### **6. Typography**

Components for text and headings.

- **`Heading.tsx`**: A component for page or section titles (e.g., `h1` to `h6`).
- **`Text.tsx`**: A component for paragraphs or inline text.
- **`Divider.tsx`**: A horizontal or vertical line to separate content.

### **7. Media**

Components for handling media like images and videos.

- **`Image.tsx`**: A wrapper for images with optional optimization.
- **`VideoPlayer.tsx`**: A component to embed and control videos.
- **`Gallery.tsx`**: A component to display a collection of images or videos.

### **8. Layout**

Components to structure the application layout.

- **`Container.tsx`**: A wrapper for page content with optional padding.
- **`Grid.tsx`**: A grid layout system for responsive design.
- **`Flex.tsx`**: A flexbox utility component for layout.
- **`Section.tsx`**: A component to define distinct sections of a page.

### **9. Hooks**

Custom hooks to encapsulate reusable logic.

- **`useTheme.ts`**: Provides theme management utilities.
- **`useAuth.ts`**: Handles user authentication logic.
- **`useFetch.ts`**: A hook for making API requests.

### **10. Utils**

Utility functions and constants.

- **`helpers.ts`**: General-purpose helper functions.
- **`constants.ts`**: Stores constant values used across the application.
- **`validations.ts`**: Validation utilities for forms and inputs.

### **11. Context**

Context providers for global state management.

- **`ThemeContext.tsx`**: Provides a theme context for the application.
- **`AuthContext.tsx`**: Manages authentication state.
- **`UserContext.tsx`**: Stores user-related data and preferences.

---

## Contribution Guidelines

### Adding a New Component

1. Determine the category of the new component (e.g., `forms`, `buttons`, `feedback`).
2. Create the component file in the appropriate folder.
3. Follow the naming conventions:
   - Use `PascalCase` for file names (e.g., `NewComponent.tsx`).
   - Keep the name descriptive and relevant to the component's purpose.

### Best Practices

- Write clear and reusable components.
- Ensure proper typing with TypeScript.
- Add documentation in comments where necessary.
- Test components before committing.

### Documentation

Update this document whenever new components or categories are added.
