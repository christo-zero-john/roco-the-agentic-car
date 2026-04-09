# Antigravity Commit Script for NodeMCU-32S Project
# Run this script to group and commit all recent changes logically.

Write-Host "--- Starting Logical Grouped Commits ---" -ForegroundColor Cyan

# Group 1: Hardware Documentation
Write-Host "Grouping Group 1: Hardware Docs..." -ForegroundColor Yellow
git add docs/pin-configuration.md
git commit -m "docs: refine hardware pinout reference table structure" -m "Upgraded table to HTML to support sub-divided rows and pipe separators. Fixed link rendering."

# Group 2: Instructions & Skills
Write-Host "Grouping Group 2: Agent Config & Skills..." -ForegroundColor Yellow
git add CLAUDE.md skills-lock.json .agents/skills/find-skills/
git commit -m "chore: update agent instructions and install find-skills" -m "Added ESP32 hardware engineering context to CLAUDE.md. Initialized find-skills automation facility."

Write-Host "--- Finished! Repository is now clean and organized. ---" -ForegroundColor Green
