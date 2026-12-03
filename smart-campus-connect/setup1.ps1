# Setup script - Part 1: Directory structure and basic files
$base = "C:\Users\ABDUL KALAM\OneDrive\Desktop\Smart Campus Connect\smart-campus-connect"

mkdir $base\frontend
mkdir $base\frontend\src
mkdir $base\frontend\src\components
mkdir $base\frontend\src\pages
mkdir $base\frontend\src\layouts
mkdir $base\frontend\src\context
mkdir $base\frontend\src\utils
mkdir $base\backend
mkdir $base\backend\routes

# Create package.json
$pkg = @{
    name = "smart-campus-connect"
    version = "1.0.0"
    type = "module"
    private = $true
    scripts = @{
        dev = "vite"
        build = "vite build"
        preview = "vite preview"
    }
    dependencies = @{
        react = "^18.2.0"
        "react-dom" = "^18.2.0"
        "react-router-dom" = "^6.22.1"
    }
    devDependencies = @{
        "@types/react" = "^18.2.55"
        "@types/react-dom" = "^18.2.19"
        "@vitejs/plugin-react" = "^4.2.1"
        autoprefixer = "^10.4.16"
        postcss = "^8.4.33"
        tailwindcss = "^3.4.1"
        vite = "^5.1.4"
    }
}
$pkg | ConvertTo-Json -Depth 3 | Out-File "$base\frontend\package.json" -Encoding UTF8

# Create vite.config.ts
$vite = "import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})"
$vite | Out-File "$base\frontend\vite.config.ts" -Encoding UTF8

# Create index.css
"@tailwind base;
@tailwind components;
@tailwind utilities;" | Out-File "$base\frontend\src\index.css" -Encoding UTF8

echo Part 1 complete