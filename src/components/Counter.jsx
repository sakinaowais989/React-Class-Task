import React, {useState} from 'react';

export default function App(){
  const[ count, setCount ] = useState(0);

  return(
    <div style={s.container}>
      <h1 style={s.title}>Counter App : {count}</h1>
       <div>
           <button onClick={() => setCount(count-1)} style= {s.btn}>-</button>
          <button onClick ={()=> setCount(0)} style= {s.reset}>Reset</button>
           <button onClick={()=> setCount(count+1)} style= {s.btn}>+</button>
     </div>
     </div>
  );
}
const s = {
  container: {textAlign: 'center', padding: '50px'},
  title: {fontSize: '40px'},
  btn: {
    padding: '15px 25px',
    fontSize: '20px',
    margin: '10px',
    background: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '8px'
  },
  reset: {
    padding: '15px 25px',
    fontSize: '20px',
    margin: '10px',
    background: '#6c757d',
    color: 'white',
    border: 'none',
     borderRadius: '8px'
  }
};