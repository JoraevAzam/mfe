import {useParams} from "react-router";

const PlusDetail = () => {
  const { id } = useParams();
  return (<div>
    <div style={{fontSize:"24px"}}>
      Детальный {id}
    </div>
  </div>);
}
export default PlusDetail;
