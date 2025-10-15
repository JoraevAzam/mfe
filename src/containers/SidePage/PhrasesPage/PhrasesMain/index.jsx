import { faPlaneDeparture} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {Link} from "react-router-dom";

const PhrasesMain = () => {

  const data = [
    {id: 1, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 2, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 3, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 4, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 5, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 6, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 7, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 8, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 9, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 10, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 11, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 12, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 13, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 14, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 15, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 16, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 17, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 18, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 19, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 20, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 21, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 22, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 23, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 24, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 25, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 26, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 27, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 28, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 29, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 30, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 31, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 32, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 33, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 34, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 35, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 36, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 37, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 38, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 39, icon: faPlaneDeparture, word: 'Аэропорт'},
    {id: 40, icon: faPlaneDeparture, word: 'Аэропорт'},
  ]
  return <div>
    <div style={{fontSize:"24px"}}>
      Фразы
    </div>


    <div  style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
      gap: "50px", // опционально
      height: "100%",
      width: "100%",
      background: "white",
      padding: "40px",
      boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
      marginTop: "30px",
      borderRadius: "20px"
    }}>
      {data.map((item) => {
       return (
         <Link key={item.id}
               to={`${item.id}`}
               style={{display: "flex", color: '#404040', alignItems: "center", gap: "20px"}}>
           <FontAwesomeIcon icon={item.icon} style={{fontSize: "35px", color: "#84D326"}}/>
           <div>{item.word}</div>
         </Link>
       )
      })}
    </div>
  </div>;
}
export default PhrasesMain;
