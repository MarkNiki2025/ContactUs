import Button from '../Button/ Button'
import styles from './contact.module.css'
import { useState } from 'react'

const ARRAYWITHMASSAGES = []
function ContactForm() {    
    const [name, setName] = useState('Mark');
    const [email, setEmail] = useState('marknikiforeskuhjsd@gmail.com');
    const [text, setText] = useState('Some compliments');

    const onSubmit = (event) => {
        event.preventDefault();
        console.log(event)
        if (!event.target[0].value || !event.target[1].value || !event.target[2].value) {
            console.log('Please fill in all fields')
            return;
        }

        const newName = event.target[0].value;
        const newEmail = event.target[1].value;
        const newText = event.target[2].value;

        setName(newName);
        setEmail(newEmail);
        setText(newText);

        ARRAYWITHMASSAGES.push({ name, email, text });
        console.log(ARRAYWITHMASSAGES)
        event.target[0].value = null;
        event.target[1].value = null;
        event.target[2].value = null;

    }
    return (
        <section className={styles.contactForm}>
            <div className={styles.formWithoutImg}>
            <div>
            <div className={styles.buttonContainerTop}>
                <Button icon={'/images/icons/text.svg'} text={'VIA SUPPORT CHAT'} />
                <Button icon={'/images/icons/phone.svg'} text={'VIA CALL'} />
            </div>
                <Button icon={'/images/icons/textBlack.svg'} text={'VIA EMAIL FORM'} outLine={true} />
            </div>
            <form className={styles.form} onSubmit={onSubmit}>
          <div className={styles.form_control}>
            <label htmlFor="name">Name</label>
            <input type="text" name="name"/> 
          </div>
          <div className={styles.form_control}>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" />
          </div>
          <div className={styles.form_control}>
            <label htmlFor="text">Text</label>
            <textarea name="text" rows="8" />
          </div>
          <div className={styles.buttonSubmit}>
            <Button text={'SUBMIT'} type = {"submit"}/>
        </div>
        </form>
        
        </div>
            <img src="/images/girl.svg" alt="Girl" />
        </section>
        
    )
}

export default ContactForm