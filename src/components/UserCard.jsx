import { useContext } from 'react';
import { Link } from "react-router-dom";
import { APIContext } from '../context/APIContext';  //Se imoporta el context (la lógica y datos compartidos)


function UserCard() {
    const { contact, deleteContact } = useContext(APIContext);  // Se selecciona lo que se va a usar de la importación del contexto 
    // APIContext tiene: contact, getContacts, addContact, deleteContact. Sólo se han seleccionado dos de ellos para este componente

    return (
        <div className="contactsContainer container">
            <div className="row">
                {contact.map((data) => (
                    <div key={data.id} className="card mb-3 ms-3 cardContainer col-4">
                        <div className="card-body">
                            <h3 className="card-title fs-2">{data.name}</h3>
                            <h4 className="card-subtitle mb-2 text-body-secondary fs-3" >{data.phone}</h4>
                            <p className="card-subtitle mb-2 fs-4">{data.email}</p>
                            <p className="card-text">Dirección: {data.address}</p>
                            <div className="buttoncontainer">
                                <Link to={`/edituser/${data.id}`} style={{ textDecoration: 'none' }}>
                                    <button className="btn-grad"><i class="fa-solid fa-pen-to-square"></i></button>
                                </Link>
                                <button className="btn-grad" onClick={() => { deleteContact(data.id) }}><i class="fa-solid fa-trash"></i></button>
                            </div>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    )
}
export default UserCard;
