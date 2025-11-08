Address Book Application

A simple address book app developed with Vue 3, supporting core functionalities for managing contacts including adding, editing, deleting, and viewing.

 Features

- View the complete list of contacts
- Add new contacts (with name and phone number)
- Edit existing contact information
- Delete contacts
- Loading status and error notifications
- Form validation (ensures name and phone number are not empty)

 Tech Stack

- Vue 3 (using `<script setup>` syntax)
- JavaScript
- CSS (native styling)

Project Structure

```
.
├── App.vue           # Main application component
└── services/
    └── api.js        # API service (contains data interaction methods)
```

Core Components & Functionalities
Main Component (App.vue)

Implements the core functionalities of the entire application:

1. State Management:
   - Contact list data (`entries`)
   - Loading state (`loading`)
   - Error message (`error`)
   - New contact form data (`addForm`)
   - Edit form data and state (`editForm`, `isEditOpen`)

2. Core Methods:
   - `loadList()`: Fetches the contact list
   - `submitAdd()`: Submits the new contact form
   - `startEdit()` / `closeEdit()`: Opens/closes the edit modal
   - `submitEdit()`: Submits the edited contact information
   - `removeItem()`: Deletes a contact
   - Form reset methods

3. UI Structure:
   - New contact form section
   - Contact list display section
   - Edit contact modal

 Usage Instructions

1. Add a Contact:
   - Enter the contact's name and phone number in the "Add New Contact" section
   - Click the "Add" button to submit
   - Click the "Reset" button to clear the form

2. Edit a Contact:
   - Click the "Edit" button next to the target contact in the list
   - Modify the information in the pop-up edit window
   - Click "Save Changes" to submit or "Cancel" to close the window

3. Delete a Contact:
   - Click the "Delete" button next to the target contact in the list
   - Confirm deletion in the prompt box

 Styling Notes

The app uses clean, custom styles including:
- Responsive layout
- Card-based design
- Clear form styling
- Modal pop-up effects
- Distinct button styles for different actions (primary, secondary, dangerous)

 API Dependencies

The app relies on the following API methods (defined in `./services/api`):

- `fetchAddressBook()`: Retrieves the contact list
- `addEntry(data)`: Adds a new contact
- `updateEntry(data)`: Updates existing contact information
- `deleteEntry(id)`: Deletes a contact

