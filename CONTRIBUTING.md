# Contributing Guide

Thank you for your interest in contributing to DeepShield! This document provides guidelines for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Respect others' opinions and contributions

## Getting Started

1. Fork the repository
2. Clone your fork
3. Create a branch: `git checkout -b feature-name`
4. Make your changes
5. Commit: `git commit -m "Add feature description"`
6. Push: `git push origin feature-name`
7. Create a Pull Request

## Development Workflow

### 1. Backend Changes

```bash
cd server
npm run dev
```

- Follow Express.js conventions
- Use async/await for asynchronous code
- Add input validation
- Write error handling

### 2. Frontend Changes

```bash
cd client
npm run dev
```

- Use React hooks (useState, useEffect, useContext)
- Keep components modular and reusable
- Use Tailwind CSS for styling
- Follow React naming conventions

### 3. AI Service Changes

```bash
cd ai-service
pip install -r requirements.txt
python main.py
```

- Use type hints
- Add docstrings to functions
- Test with various input types
- Document ML model details

## Code Standards

### Backend (Node.js)
```javascript
// Use const/let, avoid var
const express = require('express');

// Use arrow functions
const handler = (req, res) => {
  res.json({ status: 'ok' });
};

// Use async/await
async function getData() {
  try {
    const data = await fetchData();
    return data;
  } catch (error) {
    console.error(error);
  }
}
```

### Frontend (React)
```jsx
// Use functional components
export default function MyComponent() {
  const [state, setState] = useState(null);

  useEffect(() => {
    // side effects here
  }, []);

  return <div>Component JSX</div>;
}
```

### AI Service (Python)
```python
# Use type hints
from typing import List, Dict

def analyze_audio(file_path: str) -> Dict[str, float]:
    """Analyze audio file for deepfake detection."""
    # implementation
    return {"score": 0.85}
```

## Testing

### Backend Tests
```bash
cd server
npm test
```

### Frontend Tests
```bash
cd client
npm test
```

### AI Service Tests
```bash
cd ai-service
pytest
```

## Pull Request Process

1. Update README.md with any new features
2. Update API_DOCUMENTATION.md if adding new endpoints
3. Ensure all tests pass
4. Fill out the PR template
5. Request review from maintainers
6. Address feedback and iterate

## Commit Message Format

Use clear, descriptive commit messages:

```
feat: Add audio analysis feature
fix: Resolve authentication bug
docs: Update API documentation
style: Format code with prettier
refactor: Reorganize file structure
test: Add unit tests for validation
```

## Issue Reporting

When reporting issues, include:
- Detailed description
- Steps to reproduce
- Expected vs actual behavior
- Environment (OS, versions)
- Screenshots/logs if applicable

## Feature Requests

- Provide clear use case
- Explain expected behavior
- Suggest implementation approach
- Consider backwards compatibility

## Questions?

- Open a discussion in GitHub Discussions
- Create an issue with [QUESTION] label
- Contact maintainers

Thank you for contributing!