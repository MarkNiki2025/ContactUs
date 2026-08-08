import Button from '../Button/ Button'
import styles from './contact.module.css'

function ContactForm() {    
    return (
        <section className={styles.contactForm}>
            <div className={styles.formWithiutImg}>
            <div>
            <div className={styles.buttonContainerTop}>
                <Button icon={'/images/icons/text.svg'} text={'VIA SUPPORT CHAT'} />
                <Button icon={'/images/icons/phone.svg'} text={'VIA CALL'} />
            </div>
                <Button icon={'/images/icons/textBlack.svg'} text={'VIA EMAIL FORM'} outLine={true} />
            </div>
            <form className={styles.form}>
          <div className={styles.form_control}>
            <label htmlFor="name">Name</label>
            <input type="text" name="name" />
          </div>
          <div className={styles.form_control}>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" />
          </div>
          <div className={styles.form_control}>
            <label htmlFor="text">Text</label>
            <textarea name="text" rows="8" />
          </div>
        </form>
        <div className={styles.buttonSubmit}>
            <Button text={'SUBMIT'} />
        </div>
        </div>
            <img src="/images/girl.svg" alt="Girl" />
        </section>
        
    )
}

export default ContactForm