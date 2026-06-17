const fs = require('fs');
const path = require('path');

// Automatically copy assets from the cache directory on server startup/reload
try {
  const profileSrc = 'C:/Users/jensi golakiya/.gemini/antigravity-ide/brain/7a1f889b-f6bb-4a03-ae22-e6ceda8cbb75/media__1781620253091.jpg';
  const resumeSrc = 'C:/Users/jensi golakiya/.gemini/antigravity-ide/brain/7a1f889b-f6bb-4a03-ae22-e6ceda8cbb75/media__1781618644040.png';
  
  const assetsDir = path.join(__dirname, 'public', 'assets');
  
  if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
  }

  if (fs.existsSync(profileSrc)) {
    // Copy as both profile.jpg and my.jpeg to guarantee links resolve properly
    fs.copyFileSync(profileSrc, path.join(assetsDir, 'profile.jpg'));
    fs.copyFileSync(profileSrc, path.join(assetsDir, 'my.jpeg'));
  }
  
  if (fs.existsSync(resumeSrc)) {
    fs.copyFileSync(resumeSrc, path.join(assetsDir, 'resume.png'));
  }
} catch (err) {
  console.error('Auto-copy assets failed:', err);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
}

module.exports = nextConfig
