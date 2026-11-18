
function ConfirmModal({ type, count, onConfirm, onClose }) {
  const messages = {
    add: {
      title: "افزودن مخاطب",
      message: "آیا از ثبت مخاطب جدید اطمینان دارید؟",
      button: "بله، ثبت کن",
    },

    edit: {
      title: "ویرایش مخاطب",
      message: "آیا از ذخیره تغییرات اطمینان دارید؟",
      button: "بله، ذخیره کن",
    },

    delete: {
      title: "حذف مخاطب",
      message: "آیا از حذف این مخاطب اطمینان دارید؟",
      button: "بله، حذف کن",
    },

    bulk: {
      title: "حذف گروهی",
      message: `آیا از حذف ${count} مخاطب انتخاب‌شده اطمینان دارید؟`,
      button: "بله، حذف همه",
    },
  };

  const currentMessage = messages[type];

  if (!currentMessage) return null;

  const isDanger = type === "delete" || type === "bulk";

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className="modal confirm-modal"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="confirm-icon">
          {isDanger ? "!" : "✓"}
        </div>

        <h2>{currentMessage.title}</h2>

        <p>{currentMessage.message}</p>

        <div className="form-buttons">
          <button
            type="button"
            className="cancel-button"
            onClick={onClose}
          >
            انصراف
          </button>

          <button
            type="button"
            className={isDanger ? "danger-button" : "submit-button"}
            onClick={onConfirm}
          >
            {currentMessage.button}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
