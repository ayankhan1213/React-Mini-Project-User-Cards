
const Card = (props) => {  
    console.log(props);
     
  return (
     <div className="container">
        <img src={props.userImg} alt="" />
        <h2>{props.userName}</h2>
        <p>{props.desc}</p>
        <button>View Profile</button>
    </div>
    
  )
}

export default Card