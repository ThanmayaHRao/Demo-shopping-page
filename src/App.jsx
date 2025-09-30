import { useState } from 'react';
import Allcards from './component/Allcards.jsx';
import { data } from './utilities/data.js';

function App() {
  const [val, setval] = useState("");
  const [filterdata, setfilterdata] = useState(data);

  function searchfilter() {
    let res = data.filter((item) =>
      item.title.toLowerCase().includes(val.toLowerCase())
    );
    setfilterdata(res);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center text-red-700 mb-8">
        Buy your happiness..! 💫
      </h1>

      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-xl mx-auto mb-8">
        <input
          type="text"
          placeholder="What do you want?"
          className="flex-1 p-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-300 transition"
          onChange={(e) => setval(e.target.value)}
        />
        <button
          onClick={searchfilter}
          className="bg-red-300 text-white px-6 py-3 rounded-lg shadow-md hover:bg-red-600 active:scale-95 transition"
        >
          Search
        </button>
      </div>

      {/* Cards */}
      <div className="flex flex-wrap justify-center gap-6">
        <Allcards data={filterdata} />
      </div>
    </div>
  );
}

export default App;

// import { useState } from 'react'
// import Allcards from './component/Allcards.jsx'
// import { data } from './utilities/data.js'
// import './index\.css';

// function App() {
//   const [val , setval] = useState("")
//   const [filterdata, setfilterdata] = useState(data)
//     function searchfilter(){

//       let res = data.filter((item) => item.title.toLowerCase().includes(val.toLowerCase()))
//       setfilterdata(res)
//     }

//   return (
//     <div><h1>Viva la vida buy ur happiness..! </h1>
//     <div>
//       <input 
//       className="p-4 rounded-tl-3xl"
//       type="text" 
//       placeholder="what do you want?" 
//       onChange={function(e){setval(e.target.value)}}/>
      
//       <button onClick={searchfilter} className='bg-blue-500'>Search</button>
//     </div>
//     <div><Allcards data = {filterdata}/></div>
//     </div>
//   )
// }

//export default App
// import { useState } from 'react';
// import Allcards from './component/Allcards.jsx';
// import { data } from './utilities/data.js';

// function App() {
//   const [val, setval] = useState("");
//   const [filterdata, setfilterdata] = useState(data);

//   function handleChange(e) {
//     const inputValue = e.target.value;
//     setval(inputValue);

//     const res = data.filter((item) =>
//       item.title.toLowerCase().includes(inputValue.toLowerCase())
//     );
//     setfilterdata(res);
//   }

//   return (
//     <div>
//       <h1>Viva la vida buy ur happiness..! </h1>
//       <div>
//         <input
//           type="text"
//           placeholder="what do you want?"
//           value={val}
//           onChange={handleChange}
//         />
//       </div>
//       <div>
//         <Allcards data={filterdata} />
//       </div>
//     </div>
//   );
// }

// export default App;
