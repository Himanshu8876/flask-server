import React from 'react'

function UserList() {
    let data = [
        {
            name:"Tanish",
            email:"tanish@gmail.com",
            rollno:"12"
        },
        {
            name:"garvit",
            email:"garvit@gmail.com",
            rollno:"13"
        },
        {
            name:"Laksh",
            email:"Laksh@gmail.com",
            rollno:"14"
        },
    ];
  return (
    <div>
        {data.map(({name,email,rollno})=>(

                <div>
                    <h1>{name}</h1>
                    <h1>{email}</h1>
                    <h1>{rollno}</h1>
                    </div>
        ))}
        </div>
  );
}

export default UserList