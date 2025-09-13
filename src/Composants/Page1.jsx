import React from 'react';
import './Page1.css'

function Page1(props) {
    return (
 <div className='contenu'>
  <header>
    <h1 className='haut'>Bonjour, je suis Khaled KABOUB</h1>
    <p><strong>Développeur Web | UI/UX Designer | Freelance</strong></p>
    <p>Bienvenue sur mon portfolio. Découvrez mes compétences, projets et comment me contacter.</p>
  </header>

 
  <section class="skills">
    <h2>🚀 Compétences</h2>
    <ul>
      <li><strong>Développement Web :</strong> HTML, CSS, JavaScript, React, Node.js</li>
      <li><strong>Design UI/UX :</strong>  Responsive Design</li>
      <li><strong>Data Base :</strong> MONGODB</li>
    </ul>
  </section>

 
  <section class="projects">
    <h2>🚀 Projets</h2>
    <ul>
      <li><strong>Projet 1 :</strong> Application météo avec React/API - </li>
      <li><strong>Projet 2 :</strong> Portfolio responsive en HTML/CSS - </li>
      <li><strong>Projet 3 :</strong> Application Blog ......etc - </li>
    </ul>
    <p><a href="#">🔗 Voir tous les autres projets dans la section projets</a></p>
  </section>

 
  <section class="contact">
    <h2>📬 Me Contacter</h2>
    <p>Pour toute collaboration, projet ou question, vous pouvez me joindre :</p>
    <ul>
      <li><strong>Email :</strong> khaledkaboub88@gmail.com</li>
      <li><strong>LinkedIn :</strong> </li>
      <li><strong>GitHub :</strong> </li>
    </ul>
    <p><a href="#">📝 Accéder au formulaire de contact</a></p>
  </section>

  <footer>
    &copy; 2025 Khaled KABOUB - Tous droits réservés
  </footer>



           
        </div>
    );
}

export default Page1;