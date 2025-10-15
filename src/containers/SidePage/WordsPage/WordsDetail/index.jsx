import {useParams} from "react-router";

const WordsDetail = () => {
  const { id } = useParams();
  return (<div>
    <div style={{fontSize:"24px"}}>
      Детальный {id}
    </div>
  </div>);
}
export default WordsDetail;
