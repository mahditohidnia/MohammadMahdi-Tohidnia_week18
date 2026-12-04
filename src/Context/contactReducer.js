const contactReducer = (state, action) => {
  switch (action.type) {
    case "SET_CONTACTS":
      return {
        ...state,
        contacts: action.payload,
        error: null,
      };

    case "ADD_CONTACT":
      return {
        ...state,
        contacts: [action.payload, ...state.contacts],
        error: null,
      };

    case "DELETE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => String(contact.id) !== String(action.payload),
        ),
        error: null,
      };

    case "DELETE_CONTACTS": {
      const deletedIds = new Set(action.payload.map(String));

      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => !deletedIds.has(String(contact.id)),
        ),
        error: null,
      };
    }

    case "UPDATE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          String(contact.id) === String(action.payload.id)
            ? action.payload
            : contact,
        ),
        error: null,
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
      };

    case "CLEAR_ERROR":
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};

export default contactReducer;
