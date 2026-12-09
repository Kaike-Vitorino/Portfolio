import marcaCruzada from "../../../Assets/Images/icons/marca-cruzada.png";
import menuIcon from "../../../Assets/Images/icons/menu-icon.png";
import {useState} from "react";
import styles from "./NavBar.module.css"
import {Link} from "react-router-dom"


function NavBar(){
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <>
            <nav className={styles.navbar}>
                <Link className={styles.title}to="/">Portfólio</Link>
                <div className={styles.menu}>
                    <img 
                        className={styles.menuBtn} 
                        alt={menuOpen ? "Fechar menu" : "Abrir menu"}
                        src={ 
                            menuOpen 
                              ?  marcaCruzada
                              :  menuIcon
                        }
                        onClick={()=>{setMenuOpen(!menuOpen)}}
                    />

                    <ul className={`${styles.menuItems} ${menuOpen && styles.menuOpen}`} onClick={()=>{setMenuOpen(false)}}>
                    <li>
                            <Link to="/">Sobre</Link>
                        </li>
                        <li>
                            <Link to="/">Skills</Link>
                        </li>
                        <li>
                            <Link to="/">Projetos</Link>
                        </li>
                        <li>
                            <Link to="/">Contato</Link>
                        </li>
                    </ul>
                </div>
             
            </nav>
        </>
    )
}

export default NavBar;
