
function ContactItem({ contact, isSelected, onSelect, onEdit, onDelete }) {
  const fullName = `${contact.firstName} ${contact.lastName}`;

  return (
    <tr>
      <td>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(contact.id)}
          aria-label={`انتخاب ${fullName}`}
        />
      </td>

      <td>
        <div className="person">
          <div className="avatar">
            {contact.firstName?.charAt(0) || "؟"}
          </div>

          <div>
            <strong>{fullName}</strong>
            <small>مخاطب شخصی</small>
          </div>
        </div>
      </td>

      <td className="email">{contact.email}</td>
      <td className="phone">{contact.phone}</td>

      <td>
        <div className="actions">
          <button
            type="button"
            className="edit-action"
            title="ویرایش مخاطب"
            aria-label={`ویرایش ${fullName}`}
            onClick={() => onEdit(contact)}
          >
            ✎
          </button>

          <button
            type="button"
            className="delete-action"
            title="حذف مخاطب"
            aria-label={`حذف ${fullName}`}
            onClick={() => onDelete(contact.id)}
          >
            ♲
          </button>
        </div>
      </td>
    </tr>
  );
}

export default ContactItem;
