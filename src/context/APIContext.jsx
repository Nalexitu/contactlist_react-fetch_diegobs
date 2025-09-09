//En el context se guarda la "lógica", es decir las funciones y datos que luego se van a compartir con los demás componentes
import { createContext, useState, useEffect } from 'react';

// Se define el nombre del contexto
export const APIContext = createContext();

// Se define el Context Provider
function APIContextProvider({ children }) {
    const [contact, setContact] = useState([])
    
    async function getContacts() {
        const response = await fetch("https://playground.4geeks.com/contact/agendas/diegobermudez/contacts");
        const data = await response.json();
        setContact(data.contacts);
        console.log(data)
    };

    useEffect(() => {
        getContacts();
    }, []);

    async function addContact(newContact) {
            try {
                const response = await fetch("https://playground.4geeks.com/contact/agendas/diegobermudez/contacts", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newContact),
                });
                getContacts();

            } catch (error) {
                console.log("Error al enviar datos:", error.message);
            }
        }

    async function deleteContact(id){
        try {
            const reponse = await fetch("https://playground.4geeks.com/contact/agendas/diegobermudez/contacts/" + id, {
                method: "DELETE"
            });
            getContacts();
        } catch (error){
        console.log("Error al borrar el contacto:" , error.message)
        }
    }

    async function editContact(id, updateContact) {
        try {
            const response = await fetch("https://playground.4geeks.com/contact/agendas/diegobermudez/contacts/" + id, {
                method: "PUT",
                headers: { "Content-Type" : "application/json" },
                body: JSON.stringify(updateContact),
            });
            getContacts();
        } catch (error) {
            console.log("Error al editar el contacto:" , error.message);
        }
    }
    
    return (
        <APIContext.Provider value={{ contact, setContact, getContacts, addContact, deleteContact, editContact }}>
            {children}
        </APIContext.Provider>
    );
}

export default APIContextProvider;

