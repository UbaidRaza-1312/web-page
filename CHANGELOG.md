# Changelog

This changelog documents the changes made to make the website responsive and mobile-first.

## Files Modified

- **`app/layout.tsx`**: Added the viewport meta tag to the `<head>` to ensure proper scaling and responsiveness on all devices.
- **`app/components/Header.tsx`**: Added the markup for a CSS-only hamburger menu, which is displayed on mobile and tablet screens.
- **`app/components/Header.module.css`**: Added responsive styles for the header, including a CSS-only hamburger menu, and adjusted padding and spacing for smaller screens.
- **`app/components/Hero.tsx`**: Wrapped the buttons in a `div` with a `buttons` class to allow for responsive styling.
- **`app/components/Hero.module.css`**: Added responsive styles for the hero section, including adjustments to font sizes, padding, and button layout for smaller screens.
- **`app/components/DecorativeElements.module.css`**: Added responsive styles to hide the decorative elements on smaller screens to improve the mobile layout.
- **`app/components/Button.module.css`**: Added responsive styles to adjust the padding and font size of the buttons for smaller screens.
