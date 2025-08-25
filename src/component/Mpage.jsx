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
  let [value,setvalue] = useState('')
  const sortTitle = () => {
    const sortedArray = [...title].sort();
    seTtitle(sortedArray);
  };
  let [Mtitle, setMtitle] = useState("");

  return (
    <div className="background">
      <div className="MC">
        <button onClick={() => setmodal(true)}>모달창 띄우기</button>
        <button onClick={sortTitle}>정렬하기</button>
      </div>
      <input onChange={(e)=>{
        setvalue(e.target.value)
      }}></input><button onClick={()=>{
        if ({value} == ""){
            alert('창을 입력해주세요')
        }
        let C = [...title]
        C.unshift(value)
        seTtitle(C)
       }}>추가하기</button>

       {modal == true ? (
        <Modal
          title={title}
          seTtitle={seTtitle}
          setmodal={setmodal}
          Mtitle={Mtitle}
        />
      ) : null}

       {title.map((t, i) => {
        return (
          <div className="title" key={i}>
            <div>{t}</div>
            <button
              onClick={() => {
                const loveCopy = [...love];
                loveCopy[i] = loveCopy[i] + 1;
                setlove(loveCopy);
              }}
            >
              따봉 {love[i]}
            </button>
            <button
              onClick={() => {
                setMtitle(title[i]);
              }}
            >
              선택하기
            </button>
            <button onClick={() => {
                let Tcopy = [...title]
                Tcopy.splice(i, 1)  // i번째 인덱스에서 1개 항목 삭제
                seTtitle(Tcopy)
            }}>삭제하기</button>
          </div>
        );
      })}
    </div>
  );
}

function Modal(props) {
  return (
    <div className="Modal">
      <div>내가 선택한 글제목:{props.Mtitle}</div>
      <h4>{props.title[0]}</h4>
      <div>{}</div>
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