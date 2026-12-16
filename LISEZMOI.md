# RocketPrint – comment ouvrir le projet

1. Installe Node.js (version LTS) : https://nodejs.org
2. Dézippe ce dossier, puis ouvre un terminal DANS le dossier qui contient `package.json`
   (attention : le zip d'origine contenait un dossier en double).
3. Tape :
   npm install
   npm run dev
4. Ouvre http://localhost:3000 dans ton navigateur.

Éditeur conseillé : VS Code (File > Open Folder, puis choisir le dossier qui contient package.json).
Le site est statique (pas besoin de base de données). `npm run build` crée le dossier `out/`.
