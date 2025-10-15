import {Link} from "react-router-dom";

const CityMain = () => {
  const data = [
    {id: 1, fio: 'Джахид Гусейнли', description: 'Lorem ipsum'},
    {id: 2, fio: 'Григорий Лепс', description: 'Lorem ipsum'},
    {id: 3, fio: 'Хабиб Нурмагомедов', description: 'Lorem ipsum'},
    {id: 4, fio: 'Александр Орлов', description: 'Lorem ipsum'},
    {id: 5, fio: 'Александр Ревва', description: 'Lorem ipsum'},
    {id: 6, fio: 'Сергей Лазарев', description: 'Lorem ipsum'},
    {id: 7, fio: 'Ани Лорак', description: 'Lorem ipsum'},
    {id: 8, fio: 'Итало Фонтана', description: 'Lorem ipsum'},
  ]
  return <div>
    <div style={{fontSize:"24px"}}>
      Мой город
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
           <div style={{background: "#c5c5c5", width: "100%", padding: "16px", borderRadius: "18px",}}>
             <div>{item.fio}</div>
             <div>{item.description}</div>

           </div>
         </Link>
       )
      })}
    </div>
  </div>;
}
export default CityMain;
