import React, {useState} from 'react';


function Form(){
    
    const [FormData, setFormData] = useState({
    name:"",
    email:"",
    subject:"",
    message:"",
});

function handleChange(event){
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
            <input type="text"
            name="name"
            value={FormData.name}
            onChange={handleChange}
            />

            <input type="text"
            name="email"
            value={FormData.email}
            onChange={handleChange}
            />

            <input type="text"
            name="subject"
            value={FormData.subject}
            onChange={handleChange}
            />

            <input type="text"
            name="message"
            value={FormData.message}
            onChange={handleChange}
            />

            <button>submiT</button>
        </form>
    )
}

export default Form