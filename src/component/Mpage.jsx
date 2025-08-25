import { useState } from "react";
import "./Mpage.css";

function MPage() {
  const [title, seTtitle] = useState([
    "남자 코디 추천",
    "금정구 동현로 3-1",
    "judi",
  ]);
  const [love, setlove] = useState([0, 0, 0]);
  const [modal, setmodal] = useState(false);
  const sortTitle = () => {
    const sortedArray = [...title].sort();
    seTtitle(sortedArray);
  };

  return (
    <div className="background">
      <div className="MC">
        <button onClick={() => setmodal(true)}>모달창 띄우기</button>
        <button onClick={sortTitle}>정렬하기</button>
      </div>

      {modal == true ? (
        <Modal title={title} seTtitle={seTtitle} setmodal={setmodal} />
      ) : null}

      {title.map((t, i) => {
        return (
          <div className="title" key={i}>
            {t}
            <button
              onClick={() => {
                const loveCopy = [...love];
                loveCopy[i] = loveCopy[i] + 1;
                setlove(loveCopy);
              }}
            >
              따봉 {love[i]}
            </button>
          </div>
        );
      })}
    </div>
  );
}

function Modal(props) {
  return (
    <div className="Modal">
      <h4>{props.title[0]}</h4>
      <div>키: 173</div>
      <div>몸무게: ???</div>
      <button onClick={() => props.setmodal(false)}>닫기</button>
      <button
        onClick={() => {
          const titleCopy = [...props.title];
          titleCopy[0] = "여자코디추천";
          props.seTtitle(titleCopy);
        }}
      >
        글수정
      </button>
    </div>
  );
}

export default MPage;
