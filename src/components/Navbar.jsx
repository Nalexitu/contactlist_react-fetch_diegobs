import { Link } from "react-router-dom";

function Navbar(){
	return (
		<nav className="navbar navbar-light bg-light mb-3">
			<div className="container">
				<Link to="/" className="btn-grad" style ={{ textDecoration: 'none' }}>
					<span>Ver Contactos <i class="fa-solid fa-list"></i></span>
				</Link>
				<div className="ml-auto">
					<Link to="/adduser">
						<button className="btn-grad">Añadir contacto <i class="fa-solid fa-user-plus"></i></button>
					</Link>
				</div>
			</div>
		</nav>
	);
};
export default Navbar;