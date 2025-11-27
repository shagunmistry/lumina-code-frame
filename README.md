# Lumina Code Frame

> The React component that turns boring code blocks into beautiful, shareable, AI-enhanced windows.

[![NPM Version](https://img.shields.io/npm/v/lumina-code-frame.svg)](https://www.npmjs.com/package/lumina-code-frame)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

[**Live Demo**](https://lumina.shagunmistry.com/) | [Documentation](https://lumina.shagunmistry.com/) | [GitHub](https://github.com/shagunmistry/lumina-code-frame)

## Features

- **Beautiful UI**: Stunning gradient themes with glass-morphic design
- **Syntax Highlighting**: Support for all major programming languages
- **AI-Powered**: Refactor, add types, fix bugs, and explain code with Google Gemini
- **Fully Customizable**: Multiple themes, padding options, and configuration
- **TypeScript**: Full TypeScript support with type definitions
- **Smooth Animations**: Powered by Motion
- **Copy to Clipboard**: One-click code copying

## Installation

```bash
npm install lumina-code-frame motion lucide-react @google/generative-ai
```

## Tailwind CSS Setup

Lumina Code Frame uses Tailwind CSS for styling. You need to have Tailwind CSS v3.0+ installed and configured in your project.

### 1. Install Tailwind CSS (if not already installed)

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 2. Configure Tailwind to scan Lumina components

Add the package path to your `tailwind.config.js` content array:

```js
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/lumina-code-frame/**/*.{js,jsx,ts,tsx}', // Add this line
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 3. Import Tailwind in your CSS

Make sure your main CSS file includes Tailwind directives:

```css
/* src/index.css or src/App.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

That's it! Lumina Code Frame will now work with your Tailwind setup.

## Quick Start

```tsx
import { CodeFrame } from 'lumina-code-frame';

function App() {
  return (
    <CodeFrame
      code="console.log('Hello, Lumina!');"
      language="javascript"
      title="example.js"
      theme="neon"
    />
  );
}
```

## Props API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `code` | `string` | **required** | The source code to display |
| `language` | `string` | `"typescript"` | Programming language for syntax highlighting |
| `title` | `string` | `"Untitled-1"` | Filename shown in window header |
| `theme` | `"neon" \| "sunset" \| "ocean" \| "forest" \| "noir" \| "graphite" \| "midnight" \| "warm" \| "bumblebee"` | `"graphite"` | Visual theme preset |
| `padding` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Padding size around the frame |
| `showLineNumbers` | `boolean` | `true` | Show line numbers in code display |
| `isEditable` | `boolean` | `false` | Allow direct code editing |
| `wrapLongLines` | `boolean` | `false` | Wrap long lines instead of scrolling |
| `apiKey` | `string` | `undefined` | Google Gemini API key for AI features |
| `onCodeChange` | `(code: string) => void` | `undefined` | Callback when code is modified |

## Themes

Lumina comes with 9 handcrafted gradient themes:

### Vibrant Themes

#### Neon
```tsx
<CodeFrame code={code} theme="neon" />
```
Pink, purple, and cyan gradient - perfect for modern, eye-catching displays.

#### Sunset
```tsx
<CodeFrame code={code} theme="sunset" />
```
Orange, red, and yellow gradient - warm and energetic.

#### Ocean
```tsx
<CodeFrame code={code} theme="ocean" />
```
Blue, teal, and emerald gradient - cool and professional.

#### Forest
```tsx
<CodeFrame code={code} theme="forest" />
```
Green, emerald, and lime gradient - fresh and natural.

#### Bumblebee
```tsx
<CodeFrame code={code} theme="bumblebee" />
```
Yellow and amber gradient - bright and cheerful.

### Dark Themes

#### Graphite (default)
```tsx
<CodeFrame code={code} theme="graphite" />
```
Zinc, slate, and gray gradient - sleek and professional.

#### Noir
```tsx
<CodeFrame code={code} theme="noir" />
```
Gray, black, and zinc gradient - ultra-dark and minimal.

#### Midnight
```tsx
<CodeFrame code={code} theme="midnight" />
```
Indigo, purple, and slate gradient - deep and mysterious.

#### Warm
```tsx
<CodeFrame code={code} theme="warm" />
```
Stone, orange, and brown gradient - earthy and sophisticated.

## AI Integration

Unlock powerful AI features by providing a Google Gemini API key:

```tsx
import { CodeFrame } from 'lumina-code-frame';

function AIExample() {
  const apiKey = process.env.REACT_APP_GEMINI_KEY;
  const [code, setCode] = useState("const x = 10;");

  return (
    <CodeFrame
      code={code}
      apiKey={apiKey}
      onCodeChange={setCode}
      title="smart-code.ts"
    />
  );
}
```

### AI Actions

When an API key is provided, users can hover over the code to reveal AI action buttons:

- **Refactor**: Improve code quality and readability
- **Add Types**: Add TypeScript type annotations
- **Fix Bugs**: Identify and fix potential issues
- **Explain**: Get a clear explanation of what the code does

### Getting a Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Store it securely in environment variables

**Important**: Never commit API keys to version control. Always use environment variables.

## Advanced Usage

### With Code Change Handler

```tsx
function Editor() {
  const [code, setCode] = useState("// Start coding...");

  return (
    <CodeFrame
      code={code}
      onCodeChange={(newCode) => {
        setCode(newCode);
        // Save to backend, localStorage, etc.
      }}
      apiKey={process.env.REACT_APP_GEMINI_KEY}
    />
  );
}
```

### Multiple Languages

```tsx
// JavaScript
<CodeFrame code={jsCode} language="javascript" />

// Python
<CodeFrame code={pythonCode} language="python" />

// Rust
<CodeFrame code={rustCode} language="rust" />

// Go
<CodeFrame code={goCode} language="go" />
```

### Custom Styling

```tsx
<div className="container mx-auto p-8">
  <CodeFrame
    code={code}
    theme="ocean"
    padding="xl"
    showLineNumbers={false}
    wrapLongLines={true}
  />
</div>
```

## TypeScript Support

Lumina is written in TypeScript and provides full type definitions:

```tsx
import { CodeFrame, CodeFrameProps, AIActionType, ThemeType } from 'lumina-code-frame';

const props: CodeFrameProps = {
  code: "const greeting: string = 'Hello';",
  language: "typescript",
  theme: "neon",
  showLineNumbers: true,
};

const theme: ThemeType = "ocean"; // Type-safe theme selection
```

## Examples

### Documentation Component

Check out the full `Documentation` component included in the package for a complete example:

```tsx
import { Documentation } from 'lumina-code-frame';

function App() {
  return <Documentation />;
}
```

## Browser Support

Lumina supports all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT © Shagun Mistry

## Support

- [Report Issues](https://github.com/shagunmistry/lumina-code-frame/issues)
- [Request Features](https://github.com/shagunmistry/lumina-code-frame/issues/new)

---

Made with ❤️ by [Shagun Mistry](https://github.com/shagunmistry)
