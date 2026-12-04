function ConfirmModal({ type, count, isLoading = false, onConfirm, onClose }) {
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

  const dangerTypes = ["delete", "bulk"];
  const isDanger = dangerTypes.includes(type);

  return (
    <div
      className="modal-overlay"
      onMouseDown={() => {
        if (!isLoading) onClose();
      }}
    >
      <div
        className="modal confirm-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-description"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="confirm-icon" aria-hidden="true">
          {isDanger ? "!" : "✓"}
        </div>

        <h2 id="confirm-title">{currentMessage.title}</h2>

        <p id="confirm-description">{currentMessage.message}</p>

        <div className="form-buttons">
          <button
            type="button"
            className="cancel-button"
            onClick={onClose}
            disabled={isLoading}
          >
            انصراف
          </button>

          <button
            type="button"
            className={isDanger ? "danger-button" : "submit-button"}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? "در حال انجام..." : currentMessage.button}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
