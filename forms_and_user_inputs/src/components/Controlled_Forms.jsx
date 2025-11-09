import React,{useState} from 'react'

function Controlled_Forms() {
    const [name,setName] = useState("")
    function handleChange(){
        setName(event.target.value)
    }
    function handleSubmit(event){
        event.preventDefault()
        alert(`hello ${name}`)
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>Name:<input type="text" value={name} onChange={handleChange}/>
                <button type='submit'>Submit</button>
            </label>
        </form>
    </div>
  )
}

export default Controlled_Forms