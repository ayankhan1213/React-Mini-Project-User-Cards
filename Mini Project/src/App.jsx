import Card from './Components/Card'
const App = () => {
   const arr = [
  {
    name: "Sarthak Sharma",
    desc: "Creative developer with a passion for building modern and user-friendly web applications.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQanlasPgQjfGGU6anray6qKVVH-ZlTqmuTHw&s"
  },
  {
    name: "Ayaan Khan",
    desc: "Enthusiastic coder who loves solving real-world problems using JavaScript and React.",
    img: "https://png.pngtree.com/png-vector/20190710/ourmid/pngtree-user-vector-avatar-png-image_1541962.jpg"
  },
  {
    name: "Rohan Verma",
    desc: "Frontend specialist focused on clean UI design and smooth user experience.",
    img: "https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png"
  },
  {
    name: "Ali Hassan",
    desc: "Dedicated programmer exploring new technologies and improving coding skills daily.",
    img: "https://cdn-icons-png.flaticon.com/512/219/219983.png"
  },
  {
    name: "Zain Malik",
    desc: "Tech lover with a strong interest in web development and creative design.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnSA1zygA3rubv-VK0DrVcQ02Po79kJhXo_A&s"
  },
  {
    name: "Usman Tariq",
    desc: "Passionate about coding, always working on innovative and impactful projects.",
    img: "https://cdn-icons-png.freepik.com/512/4515/4515630.png"
  }
  
];

 
  return (
    <div className='parent'>
      {arr.map((dets,idx)=>{
        return <div key={idx} className="card">
          <Card userName={dets.name} desc={dets.desc} userImg={dets.img} />
        </div>
      })}
    </div>
  )
}

export default App