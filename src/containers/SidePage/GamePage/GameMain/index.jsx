import {Link} from "react-router-dom";
import img1 from 'assets/plusImage/1.png'
import img2 from 'assets/plusImage/2.png'
import img3 from 'assets/plusImage/3.png'
import img4 from 'assets/plusImage/4.png'
import img5 from 'assets/plusImage/5.png'
import img6 from 'assets/plusImage/6.png'
import img7 from 'assets/plusImage/7.png'
import img8 from 'assets/plusImage/8.png'




const GameMain = () => {
  const data = [
    {id: 1, img: img1, title: 'Word Search'},
    {id: 2, img: img2, title: 'June’s Journey'},
    {id: 3, img: img3, title: 'Color cards'},
    {id: 4, img: img4, title: 'Word finder'},
    {id: 5, img: img5, title: 'Number connect'},
    {id: 6, img: img6, title: 'Water sort'},
    {id: 7, img: img7, title: 'Gardenscaper'},
    {id: 8, img: img8, title: 'Stumble Guys '},
  ]
  return <div>
    <div style={{fontSize:"24px"}}>
      Игры
    </div>


    <div  style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
      gap: "20px", // опционально
      height: "100%",
      width: "100%",
      marginTop: "30px",
      borderRadius: "20px"
    }}>
      {data.map((item) => {
       return (
         <Link  key={item.id}
                to={`${item.id}`} style={{display: "flex",
           flexDirection: 'column',
           justifyContent: 'end',
           borderRadius: "18px",  height: "400px", width: "360px", background: "gray", color: '#404040', alignItems: "center", gap: "20px"}}>
           <img src={item.img} alt="" style={{width: "100%", borderRadius: "18px", position: "relative"}}/>
           <div style={{ padding: "16px", position: "absolute"}}>
             <div style={{color: "white"}}>{item.title}</div>
           </div>
         </Link>
       )
      })}
    </div>
  </div>;
}
export default GameMain;
