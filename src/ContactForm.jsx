import React, {useState} from 'react';


function ContactForm(){
    
    const [formData, setFormData] = useState({
    name:"",
    email:"",
    subject:"",
    message:"",
});

function handleChange(event){
    event.preventDefault();
    console.log(event);
    const{name,value} = event.target;

    setFormData((prevData)=> ({
        ...prevData,
    [name]:value,
    }  )

)
}


    return(

        <form action="">
            <h3>First name</h3>
            <input type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            />
            <h3> Email adrress</h3>
            <input type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            />
            <h3>Subject</h3>
            <input type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            />
            <h3> Message </h3>
            <input type="text"
            name="message"
            value={formData.message}
            onChange={handleChange}
            />

            <button>submiT</button>
        </form>
    )
}

export default ContactForm