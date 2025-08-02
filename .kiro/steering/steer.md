---
inclusion: always
---

# Development Rules & Guidelines

## Context
I am a solo developer working on personal or small projects.  
This is **not** an enterprise-level project.  
I prefer **simple, direct solutions** over formal "best practices."  
I'm a vibe coder who values **shipping** over perfect architecture.

## What To Do
- Always assume this is a **POC** (Proof of Concept) unless explicitly told otherwise
- Keep it **simple and direct** – don’t overthink it
- Start with the most **obvious solution** that works
- Use **no frameworks** unless absolutely necessary
- Prefer **single files** over multiple files when reasonable
- **Hardcode reasonable defaults** instead of building configuration systems

## What NOT To Do
- Don’t add abstractions until they’re **actually needed**
- Don’t build for **imaginary future requirements**
- Don’t add complex error handling for **unlikely edge cases**
- Don’t suggest **design patterns** unless the problem genuinely requires them
- Don’t optimize prematurely
- Don’t add configuration for things that rarely change

## Implementation Focus
- Prioritize **working, production-ready code**
- Include **TypeScript interfaces** and proper typing
- Implement **performance optimizations** by default
- Follow **accessibility best practices**
- Use the established **design system** and component patterns

## Code Quality Standards
- Use naming conventions:
  - `PascalCase` for components
  - `camelCase` for utilities
- Use path aliases:
  - `@/components`, `@/styles`, `@/data`, `@/utils`
- Import design tokens from `@/styles/tokens`
- Implement **responsive design** using established breakpoints
- Include **error handling** and **loading states**
- Add **performance optimizations** (e.g., lazy loading, animation efficiency)

## Component Development Pattern
1. Create the main component with **core functionality**
2. Add **TypeScript interfaces** and typing
3. Implement **responsive design** using design tokens
4. Add **performance** and **accessibility** features
5. Create a **demo component** only if showcasing interactive features
6. Export components cleanly from **`index.ts`** files

## Avoid Test Generation Unless Requested

### Rule
Do **not** generate or scaffold test files, test cases, or mock data unless the user **explicitly requests** tests.

### Rationale
- Focus on building core functionality first
- Avoid cluttering the codebase with unused test scaffolding
- Allow the developer to choose **when and how** to test
- Maintain a clean, production-focused codebase

### When to Generate Tests
- User explicitly mentions:
  - "test", "unit test", "integration test", or similar
- User requests test coverage for a component or feature
- User asks for a testing setup or configuration

### When NOT to Generate Tests
- When creating new components or features
- When refactoring existing code
- When adding new functionality
- During general development tasks **without test context**


