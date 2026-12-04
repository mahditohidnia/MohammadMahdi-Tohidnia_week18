
import ContactItem from "./ContactItem";

function ContactList({
  contacts,
  total,
  selected,
  search,
  onSearch,
  onSelect,
  onSelectAll,
  onEdit,
  onDelete,
  onBulkDelete,
}) {
  const isSelected = (id) =>
    selected.some((item) => String(item) === String(id));

  const allSelected =
    contacts.length > 0 &&
    contacts.every((contact) => isSelected(contact.id));

  return (
    <section className="contacts-section">
      <div className="section-heading">
        <div>
          <h2>لیست مخاطبین</h2>
          <p>اطلاعات مخاطبین خود را مدیریت کنید.</p>
        </div>

        <span className="contact-count">
          {total} مخاطب
        </span>
      </div>

      <div className="toolbar">
        <div className="search-box">
          <span aria-hidden="true">⌕</span>

          <input
            type="search"
            placeholder="جستجو بر اساس نام، نام خانوادگی، ایمیل یا شماره تماس..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            aria-label="جستجوی مخاطبین"
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => onSearch("")}
              type="button"
              aria-label="پاک کردن جستجو"
            >
              ×
            </button>
          )}
        </div>

        <button
          className="delete-selected"
          disabled={selected.length === 0}
          onClick={onBulkDelete}
          type="button"
        >
          حذف انتخاب‌شده‌ها ({selected.length})
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onSelectAll}
                  aria-label="انتخاب همه مخاطبین نمایش داده‌شده"
                />
              </th>

              <th>مخاطب</th>
              <th>ایمیل</th>
              <th>شماره تماس</th>
              <th>عملیات</th>
            </tr>
          </thead>

          <tbody>
            {contacts.map((contact) => (
              <ContactItem
                key={contact.id}
                contact={contact}
                isSelected={isSelected(contact.id)}
                onSelect={onSelect}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>

        {contacts.length === 0 && (
          <div className="empty-state">
            <span aria-hidden="true">⌕</span>

            <h3>مخاطبی پیدا نشد!</h3>

            <p>
              عبارت دیگری را برای جستجو امتحان کنید.
            </p>
          </div>
        )}
      </div>

      <div className="table-footer">
        <span>
          نمایش {contacts.length} مخاطب از {total} مخاطب
        </span>

        <span>مدیریت مخاطبین شما ✦</span>
      </div>
    </section>
  );
}

export default ContactList;
