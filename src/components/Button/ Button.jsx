
import styles from './button.module.css'

function Button({ text, outLine, icon, ...rest }) {
  return (
    <button 
    {...rest}
    className={outLine ? styles.outline : styles.short_button}>
        <img src={icon}  />
        {text}
    </button>
  )
}

export default Button