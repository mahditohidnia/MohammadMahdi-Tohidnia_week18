# Contact Manager

A modern and responsive Contact Management Application built with React. This project allows users to manage their contacts through a clean interface with CRUD operations, search, bulk selection, and form validation.

## Features

- **Add Contacts:** Create new contacts with personal information.
- **Edit Contacts:** Update existing contact information.
- **Delete Contacts:** Remove individual contacts.
- **Bulk Delete:** Select and delete multiple contacts at once.
- **Search:** Find contacts by name, email, or phone number.
- **Contact Statistics:** View total contacts, selected contacts, and search results.
- **Form Validation:** Validate user inputs using Yup.
- **Reusable Components:** Maintain a modular and reusable component structure.
- **Confirmation Modals:** Confirm important actions before executing them.
- **API Integration:** Store and manage contact data using JSON Server.

## Tech Stack

- React
- JavaScript
- Vite
- Context API
- useReducer
- React Hook Form
- Yup
- JSON Server
- CSS

## Project Structure

```text
src/
├── Components/
├── Context/
├── Services/
├── Validation/
├── App.jsx
├── App.css
└── main.jsx

db.json
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/mahditohidnia/MohammadMahdi-Tohidnia_week18
```

2. Navigate to the project directory:

```bash
cd MohammadMahdi-Tohidnia_week18
```

3. Install dependencies:

```bash
npm install
```

## Running the Application

The project uses JSON Server as its local API.

**Terminal 1 - Start the API server:**

```bash
npm run server
```

**Terminal 2 - Start the React application:**

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## API

The application uses JSON Server to manage contact data.

Default API endpoint:

```text
http://localhost:3001/contacts
```

## Future Improvements

- Add pagination.
- Add contact categories.
- Improve accessibility.
- Add automated tests.
- Deploy the application.

## Author

**mahditohidnia**

GitHub: [Your GitHub Profile](https://github.com/mahditohidnia/MohammadMahdi-Tohidnia_week18.git)