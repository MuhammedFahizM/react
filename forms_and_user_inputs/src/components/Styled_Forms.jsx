import React from 'react'

function Styled_Forms() {
  return (
    <div>
        <form className='p-4 border rounded shadow-sm'>
            <div className='mb-3'>
                <label className='form-label'>Name</label>
                <input type="text"
                className='form-control'
                placeholder='Enter your name' />
            </div>
            <div className='mb-3'>
                <label className='form-label'>Email</label>
                <input type="text"
                className='form-control'
                placeholder='Enter your Email' />
            </div>
            <button type='submit' className='btn btn-primary'>Submit</button>
        </form>
    </div>
  )
}

export default Styled_Forms