# Pet Adoption - Frontend (React + Vite)

This folder contains the frontend of the Pet Adoption app. The Spring Boot backend now lives as a sibling directory at `../backend`.

## Prerequisites
- Node.js 18+
- Backend running at `http://localhost:8080` (see backend README)

## Run locally

```bash
# from this folder
npm install
npm run dev
```
The app will be available at `http://localhost:5173`.

## Environment
All API calls currently target `http://localhost:8080/api`. If you need to change this for deployment, update the URLs in:
- `src/context/AuthContext.jsx`
- `src/pages/*` that reference `http://localhost:8080`
- `src/components/PetUploadForm.jsx`

Alternatively, centralize the API base in a config and import it where needed.

## Project structure (frontend)
- `src/` React app source
- `public/` static assets

---

# Backend
The backend has been moved to a sibling directory:
```
../backend
```
Run it with Maven:
```bash
cd ../backend
mvn spring-boot:run
```

Make sure MySQL is running and credentials are set in `../backend/src/main/resources/application.properties`. 
"# pet_adoption_frontend" 
