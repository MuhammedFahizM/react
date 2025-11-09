import React,{useState}from 'react'

function Form_Validation() {
    const [name,setName] = useState("")
    const[error,setError] = useState("")
    function handleChange(){
        setName(event.target.value)
        if(event.target.value.length<3){
            setError("Name must be atleast 3 character long")
        }
        else{
            setError("")
        }
    }
    function handleSubmit(event){
        event.preventDefault()
        if(name.length>=3)
        alert(`Hello ${name}`)
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>Name:
                <input type="text" value={name}
                onChange={handleChange}/>               
            </label>
            {error && <p style={{color:"red"}}>{error}</p> }
            <button type='submit' disabled={!!error}>Submit</button>
        </form>
    </div>
  )
}

export default Form_Validation