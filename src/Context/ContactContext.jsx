import {
  createContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from "react";

import contactReducer from "./contactReducer.js";

import {
  getContacts,
  addContact as addContactAPI,
  deleteContact as deleteContactAPI,
  updateContact as updateContactAPI,
} from "../Services/contactService.js";

export const ContactContext = createContext(null);

const initialState = {
  contacts: [],
  loading: false,
  error: null,
};

const ContactContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(contactReducer, initialState);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        dispatch({ type: "SET_LOADING", payload: true });

        const data = await getContacts();

        dispatch({ type: "SET_CONTACTS", payload: data });
      } catch (error) {
        dispatch({ type: "SET_ERROR", payload: error.message });
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    fetchContacts();
  }, []);

  const addContact = useCallback(async (contact) => {
    try {
      const newContact = await addContactAPI(contact);

      dispatch({
        type: "ADD_CONTACT",
        payload: newContact,
      });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message });
      throw error;
    }
  }, []);

  const deleteContact = useCallback(async (id) => {
    try {
      await deleteContactAPI(id);

      dispatch({
        type: "DELETE_CONTACT",
        payload: id,
      });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message });
      throw error;
    }
  }, []);

  const updateContact = useCallback(async (id, contact) => {
    try {
      const updatedContact = await updateContactAPI(id, contact);

      dispatch({
        type: "UPDATE_CONTACT",
        payload: updatedContact,
      });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message });
      throw error;
    }
  }, []);

  const deleteContacts = useCallback(async (ids) => {
    try {
      await Promise.all(ids.map((id) => deleteContactAPI(id)));

      dispatch({
        type: "DELETE_CONTACTS",
        payload: ids,
      });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message });
      throw error;
    }
  }, []);

  const contextValue = useMemo(
    () => ({
      contacts: state.contacts,
      loading: state.loading,
      error: state.error,
      addContact,
      deleteContact,
      updateContact,
      deleteContacts,
    }),
    [
      state.contacts,
      state.loading,
      state.error,
      addContact,
      deleteContact,
      updateContact,
      deleteContacts,
    ],
  );

  return (
    <ContactContext.Provider value={contextValue}>
      {children}
    </ContactContext.Provider>
  );
};

export default ContactContextProvider;
