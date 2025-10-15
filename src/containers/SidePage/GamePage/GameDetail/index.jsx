import {useParams} from "react-router";

const GameDetail = () => {
  const { id } = useParams();
  return (<div>
    <div style={{fontSize:"24px"}}>
      Детальный {id}
    </div>
  </div>);
}
export default GameDetail;
