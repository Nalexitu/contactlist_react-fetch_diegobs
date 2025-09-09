import { useState, useContext, useEffect } from 'react';
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { APIContext } from '../context/APIContext'; //Se importa el context (la lógica y datos compartidos)


function EditUserForm() {
    const { contact, editContact } = useContext(APIContext); // Se selecciona lo que se va a usar de la importación del contexto 
    const { id } = useParams();  // ---> useParams permite acceder a los parámetros dinámicos de la URL
    const navigate = useNavigate();

    const userToEdit = contact.find((item) => item.id === parseInt(id)) //Encuentra el primer contacto que coincida con el mismo ID

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");             // Se pasan todos los states a una string vacía
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    useEffect(() => {
        if (userToEdit) {     // -----> Si existe userToEdit (el contacto con el ID específico) 
            setName(userToEdit.name);
            setEmail(userToEdit.email);       // pasa los states a las propiedades name, email, phone y address del contacto específicado ya existente
            setPhone(userToEdit.phone);
            setAddress(userToEdit.address);
        }
    }, [userToEdit]);       // Se ejecuta el efecto cuando haya un cambio en el userToEdit

    const updatedContact = {
    name,
    phone,                  // ---------> Se crea la estructura de los datos que recibe la API
    email,
    address
};
console.log(userToEdit)
console.log(updatedContact)

    function pressSubmit(e) {
        if (name && email && phone && address) {
            editContact(userToEdit.id, updatedContact);   // Se llama a la función editContact a la cual se le pasa userToEdit.id (el contacto con el ID específico) y la estructura creada que ya cotiene los datos modificados
            navigate('/');
        }
        console.log(editContact())
    }

    return (
        <form>
            <div className="container formContainer">
                <div className="mb-3">
                    <label className="form-label">Nombre y apellidos</label>
                    <input
                        type="text"
                        className="form-control"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Correo Electrónico</label>
                    <input
                        type="email"
                        className="form-control"
                        placeholder="nombre@ejemplo.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Número de teléfono</label>
                    <input
                        type="number"
                        className="form-control"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Dirección</label>
                    <input
                        type="text"
                        className="form-control"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />
                </div>
                <button type="submit" onClick={pressSubmit} className="btn-grad"><i class="fa-solid fa-user-check"></i></button>
            </div>
        </form>
    );
};

export default EditUserForm;