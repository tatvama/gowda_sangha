import React from 'react';
import WelcomeModal    from './components/WelcomeModal';
import Hero            from './components/Hero';
import Founder         from './components/Founder';
import About           from './components/About';
import Advantages      from './components/Advantages';
import RegistrationForm from './components/RegistrationForm';
import Footer          from './components/Footer';

const App = () => (
  <>
    {/* Ceremonial launch modal — shown once per browser session */}
    <WelcomeModal />

    <main>
      <Hero />
      <Founder />
      <About />
      <Advantages />
      <RegistrationForm />
    </main>

    <Footer />
  </>
);

export default App;
