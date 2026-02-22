# Contributing to DeepGuard

We love your input! We want to make contributing to DeepGuard as easy and transparent as possible.

## Development Process

We use GitHub to host code, track issues, and manage pull requests.

### Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/deepguard.git`
3. Create feature branch: `git checkout -b feat/amazing-feature`
4. Follow the development setup in [DEVELOPMENT.md](./DEVELOPMENT.md)

### Development Setup

```bash
# Frontend
cd client && npm install && npm run dev

# Backend
cd server && npm install && npm run dev

# AI Model
cd ai-model && python -m venv venv && source venv/bin/activate && pip install -r requirements.txt && python main.py
```

## Making Changes

### Code Standards

#### JavaScript/TypeScript
- Use ES6+ features
- Follow ESLint rules
- Use meaningful variable names
- Add comments for complex logic
- Format with Prettier (2-space indentation)

#### Python
- Follow PEP 8
- Use type hints
- Add docstrings to functions
- Format with Black

#### Commit Messages
```
feat: add support for new feature
fix: resolve bug in upload
docs: update API documentation
style: format code
refactor: restructure module
test: add unit tests
chore: update dependencies
```

### Testing

Make sure your changes don't break existing functionality:

```bash
# Frontend tests (if added)
cd client && npm test

# Backend tests (if added)
cd server && npm test

# Manual testing
1. Test in all browsers (Chrome, Firefox, Safari)
2. Test on mobile devices
3. Test file uploads (images and videos)
4. Test authentication flow
```

### Pull Request Process

1. Update README.md with any new features or changes
2. Update docs if API changes are made
3. Ensure tests pass
4. Make sure code follows project style
5. Create a pull request with:
   - Clear description of changes
   - Link to related issues (if any)
   - Screenshots for UI changes
   - List of breaking changes (if any)

### Good Pull Request Practices

✅ DO:
- Keep PRs focused on a single feature/fix
- Write clear, descriptive PR titles
- Reference issues in PR description
- Provide context and rationale
- Update tests and documentation
- Be open to feedback and discussion

❌ DON'T:
- Include multiple unrelated changes
- Make large PRs without discussion
- Commit directly to main branch
- Ignore failing tests
- Break backward compatibility without discussion

## Reporting Bugs

Before creating a bug report, check the issue list – someone might already be working on it:

### Bug Report Template
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**Expected behavior**
What should have happened.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g. Windows 10, macOS 12]
- Node version: [e.g. 16.13.0]
- Python version: [e.g. 3.10.1]

**Additional context**
Any other context about the problem.
```

## Feature Requests

We love feature ideas! Please provide:

1. **Use Case**: Why would this feature be useful?
2. **Expected Behavior**: How should it work?
3. **Current Behavior**: What's the workaround?
4. **Examples**: Any similar features in other tools?

## Code Review

All submissions require review. We use GitHub pull request reviews.

### What Reviewers Look For

- ✅ Code quality and style
- ✅ Tests and documentation
- ✅ No breaking changes
- ✅ Security considerations
- ✅ Performance impact
- ✅ Backward compatibility

## Community

- **Discussions**: GitHub Discussions
- **Discord**: Join our community server
- **Email**: support@deepguard.ai

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Don't hesitate to reach out:
- Open a GitHub Discussion
- Check existing documentation
- Look at closed issues with similar topics

---

Thank you for considering contributing to DeepGuard! 🎉
