import React, {useState} from 'react';
import "./Acceuil.css"




function Acceuil() {
    return(
        <header >
           <div className='logo'>EvotePlus</div>
            <nav className = "navlinks">
                <a href='#'>Acceuil</a>
                <a href='#'>Contacts</a>
                <a href='#'>A propos</a>
            </nav>

           
        </header>
            

    );
        
    
}

export default Acceuil;