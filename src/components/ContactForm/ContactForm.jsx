import Button from '../Button/ Button'
import styles from './contact.module.css'
import { useState } from 'react'

const ARRAYWITHMASSAGES = []
function ContactForm() {    
    const [name, setName] = useState('mark');
    const [email, setEmail] = useState('lalal@lalal.com');
    const [text, setText] = useState('Some text');

    const onSubmit = (event) => {
        event.preventDefault();
        console.log(event)
        if (!name || !email || !text) {
            console.log('Please fill in all fields')
            return;
        }
        
        ARRAYWITHMASSAGES.push({ name, email, text });
        setName('');
        setEmail('');
        setText('');
    }
    return (
        <section className={styles.contactForm}>
            <div className={styles.wrapper}>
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
            <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className={styles.form_control}>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className={styles.form_control}>
            <label htmlFor="text">Text</label>
            <textarea name="text" rows="8" value={text} onChange={(e) => setText(e.target.value)} />
          </div>
          <div className={styles.buttonSubmit}>
            <Button text={'SUBMIT'} type = {"submit"}/>
        </div>
        </form>
        <div>
            {ARRAYWITHMASSAGES.map((message, index) => (
            <p key={index}>{message.name}: {message.text}</p>
        ))}
        </div>
        </div >
            <div  className={styles.imgGirl}>
            <img src="/images/girl.svg" alt="Girl" />
            </div>
            </div>
        </section>
        
    )
}

export default ContactForm