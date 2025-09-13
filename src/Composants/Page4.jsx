import { useNavigate } from "react-router";
import React, { useRef } from 'react';
import './Page4.css'

function Page4(props) {

   // let formRef = useRef()
   // let navigate = useNavigate()
    //function handleSubmit(e){
       // e.preventDefault()
        //const formulaire = new FormData(formRef.current)
        //alert(formulaire.get("nom"))
        //alert(formulaire.get("prenom"))
        //alert(formulaire.get("tel"))
        //alert(formulaire.get("email"))
        //navigate("/")


        //action="" ref={formRef} onSubmit={(e)=>handleSubmit(e)}
    return (
      <div className='contact'>
      <form className='contact-form'  >
          <div className='contact-nom-prenom'>
              <label htmlFor="">Nom : </label>
              <input type="text" name="nom" id="" />
              <label htmlFor="">prenom : </label>
              <input type="text" name="prenom" id="" />
          
          <label htmlFor="">email : </label>
          <input type="email" name="email" id="email" />
          <label htmlFor="">Phone number : </label>
          <input type="tel" name="tel" id="" />
          
          </div>
          <input type="submit" className="submit-button" value="Envoyer" />
      </form>
  </div>

    );
}
//}
export default Page4;