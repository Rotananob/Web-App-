@echo off
chcp 65001 >nul
echo Adding files to git...
git add .gitignore
git add README.md
git add package.json
git add package-lock.json
git add index.html
git add server/
git add client/ --force
echo.
echo Committing changes...
git commit -m "Initial commit: Location search app for Cambodia with React, Node.js, Firebase, and OpenStreetMap"
echo.
echo Pushing to GitHub...
git push -u origin main
echo.
echo Done!
pause

