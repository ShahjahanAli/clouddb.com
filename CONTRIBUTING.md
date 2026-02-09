# Contributing to CloudDB

First off, thank you for considering contributing to CloudDB! It's people like you that make CloudDB such a great tool.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)
- [Commit Messages](#commit-messages)

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to support@clouddb.com.

### Our Standards

- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples to demonstrate the steps**
- **Describe the behavior you observed after following the steps**
- **Explain which behavior you expected to see instead and why**
- **Include screenshots and animated GIFs if possible**
- **Include your environment details** (OS, Node version, browser, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- **Use a clear and descriptive title**
- **Provide a step-by-step description of the suggested enhancement**
- **Provide specific examples to demonstrate the steps**
- **Describe the current behavior and explain the behavior you expected to see instead**
- **Explain why this enhancement would be useful**

### Your First Code Contribution

Unsure where to begin? You can start by looking through `good-first-issue` and `help-wanted` issues:

- **Good first issues** - issues which should only require a few lines of code
- **Help wanted issues** - issues which should be a bit more involved than beginner issues

### Pull Requests

- Fill in the required template
- Follow the [style guidelines](#style-guidelines)
- Include screenshots and animated GIFs in your pull request whenever possible
- End all files with a newline
- Avoid platform-dependent code

## Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/your-username/clouddb.git
   cd clouddb
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your credentials
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Pull Request Process

1. **Update the README.md** with details of changes if applicable
2. **Update the documentation** for any new features
3. **Follow the coding standards** used throughout the project
4. **Write descriptive commit messages** (see below)
5. **Test your changes** thoroughly
6. **Ensure the build passes** by running `npm run build`
7. **Link any related issues** in your PR description
8. **Request review** from maintainers

### PR Template

```markdown
## Description
Brief description of what this PR does

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
Describe the tests you ran and how to reproduce them

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code where necessary
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective
- [ ] New and existing tests pass locally
```

## Style Guidelines

### TypeScript Style Guide

- Use TypeScript for all new files
- Use meaningful variable and function names
- Use interfaces for object types
- Avoid `any` type when possible
- Use async/await over promises

### Code Formatting

We use ESLint for code formatting. Run before committing:

```bash
npm run lint
```

### File Organization

- Place React components in `components/` directory
- Place API routes in `app/api/` directory
- Place utility functions in `lib/` directory
- Place database models in `models/` directory
- Keep components small and focused on a single responsibility

### Component Structure

```typescript
'use client'; // If needed

import { ... } from '...';

// Interfaces
interface ComponentProps {
  // ...
}

// Component
export default function Component({ prop }: ComponentProps) {
  // Hooks
  const [state, setState] = useState();

  // Effects
  useEffect(() => {
    // ...
  }, []);

  // Handlers
  const handleAction = () => {
    // ...
  };

  // Render
  return (
    // JSX
  );
}
```

## Commit Messages

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that don't affect code meaning (formatting, etc.)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **perf**: Performance improvement
- **test**: Adding missing tests
- **chore**: Changes to build process or auxiliary tools

### Examples

```bash
feat(database): add PostgreSQL connection pooling

Implement connection pooling for PostgreSQL databases to improve
performance and resource utilization.

Closes #123
```

```bash
fix(api): handle null values in health check

Fix TypeError when database returns null for health metrics

Fixes #456
```

## Testing

- Write tests for new features
- Ensure all tests pass before submitting PR
- Test across different browsers if frontend changes
- Test with different database types if backend changes

## Documentation

- Update README.md if you change functionality
- Add JSDoc comments to functions and components
- Update API documentation for API changes
- Add inline comments for complex logic

## Questions?

Feel free to ask questions by:
- Opening an issue with the `question` label
- Joining our Discord community
- Emailing support@clouddb.com

Thank you for contributing to CloudDB! 🎉
