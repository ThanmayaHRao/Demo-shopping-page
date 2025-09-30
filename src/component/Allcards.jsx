
function Allcards({data}){
    return (
     <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", }}>
        {data.map(singleitem => (
  <div
    key={singleitem.id}
    style={{
        display: "flex",
        flexDirection: "column",

      backgroundColor: "peachpuff",
      padding: "10px",
      margin: "5px",
      borderRadius: "10px",
      maxWidth: "250px",
      height: "390px",
      overflow: "hidden",
      fontSize: "12px",
      gap: "10px",
        


    }}
  >
    <img src={singleitem.thumbnail} style={{Width: "10%",height: "50%"  }}/>
    <span style={{fontSize:"17px"}}>{singleitem.title}</span>
    <span style={{opacity:"0.5"}}>Discription:{singleitem.description}</span>
    <span>${singleitem.price}</span>
  </div>
))}

       
      
    </div>
)}
export default Allcards