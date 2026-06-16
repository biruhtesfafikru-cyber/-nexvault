@echo off
echo ========================================
echo    NexVault Deployment Script
echo ========================================

set "PATH=C:\Program Files\Git\cmd;C:\Program Files\nodejs;%PATH%"

echo.
echo [1/5] Moving to project folder...
cd /d "D:\New folder\New folder"

echo.
echo [2/5] Pushing to GitHub...
git init 2>nul
git branch -M main 2>nul
git add -A
git commit -m "feat: NexVault v1.0 production ready" --no-verify 2>nul
git remote remove origin 2>nul
git remote add origin https://github.com/biruhtesfafikru-cyber/nexvault.git
git push -u origin main --force

echo.
echo [3/5] Setting environment variables...
echo NEXT_PUBLIC_API_URL=https://api.nexvaultex.com/api > apps\user-web\.env.local
echo NEXT_PUBLIC_WS_URL=https://api.nexvaultex.com >> apps\user-web\.env.local
echo NEXT_PUBLIC_API_URL=https://api.nexvaultex.com/api > apps\admin-web\.env.local
echo NEXT_PUBLIC_WS_URL=https://api.nexvaultex.com >> apps\admin-web\.env.local

echo.
echo [4/5] Deploying User Site to Vercel...
cd /d "D:\New folder\New folder\apps\user-web"
call npx vercel --prod --yes

echo.
echo [5/5] Deploying Admin Site to Vercel...
cd /d "D:\New folder\New folder\apps\admin-web"
call npx vercel --prod --yes

echo.
echo ========================================
echo    DONE! 
echo ========================================
echo.
echo Next steps:
echo 1. Vercel dashboard - add domains:
echo    nexvaultex.com (user site)
echo    admin.nexvaultex.com (admin site)
echo.
echo 2. Namecheap DNS - add A records:
echo    @ -> 76.76.21.21
echo    admin -> 76.76.21.21
echo.
pause