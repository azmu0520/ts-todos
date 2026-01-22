# 📝 TypeScript Todo App - Learning Project

A comprehensive Todo application built with **React + TypeScript + Vite** to demonstrate TypeScript concepts and best practices.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## 🎯 Project Purpose

This project was created as a hands-on learning exercise to master TypeScript with React. It covers TypeScript concepts from basic to advanced, with clear examples and explanations in the code.

## ✨ Features

- ✅ Add, toggle, edit, and delete todos
- 🔍 Filter todos (All, Active, Completed)
- 📊 Live statistics
- 🎨 Clean, responsive UI
- 🔒 Full TypeScript type safety
- 🎣 Custom hooks
- 🌐 Context API implementation
- ♻️ useReducer pattern

## 🚀 Quick Start

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project
cd todo-react-ts

# Install dependencies
npm install

# Run development server
npm run dev
```

## 📚 TypeScript Concepts Covered

### Section 1️⃣: Basic Types

- **Interfaces** - Defining object shapes
- **Union Types** - Multiple possible types
- **Type Aliases** - Creating reusable types
- **Generic Types** - Type-safe state with `useState<T>`

**Files:** `types.ts`, `App.tsx`

### Section 2️⃣: Component Typing

- **Props Interfaces** - Typing component props
- **Function Types** - Typing callbacks and handlers
- **Event Types** - React event typing (`FormEvent`, `ChangeEvent`)
- **Array Props** - Working with typed arrays

**Files:** `TodoItem.tsx`, `TodoList.tsx`, `TodoInput.tsx`, `TodoFilters.tsx`

### Section 3️⃣: Advanced Patterns

- **Custom Hooks** - Creating reusable logic with types
- **useReducer** - Type-safe state management
- **Discriminated Unions** - Pattern matching with actions
- **Optional Props** - Optional parameters with defaults
- **Utility Types** - `Partial`, `Pick`, `Omit`, `Record`

**Files:** `hooks/useTodos.ts`, `hooks/useTodoReducer.ts`, `utilityTypes.ts`, `components/TodoItemEditable.tsx`

### Section 4️⃣: Expert Level

- **Generics** - Reusable components with type parameters
- **Generic Constraints** - Limiting generic types
- **Context API** - Typed React Context
- **Type Guards** - Runtime type checking
- **Type Narrowing** - Helping TypeScript understand types
- **Advanced Types** - Mapped types, conditional types, template literals

**Files:** `components/GenericList.tsx`, `context/TodoContext.tsx`, `utils/typeGuards.ts`, `advancedTypes.ts`

## 📁 Project Structure

```
src/
├── types.ts                          # Core type definitions
├── App.tsx                           # Basic implementation
├── AppWithHooks.tsx                  # Using custom hooks
├── AppWithContext.tsx                # Using Context API
│
├── components/
│   ├── TodoItem.tsx                  # Todo item component
│   ├── TodoList.tsx                  # Todo list component
│   ├── TodoInput.tsx                 # Input with event typing
│   ├── TodoFilters.tsx               # Filter buttons
│   ├── TodoItemEditable.tsx          # Advanced component with optional props
│   └── GenericList.tsx               # Generic reusable list component
│
├── hooks/
│   ├── useTodos.ts                   # Custom hook for todo logic
│   └── useTodoReducer.ts             # useReducer implementation
│
├── context/
│   └── TodoContext.tsx               # Context API with TypeScript
│
├── utils/
│   └── typeGuards.ts                 # Type guard examples
│
```

## 🎓 Key Learning Points

### 1. Type Safety

```typescript
// TypeScript prevents runtime errors
const todo: Todo = {
  id: "123", // ✅ string
  text: "Learn", // ✅ string
  completed: 0, // ❌ Error! Must be boolean
};
```

### 2. Discriminated Unions

```typescript
type TodoAction =
  | { type: "ADD"; text: string }
  | { type: "TOGGLE"; id: string }
  | { type: "DELETE"; id: string };

// TypeScript knows which fields exist based on 'type'
```

### 3. Generics

```typescript
function List<T>({ items }: { items: T[] }) {
  // Works with any type while maintaining type safety
}
```

### 4. Type Guards

```typescript
function isTodo(obj: any): obj is Todo {
  return obj && typeof obj.id === "string";
}

if (isTodo(data)) {
  // TypeScript knows 'data' is Todo here!
}
```

## 🛠️ Technologies Used

- **React 18** - UI library
- **TypeScript 5** - Type safety
- **Vite** - Build tool
- **CSS3** - Styling

## 📖 Code Highlights

Every file contains **detailed comments** explaining TypeScript concepts:

```typescript
// 🎯 Markers like this indicate important TS concepts
// Each concept is explained with examples
// Try breaking the types to see TypeScript's error messages!
```

## 🎯 Practice Exercises

1. **Break the types** - Remove type annotations and fix the errors
2. **Add new features** - Try adding:
   - Due dates with proper typing
   - Tags/categories
   - Priority levels
   - Local storage persistence
3. **Experiment** - Change types and see how it affects the app
4. **Extend** - Add your own components with proper typing

## 🐛 Common TypeScript Errors & Solutions

### Error: Property 'X' does not exist

```typescript
// ❌ Problem
const todo = { id: "1" };
console.log(todo.text); // Error!

// ✅ Solution: Define proper type
const todo: Todo = { id: "1", text: "...", completed: false };
```

### Error: Argument of type 'X' is not assignable to parameter of type 'Y'

```typescript
// ❌ Problem
handleToggle(123); // Expects string!

// ✅ Solution: Pass correct type
handleToggle("123");
```

### Error: Object is possibly 'undefined'

```typescript
// ❌ Problem
const value = maybeUndefined.text; // Error!

// ✅ Solution: Check first
const value = maybeUndefined?.text;
```

## 📝 Notes

- This is a **learning project** focused on TypeScript concepts
- Code includes extensive comments for educational purposes
- Multiple implementations (hooks, reducer, context) show different patterns
- Real-world apps would pick one pattern and stick with it

## 🤝 Contributing

This is a personal learning project, but feel free to:

- Fork it for your own learning
- Suggest improvements via issues
- Share your own TypeScript learnings

## 📄 License

MIT License - feel free to use this for learning!

## 🙏 Acknowledgments

- Built while learning TypeScript fundamentals
- Inspired by various TypeScript tutorials and documentation
- Special thanks to the TypeScript and React communities

---

**Happy Learning! 🚀**

If you found this helpful, give it a ⭐️!
