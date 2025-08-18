import React, {useState} from 'react';


function Check (){
    const [formData, setFormData] = useState({
    agree:false,
});

function handleChange(event){
    event.preventDefault();
    console.log(event);
    const{name, checked} = event.target;

    setFormData((prevData)=> ({
        ...prevData,
    [name]: checked,
    }  )

)
}
    return(

        <form>            
          <input type="Checkbox"
                    name="agree"
                    checked={formData.checked}
                    onChange={handleChange}
           />
                I agree to the terms and conditions
        </form>
    )
}

export default Check