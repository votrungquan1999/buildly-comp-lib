# Buildly Component Library

A modern, beautiful React component library built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**. Features 5 reusable components with rich gradients, accessibility, and a premium design aesthetic.

![Buildly Component Library](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![React Compiler](https://img.shields.io/badge/React_Compiler-Enabled-61dafb?logo=react)

## ✨ Features

- 🎨 **5 Core Components**: Button, Input, Card, Modal, Badge
- 🌈 **Rich Gradients**: Vibrant blue-indigo and purple-pink gradients
- ♿ **Accessible**: ARIA labels, keyboard navigation, focus management
- 🚀 **Performance**: React Compiler + Turbopack for optimal performance
- 📱 **Responsive**: Mobile-first design approach
- 🎭 **TypeScript**: Fully typed with comprehensive interfaces
- 🔧 **Biome Linter**: Fast, modern linting and formatting

## 📦 Components

### Button
Multiple variants, sizes, and states with gradient backgrounds.

```tsx
import { Button } from 'src/components'

<Button variant="primary" size="md" loading={false}>
  Click Me
</Button>
```

**Props:**
- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost'`
- `size`: `'sm' | 'md' | 'lg'`
- `loading`: `boolean`

### Input
Form inputs with validation states, icons, and helper text.

```tsx
import { Input } from 'src/components'

<Input
  label="Email"
  type="email"
  state="default"
  prefixIcon={<MailIcon />}
  helperText="We'll never share your email"
/>
```

**Props:**
- `state`: `'default' | 'error' | 'success'`
- `prefixIcon`, `suffixIcon`: `ReactNode`
- `fullWidth`: `boolean`

### Card
Flexible container with compound components (Header, Body, Footer).

```tsx
import { Card } from 'src/components'

<Card hover shadow="lg">
  <Card.Header>
    <h2>Title</h2>
  </Card.Header>
  <Card.Body>
    Content...
  </Card.Body>
  <Card.Footer>
    Actions
  </Card.Footer>
</Card>
```

**Props:**
- `shadow`: `'sm' | 'md' | 'lg' | 'xl'`
- `hover`: `boolean`

### Modal
Accessible dialog with animations, ESC/backdrop close.

```tsx
import { Modal } from 'src/components'

<Modal isOpen={open} onClose={() => setOpen(false)} title="Confirm Action" size="md">
  <p>Modal content...</p>
</Modal>
```

**Props:**
- `isOpen`: `boolean`
- `onClose`: `() => void`
- `size`: `'sm' | 'md' | 'lg' | 'xl'`

### Badge
Color-coded tags with optional dismiss functionality.

```tsx
import { Badge } from 'src/components'

<Badge variant="success" size="md" onDismiss={() => console.log('dismissed')}>
  Active
</Badge>
```

**Props:**
- `variant`: `'primary' | 'success' | 'warning' | 'danger' | 'info'`
- `size`: `'sm' | 'md' | 'lg'`
- `onDismiss`: `() => void` (optional)



## 🚀 Getting Started

### Installation

```bash
npm install
# or
yarn install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the component demo.

### Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint      # Check for issues
npm run format    # Auto-format code
```

## 🛠 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) with App Router
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Linter**: [Biome](https://biomejs.dev/)
- **Compiler**: [React Compiler](https://react.dev/learn/react-compiler) (experimental)
- **Bundler**: [Turbopack](https://turbo.build/pack)

## 📁 Project Structure

```
buildly-comp-lib/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout with fonts
│   │   ├── page.tsx         # Component demo page
│   │   └── globals.css      # Tailwind CSS v4 config
│   └── components/
│       ├── Button/
│       ├── Input/
│       ├── Card/
│       ├── Modal/
│       ├── Badge/
│       └── index.ts         # Component exports
├── public/                   # Static assets
├── biome.json               # Biome configuration
├── package.json
└── tsconfig.json
```

## 🎨 Design Principles

1. **Vibrant Gradients**: Rich color gradients for visual depth
2. **Modern Spacing**: Consistent padding and margins using Tailwind scale
3. **Premium Shadows**: Layered shadows for elevation
4. **Smooth Animations**: CSS animations for micro-interactions
5. **Accessibility First**: ARIA labels, keyboard navigation, focus management

## 📝 License

MIT

## 🙌 Credits

Built with ❤️ using modern web technologies for frontend certification.
