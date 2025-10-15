import {Button, Card, Carousel} from "@openedx/paragon";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArrowUpRightFromSquare} from "@fortawesome/free-solid-svg-icons";

export const NewDashboard = () => {

  const cards = Array.from({ length: 9 }).map((_, i) => ({
    id: i,
    img: `https://picsum.photos/seed/${i}/360/200`,
    title: `Card ${i + 1}`,
    text: 'Some description…',
  }));
  // утилита для чанкинга по 3
  const chunk = (arr, size) =>
    arr.reduce((acc, _, i) => (i % size ? acc : [...acc, arr.slice(i, i + size)]), []);
  const groups = chunk(cards, 3);

  return (
    <div>
      <div style={{  background: "linear-gradient(to right, #2563EB, #7C3AED)", padding: "30px", borderRadius: "20px"}}>
        <div style={{display: "flex", justifyContent: "space-between"}}>
          <div >
            <p style={{fontSize: "30px", lineHeight: '30px', color: 'white'}}> Мой прогресс</p>
            <p style={{fontSize: "20px", lineHeight: '20px',color: 'white'}}>Отслеживайте свой прогресс, чтобы обучаться эффективнее</p>
          </div>
          <button style={{height: "fit-content", background: "transparent", border: '0', color: "white"}}>
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
          </button>
        </div>

        <div style={{display: "flex", overflow: "auto", gap: "20px", paddingTop: "30px"}}>
          <div style={{
            width: '100%', backgroundColor: "rgba(255, 255, 255, 0.1)",   // bg-white/10
            backdropFilter: "blur(4px)",                    // backdrop-blur-sm
            WebkitBackdropFilter: "blur(4px)",              // для Safari
            border: "1px solid rgba(255, 255, 255, 0.2)",   // border-white/20 (+задаём стиль/ширину)
            borderRadius: "12px",
            padding: '12px',             height: "200px"

          }}>
            <div style={{fontSize: "16px", color: "rgba(255,255,255,0.7)"}}>Вы прошли курс</div>
            <div style={{color: "white"}}>Beginner на</div>
          </div>

          <div style={{
            width: '100%', backgroundColor: "rgba(255, 255, 255, 0.1)",   // bg-white/10
            backdropFilter: "blur(4px)",                    // backdrop-blur-sm
            WebkitBackdropFilter: "blur(4px)",              // для Safari
            border: "1px solid rgba(255, 255, 255, 0.2)",   // border-white/20 (+задаём стиль/ширину)
            borderRadius: "12px",
            padding: '12px',
            height: "200px"

          }}>
            <div style={{fontSize: "16px", color: "rgba(255,255,255,0.7)"}}>Вы провели на платформе</div>
            <div style={{color: "white"}}>32 часа за последние 2 недели</div>
          </div>
          <div style={{
            width: '100%', backgroundColor: "rgba(255, 255, 255, 0.1)",   // bg-white/10
            backdropFilter: "blur(4px)",                    // backdrop-blur-sm
            WebkitBackdropFilter: "blur(4px)",              // для Safari
            border: "1px solid rgba(255, 255, 255, 0.2)",   // border-white/20 (+задаём стиль/ширину)
            borderRadius: "12px",
            padding: '12px',            height: "200px"


          }}>
            <div style={{fontSize: "16px", color: "rgba(255,255,255,0.7)"}}>Вы провели на платформе</div>
            <div style={{color: "white"}}>32 часа за последние 2 недели</div>
          </div>

          <div style={{
            width: '100%', backgroundColor: "rgba(255, 255, 255, 0.1)",   // bg-white/10
            backdropFilter: "blur(4px)",                    // backdrop-blur-sm
            WebkitBackdropFilter: "blur(4px)",              // для Safari
            border: "1px solid rgba(255, 255, 255, 0.2)",   // border-white/20 (+задаём стиль/ширину)
            borderRadius: "12px",
            padding: '12px',             height: "200px"


          }}>
            <div style={{fontSize: "16px", color: "rgba(255,255,255,0.7)"}}>Ваш средний балл за ответы на тесты</div>
            <div style={{color: "white"}}>8/10</div>
          </div>

        </div>

      </div>
    </div>
  )
}
