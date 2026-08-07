import styles from './nav.module.css'

function Nav () {
    return (
        <nav className={styles.navigation}>
            <img src = '/images/logo.png' alt="Logo" className={styles.logo}/>
            <ul className={styles.navLinks}>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
            </ul>
            
        </nav>
    )
}   

export default Nav  