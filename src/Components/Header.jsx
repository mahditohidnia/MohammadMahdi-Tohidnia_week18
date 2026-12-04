
function Header({ onAdd }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-icon" aria-hidden="true">
          ✦
        </div>

        <div>
          <h2>مخاطبین من</h2>
          <span>مدیریت هوشمند ارتباطات</span>
        </div>
      </div>

      <div className="topbar-info">
        <span className="online-dot" aria-hidden="true"></span>
        فضای مدیریت شخصی
      </div>

      <button
        type="button"
        className="add-button"
        onClick={onAdd}
        aria-label="افزودن مخاطب جدید"
      >
        <span aria-hidden="true">＋</span>
        افزودن مخاطب
      </button>
    </header>
  );
}

export default Header;
