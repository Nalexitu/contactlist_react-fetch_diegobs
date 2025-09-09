import { useState, useContext } from 'react';
import { APIContext } from '../context/APIContext'; //Se importa el context (la lógica y datos compartidos)

function AddUserForm() {
    const { addContact } = useContext(APIContext); // Se selecciona lo que se va a usar de la importación del contexto 

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    function pressSubmit(e) {
        if (name && email && phone && address) {
            const newContact = { name, email, phone, address };
            addContact(newContact);
            console.log(newContact);
            setName("");
            setEmail("");
            setPhone("");
            setAddress("");
        }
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
                        min="100000000" max="999999999"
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

export default AddUserForm;