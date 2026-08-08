import styles from './contact.module.css'

function ContactHeader() {
    return (
        <section className={styles.contactheader}>
            <h1 className={styles.title }>Contact Us</h1>
            <p >
                LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU!
                WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT ,
                YOU CAN REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE,
                OR BY PHONE, EMAIL, OR SOCIAL MEDIA.
            </p>
        </section>
    )
}

export default ContactHeader