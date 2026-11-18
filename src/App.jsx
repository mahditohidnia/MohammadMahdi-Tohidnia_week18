import { useEffect, useMemo, useState } from "react";

import "./App.css";
import Header from "./Components/Header";
import Stats from "./Components/Stats";
import ContactList from "./Components/ContactList";
import ContactForm from "./Components/ContactForm";
import ConfirmModal from "./Components/ConfirmModal";

const initialContacts = [
  {
    id: 1,
    firstName: "محمد",
    lastName: "احمدی",
    email: "mohammad@gmail.com",
    phone: "09123456789",
  },
  {
    id: 2,
    firstName: "سارا",
    lastName: "محمدی",
    email: "sara@gmail.com",
    phone: "09123456788",
  },
  {
    id: 3,
    firstName: "علی",
    lastName: "رضایی",
    email: "ali@gmail.com",
    phone: "09123456787",
  },
  {
    id: 4,
    firstName: "نگار",
    lastName: "کریمی",
    email: "negar@gmail.com",
    phone: "09123456786",
  },
];

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

function getInitialContacts() {
  try {
    const savedContacts = localStorage.getItem("contacts");

    return savedContacts ? JSON.parse(savedContacts) : initialContacts;
  } catch {
    return initialContacts;
  }
}

function App() {
  const [contacts, setContacts] = useState(getInitialContacts);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [modal, setModal] = useState(null);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const filteredContacts = useMemo(() => {
    const value = search.trim().toLowerCase();

    return contacts.filter((contact) =>
      [contact.firstName, contact.lastName, contact.email].some((field) =>
        field.toLowerCase().includes(value),
      ),
    );
  }, [contacts, search]);

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setModal({ type: "form" });
  };

  const openEditForm = (contact) => {
    setForm({
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: contact.email,
      phone: contact.phone,
    });

    setEditingId(contact.id);
    setModal({ type: "form" });
  };

  const handleFormSubmit = (contactData) => {
    setModal({
      type: editingId ? "edit" : "add",
      data: contactData,
      id: editingId,
    });
  };

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    const visibleIds = filteredContacts.map((contact) => contact.id);

    const allSelected =
      visibleIds.length > 0 && visibleIds.every((id) => selected.includes(id));

    setSelected((prev) =>
      allSelected
        ? prev.filter((id) => !visibleIds.includes(id))
        : [...new Set([...prev, ...visibleIds])],
    );
  };

  const requestDelete = (id) => {
    setModal({ type: "delete", id });
  };

  const requestBulkDelete = () => {
    if (!selected.length) return;

    setModal({
      type: "bulk",
      ids: [...selected],
    });
  };

  const confirmAction = () => {
    if (!modal) return;

    switch (modal.type) {
      case "add":
        setContacts((prev) => [{ ...modal.data, id: Date.now() }, ...prev]);
        break;

      case "edit":
        setContacts((prev) =>
          prev.map((contact) =>
            contact.id === modal.id ? { ...contact, ...modal.data } : contact,
          ),
        );
        break;

      case "delete":
        setContacts((prev) =>
          prev.filter((contact) => contact.id !== modal.id),
        );

        setSelected((prev) => prev.filter((id) => id !== modal.id));
        break;

      case "bulk":
        setContacts((prev) =>
          prev.filter((contact) => !modal.ids.includes(contact.id)),
        );

        setSelected((prev) => prev.filter((id) => !modal.ids.includes(id)));
        break;

      default:
        break;
    }

    setModal(null);
  };

  const closeModal = () => {
    setModal(null);
  };

  return (
    <div className="app" dir="rtl">
      <Header onAdd={openAddForm} />

      <main className="container">
        <Stats
          total={contacts.length}
          selected={selected.length}
          results={filteredContacts.length}
        />

        <ContactList
          contacts={filteredContacts}
          total={contacts.length}
          selected={selected}
          search={search}
          onSearch={setSearch}
          onSelect={toggleSelect}
          onSelectAll={toggleSelectAll}
          onEdit={openEditForm}
          onDelete={requestDelete}
          onBulkDelete={requestBulkDelete}
        />
      </main>

      {modal?.type === "form" && (
        <ContactForm
          key={editingId ?? "new-contact"}
          initialData={form}
          contacts={contacts}
          editingId={editingId}
          onSubmit={handleFormSubmit}
          onClose={closeModal}
        />
      )}

      {modal && modal.type !== "form" && (
        <ConfirmModal
          type={modal.type}
          count={modal.ids?.length}
          onConfirm={confirmAction}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;
