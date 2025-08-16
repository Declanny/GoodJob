# Git and GitHub Guide

A comprehensive guide to using Git for version control and GitHub for collaboration.

## Table of Contents
- [What is Git?](#what-is-git)
- [What is GitHub?](#what-is-github)
- [Installation](#installation)
- [Basic Git Configuration](#basic-git-configuration)
- [Essential Git Commands](#essential-git-commands)
- [Working with Branches](#working-with-branches)
- [GitHub Workflow](#github-workflow)
- [Common Git Operations](#common-git-operations)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## What is Git?

Git is a distributed version control system that tracks changes in files and coordinates work among multiple people. It allows you to:
- Keep track of file changes over time
- Revert to previous versions
- Work collaboratively with others
- Create branches for different features
- Merge changes from different contributors

## What is GitHub?

GitHub is a web-based hosting service for Git repositories. It provides:
- Cloud storage for your Git repositories
- Collaboration tools (issues, pull requests, project boards)
- Social coding features
- Continuous integration/deployment tools
- Documentation hosting (GitHub Pages)

## Installation

### Install Git

**macOS:**
```bash
# Using Homebrew
brew install git

# Or download from https://git-scm.com/download/mac
```

**Windows:**
```bash
# Download from https://git-scm.com/download/win
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install git

# CentOS/RHEL
sudo yum install git
```

### Verify Installation
```bash
git --version
```

## Basic Git Configuration

Set up your identity (required for commits):

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email
git config --global user.email "your.email@example.com"

# Set default branch name
git config --global init.defaultBranch main

# Set default editor (optional)
git config --global core.editor "code --wait"  # For VS Code
```

View your configuration:
```bash
git config --list
```

## Essential Git Commands

### Repository Initialization

```bash
# Initialize a new Git repository
git init

# Clone an existing repository
git clone https://github.com/username/repository.git
```

### Basic Workflow

```bash
# Check repository status
git status

# Add files to staging area
git add filename.txt           # Add specific file
git add .                      # Add all files
git add *.js                   # Add all JavaScript files

# Commit changes
git commit -m "Descriptive commit message"

# Add and commit in one step
git commit -am "Message"       # Only for tracked files

# View commit history
git log
git log --oneline              # Compact view
git log --graph --oneline      # Visual branch history
```

### Remote Repository Operations

```bash
# Add remote repository
git remote add origin https://github.com/username/repository.git

# View remote repositories
git remote -v

# Push changes to remote
git push origin main           # Push to main branch
git push -u origin main        # Set upstream and push

# Pull changes from remote
git pull origin main           # Fetch and merge
git fetch origin              # Only fetch, don't merge
```

## Working with Branches

Branches allow you to work on different features simultaneously.

```bash
# Create a new branch
git branch feature-name
git checkout -b feature-name   # Create and switch

# Switch between branches
git checkout main
git switch feature-name        # New command (Git 2.23+)

# List branches
git branch                     # Local branches
git branch -r                  # Remote branches
git branch -a                  # All branches

# Merge branches
git checkout main
git merge feature-name

# Delete branch
git branch -d feature-name     # Safe delete
git branch -D feature-name     # Force delete

# Push branch to remote
git push origin feature-name
```

## GitHub Workflow

### Basic GitHub Flow

1. **Create a branch** for your feature
2. **Make changes** and commit them
3. **Push branch** to GitHub
4. **Create a Pull Request**
5. **Review and merge** the Pull Request
6. **Delete the branch** after merging

### Working with Pull Requests

```bash
# Create feature branch
git checkout -b new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push to GitHub
git push origin new-feature

# Go to GitHub web interface to create Pull Request
```

### Forking Workflow

When contributing to someone else's project:

```bash
# Fork the repository on GitHub first

# Clone your fork
git clone https://github.com/yourusername/original-repo.git

# Add upstream remote
git remote add upstream https://github.com/originalowner/original-repo.git

# Create feature branch
git checkout -b new-feature

# Make changes and commit
git add .
git commit -m "Add feature"

# Push to your fork
git push origin new-feature

# Create Pull Request from GitHub web interface
```

## Common Git Operations

### Undoing Changes

```bash
# Undo unstaged changes
git checkout -- filename.txt
git restore filename.txt       # New command

# Unstage files
git reset HEAD filename.txt
git restore --staged filename.txt  # New command

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Revert a commit (create new commit that undoes changes)
git revert commit-hash
```

### Viewing Differences

```bash
# See unstaged changes
git diff

# See staged changes
git diff --staged

# Compare branches
git diff main..feature-branch

# See changes in specific commit
git show commit-hash
```

### Stashing Changes

```bash
# Save current changes temporarily
git stash

# Save with message
git stash save "Work in progress"

# List stashes
git stash list

# Apply most recent stash
git stash apply

# Apply and remove stash
git stash pop

# Drop stash
git stash drop stash@{0}
```

## Best Practices

### Commit Messages
- Use imperative mood: "Add feature" not "Added feature"
- Keep first line under 50 characters
- Add blank line, then detailed description if needed
- Reference issues: "Fix #123: Resolve login bug"

### Branching Strategy
- Use descriptive branch names: `feature/user-login`, `bugfix/navbar-styling`
- Keep branches focused on single features
- Regularly merge main into feature branches
- Delete merged branches

### Repository Organization
- Use `.gitignore` to exclude unnecessary files
- Include a comprehensive README.md
- Add LICENSE file for open source projects
- Use meaningful directory structure

### Example `.gitignore`:
```gitignore
# Dependencies
node_modules/
*.log

# Build outputs
dist/
build/

# Environment files
.env
.env.local

# OS generated files
.DS_Store
Thumbs.db

# IDE files
.vscode/
.idea/
```

## Troubleshooting

### Common Issues

**Merge Conflicts:**
```bash
# When merge conflicts occur
git status                    # See conflicted files
# Edit files to resolve conflicts
git add resolved-file.txt
git commit                   # Complete the merge
```

**Forgot to pull before pushing:**
```bash
git pull origin main         # Pull latest changes
# Resolve any conflicts
git push origin main
```

**Accidentally committed to wrong branch:**
```bash
git log --oneline           # Find commit hash
git checkout correct-branch
git cherry-pick commit-hash # Apply commit to correct branch
git checkout wrong-branch
git reset --hard HEAD~1     # Remove from wrong branch
```

**Reset to remote state:**
```bash
git fetch origin
git reset --hard origin/main
```

**Wrong remote repository (Permission denied):**
```bash
# Check current remote
git remote -v

# Remove existing remote
git remote remove origin

# Add correct remote
git remote add origin https://github.com/yourusername/your-repo.git

# Or change existing remote URL
git remote set-url origin https://github.com/yourusername/your-repo.git

# Verify the change
git remote -v

# Push with upstream
git push -u origin main
```

### Useful Aliases

Add these to your Git configuration for shortcuts:

```bash
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual '!gitk'
```

## Additional Resources

- [Official Git Documentation](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com/)
- [Interactive Git Tutorial](https://learngitbranching.js.org/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Atlassian Git Tutorials](https://www.atlassian.com/git/tutorials)

## Quick Reference

### Essential Commands Cheat Sheet
```bash
git init                     # Initialize repository
git clone <url>             # Clone repository
git status                  # Check status
git add <file>              # Stage changes
git commit -m "message"     # Commit changes
git push origin <branch>    # Push to remote
git pull origin <branch>    # Pull from remote
git branch <name>           # Create branch
git checkout <branch>       # Switch branch
git merge <branch>          # Merge branch
git log                     # View history
```

### Essential Terminal Commands for Git Workflow
```bash
# Navigation
cd /path/to/directory       # Change directory
cd ..                       # Go up one directory  
cd ~                        # Go to home directory
cd -                        # Go to previous directory
pwd                         # Print current directory

# File and Directory Operations
ls                          # List files and directories
ls -la                      # List with details and hidden files
mkdir project-name          # Create directory
rmdir empty-directory       # Remove empty directory
rm filename.txt             # Remove file
rm -rf directory/           # Remove directory and contents
cp file.txt copy.txt        # Copy file
mv old.txt new.txt          # Move/rename file
touch newfile.txt           # Create empty file

# File Viewing and Editing
cat filename.txt            # Display file content
less filename.txt           # View file page by page
head filename.txt           # Show first 10 lines
tail filename.txt           # Show last 10 lines
nano filename.txt           # Edit with nano
vim filename.txt            # Edit with vim
code filename.txt           # Open with VS Code

# File Permissions (macOS/Linux)
chmod +x script.sh          # Make file executable
chmod 755 file.txt          # Set specific permissions
chown user:group file.txt   # Change ownership

# Process Management
ps aux                      # List running processes
kill PID                    # Kill process by ID
killall process-name        # Kill all processes by name
jobs                        # List background jobs
fg                          # Bring job to foreground
bg                          # Send job to background

# Network and System
curl -O http://url/file     # Download file
wget http://url/file        # Download file (if installed)
ping google.com             # Test network connectivity
ssh user@hostname           # Connect via SSH
df -h                       # Show disk usage
du -h                       # Show directory sizes
top                         # Show system processes
htop                        # Enhanced process viewer (if installed)

# Text Search and Manipulation
grep "pattern" file.txt     # Search for pattern in file
grep -r "pattern" .         # Recursive search in directory
find . -name "*.txt"        # Find files by name
find . -type f -size +1M    # Find files larger than 1MB
sort file.txt               # Sort file contents
uniq file.txt               # Remove duplicate lines
wc -l file.txt              # Count lines in file

# Archives and Compression
tar -czf archive.tar.gz dir/    # Create compressed archive
tar -xzf archive.tar.gz         # Extract compressed archive
zip -r archive.zip directory/   # Create zip archive
unzip archive.zip               # Extract zip archive

# Environment Variables
echo $HOME                  # Display home directory
export VAR=value            # Set environment variable
env                         # Show all environment variables
which command               # Show command location
type command                # Show command type

# History and Shortcuts
history                     # Show command history
!!                          # Repeat last command
!n                          # Repeat command number n
Ctrl+R                      # Search command history
Ctrl+C                      # Cancel current command
Ctrl+Z                      # Suspend current process
Ctrl+L                      # Clear screen (same as 'clear')
```

---

*Happy coding with Git and GitHub! 🚀*


git config --global user.name "Declan"
git config --global user.email "Declan89gi@email.com"

