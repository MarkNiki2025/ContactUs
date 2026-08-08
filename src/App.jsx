import Nav from './components/navigation/Nav.jsx'
import ContactHeader from './components/contactHeader/ContactHeader.jsx'
import ContactForm from './components/ContactForm/ContactForm.jsx'
function App() {

  return (
    <div>
        <Nav />
      <main className="main_conteiner">
        <ContactHeader />
        <ContactForm />
      </main>
    </div>
  )
}

export default App  
