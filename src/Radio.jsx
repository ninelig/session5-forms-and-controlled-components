import React, {useState} from 'react';


function Radio (){
    const [formData, setFormData] = useState({
    Contact:"",
});

function handleChange(event){
    event.preventDefault();
   
    const{name, value} = event.target;

    setFormData((prevData)=> ({
        ...prevData,
    [name]: value,
    }  )

)
}
    return(

        <form>            
         <label> 
            <input type="radio"
                    name="contact"
                    value="Email"
                    checked={formData.contact ==="Email"}
                    onChange={handleChange}
                    /> 
                    Email
            </label>       
       
    <label> 
        <input type="radio"
                    name="contact"
                    value="Phone"
                    checked={formData.contact ==="Phone"}
                    onChange={handleChange}
                    />
                Phone
    </label>
    <label> 
            <input type="radio"
                    name="contact"
                    value="No Preferences"
                    checked={formData.contact ==="No Preferences"}
                    onChange={handleChange}
                    /> 
                    No Preferences
            </label>       
        </form>
    )
}

export default Radio