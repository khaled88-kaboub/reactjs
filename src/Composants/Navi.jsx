
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Navitem from './Navitem';
import './Navi.css'

let liste = ["Home", "Projets", "Skills" , "Contact"]

function Navi(props) {
    
    return (
        <div className='tete' >
            {liste.map((item,index)=>(
                <Navitem key={index} item = {item}/>
            )
            )}
           
        </div>
       
    );
}
//onClick={()=>navigate('/CONTACT')}
// <Link className="nav-item" to={props.item}>
//{props.item}
//</Link>
export default Navi;