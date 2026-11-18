function Header({ onAdd }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-icon">✦</div>

        <div>
          <h2>مخاطبین من</h2>
          <span>مدیریت هوشمند ارتباطات</span>
        </div>
      </div>

      <div className="topbar-info">
        <span className="online-dot"></span>
        فضای مدیریت شخصی
      </div>

      <button className="add-button" onClick={onAdd}>
        <span>＋</span>
        افزودن مخاطب
      </button>
    </header>
  );
}

export default Header;
