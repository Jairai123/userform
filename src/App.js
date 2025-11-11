import logo from './logo.svg';
import './App.css';

import { Button, Container, Row, Col, Alert, Form, Table } from 'react-bootstrap';
import { useState } from 'react';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';

function App() {

  let [formdata, setformdata] = useState(
    {
      uname: '',
      umail: '',
      uphone: '',
      umassage: '',
      index: ''

    }

  )

  let [userdata, setuserdata] = useState([])

  let getvalue = (event) => {
    let olddata = { ...formdata }
    let inputname = event.target.name
    let inputvalue = event.target.value
    olddata[inputname] = inputvalue;
    setformdata(olddata)

  }
  let handlesubmit = (event) => {
    event.preventDefault();
    // prevent blank submissions for required fields
    if (!formdata.uname || formdata.uname.trim() === '' || !formdata.umail || formdata.umail.trim() === '' || !formdata.uphone || formdata.uphone.trim() === '') {
      toast.error('Please fill Name, Email and Phone before saving');
      return;
    }

    let currentuserformatdata = {
      uname: formdata.uname,
      umail: formdata.umail,
      uphone: formdata.uphone,
      umassage: formdata.umassage
    }


    if (formdata.index === "") {
      // Only alert when BOTH email and phone match the same existing user
      // and only perform the duplicate check when both fields are provided
      const existsBoth = formdata.umail !== '' && formdata.uphone !== '' && userdata.some(v => v.umail === formdata.umail && v.uphone === formdata.uphone);
      if (existsBoth) {
        toast.error("Phone and email already exist")
        return;
      }

      // otherwise add the new user
      setuserdata(prev => [...prev, currentuserformatdata]);

      // reset form
      setformdata({
        uname: '',
        umail: '',
        uphone: '',
        umassage: '',
        index: ''
      });

    } else {
      const editindex = Number(formdata.index);

      // duplicate check excluding the record being edited
      const existsBoth = formdata.umail !== '' && formdata.uphone !== '' && userdata.some((v, i) => i !== editindex && v.umail === formdata.umail && v.uphone === formdata.uphone);
      if (existsBoth) {
        toast.error("Phone and email already exist")
        return;
      }

      // update immutably
      const newData = userdata.map((u, i) => i === editindex ? { ...u, uname: formdata.uname, umail: formdata.umail, uphone: formdata.uphone, umassage: formdata.umassage } : u);
      setuserdata(newData);

      // reset form
      setformdata({
        uname: '',
        umail: '',
        uphone: '',
        umassage: '',
        index: ''
      });
    }

  }

  let Deleterow=(indexnumber)=>{
  let rowafterdelete=userdata.filter((v,i)=>i!=indexnumber)
  toast.success("Data delete")
  console.log(rowafterdelete)
  setuserdata(rowafterdelete)

  }


  let editrow=(indexnumber)=>{
    // copy the user data to avoid mutating state directly
    const user = userdata[indexnumber];
    if (!user) return;
    const editdata = { ...user, index: indexnumber };
    setformdata(editdata);

  }
  return (

    <Container fluid>
      <ToastContainer/>
      <Container>
        <Row>
          <Col className='text-center py-5'>
            <h1>Enquiry Form</h1>

          </Col>
        </Row>
        <Row>
          <Col lg={5}>
            {userdata.length}
            <Form onSubmit={handlesubmit}>
              <div className='pb-3'>
                <label className='form-label'>Name</label>
                <input type='text' onChange={getvalue} value={formdata.uname} className='form-control' name='uname' />
              </div>
              <div className='pb-3'>
                <label className='form-label'>Email</label>
                <input type='email' onChange={getvalue} value={formdata.umail} className='form-control' name='umail' />
              </div>
              <div className='pb-3'>
                <label className='form-label'>Phone</label>
                <input type='phone' onChange={getvalue} value={formdata.uphone} className='form-control' name='uphone' />
              </div>
              <div className='pb-3'>
                <label className='form-label'>Maassage</label>
                <textarea onChange={getvalue} value={formdata.umassage} className='form-control' rows={3} name='umassage' />
              </div>
              <button type="submit" className='btn btn-primary'>
                {formdata.index !== "" ? 'update' : 'save'}
              </button>
            </Form>
          </Col>
          <Col lg={7}>
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>id</th>
                  <th>Name</th>
                  <th>email</th>
                  <th>phone</th>
                  <th>Maassage</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {userdata.length>=1 ?
                 
                 userdata.map((obj,i)=>{
                  return(

                    <tr key={i}>
                  <td>{i+1}</td>
                  <td>{obj.uname}</td>
                  <td>{obj.umail}</td>
                  <td>{obj.uphone}</td>
                  <td>{obj.umassage}</td>
                  <td>
                    <button onClick={()=>Deleterow(i)}>Delete</button>
                    <button onClick={()=>editrow(i)}>Edit</button>
                  </td>
                </tr>

                  )
                 }
                
                )
                :
                <tr>
                  <td colSpan={6}>No Data Found</td>
                </tr>
                
                }
               
              </tbody>
            </Table>

          </Col>
        </Row>
      </Container>
    </Container>   

  );
}

export default App;


