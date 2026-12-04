import { useContext, useMemo, useState } from "react";

import "./App.css";

import Header from "./Components/Header";
import Stats from "./Components/Stats";
import ContactList from "./Components/ContactList";
import ContactForm from "./Components/ContactForm";
import ConfirmModal from "./Components/ConfirmModal";

import { ContactContext } from "./Context/ContactContext.jsx";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

function App() {
  const {
    contacts,
    loading,
    error,
    addContact,
    deleteContact,
    updateContact,
    deleteContacts,
  } = useContext(ContactContext);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [modal, setModal] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredContacts = useMemo(() => {
    const value = search.trim().toLowerCase();

    return contacts.filter((contact) =>
      [contact.firstName, contact.lastName, contact.email, contact.phone].some(
        (field) =>
          String(field ?? "")
            .toLowerCase()
            .includes(value),
      ),
    );
  }, [contacts, search]);

  const openAddForm = () => {
    setForm({ ...emptyForm });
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
      type: editingId !== null ? "edit" : "add",
      data: contactData,
      id: editingId,
    });
  };

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.some((item) => String(item) === String(id))
        ? prev.filter((item) => String(item) !== String(id))
        : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    const visibleIds = filteredContacts.map((contact) => contact.id);

    const allSelected =
      visibleIds.length > 0 &&
      visibleIds.every((id) =>
        selected.some((item) => String(item) === String(id)),
      );

    setSelected((prev) =>
      allSelected
        ? prev.filter(
            (id) =>
              !visibleIds.some((visibleId) => String(visibleId) === String(id)),
          )
        : [
            ...prev,
            ...visibleIds.filter(
              (id) => !prev.some((item) => String(item) === String(id)),
            ),
          ],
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

  // Confirm Actions
  const confirmAction = async () => {
    if (!modal || isSubmitting) return;

    setIsSubmitting(true);

    try {
      switch (modal.type) {
        case "add":
          await addContact(modal.data);
          break;

        case "edit":
          await updateContact(modal.id, modal.data);
          break;

        case "delete":
          await deleteContact(modal.id);

          setSelected((prev) =>
            prev.filter((id) => String(id) !== String(modal.id)),
          );
          break;

        case "bulk":
          await deleteContacts(modal.ids);

          setSelected((prev) =>
            prev.filter(
              (id) =>
                !modal.ids.some(
                  (deletedId) => String(deletedId) === String(id),
                ),
            ),
          );
          break;

        default:
          return;
      }

      setModal(null);
    } catch (error) {
      console.error("Operation failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    if (isSubmitting) return;

    setModal(null);
  };

  if (loading) {
    return (
      <div className="app" dir="rtl">
        در حال دریافت اطلاعات...
      </div>
    );
  }

  return (
    <div className="app" dir="rtl">
      <Header onAdd={openAddForm} />

      <main className="container">
        {error && (
          <div className="error-message" role="alert">
            خطا: {error}
          </div>
        )}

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
          isLoading={isSubmitting}
          onConfirm={confirmAction}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;
