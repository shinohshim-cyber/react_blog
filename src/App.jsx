import { useState } from 'react'
import './App.css'

import Modal from './components/Modal';

//  컴포넌트(Component)의 단위
//  컴포넌트의 이름은 항상 대문자 싲가
function App() {
  //  자바스크립트 영역
  //  아래에 있는 html 에서 사용할 변수를 선언, 함수 생성
  //  html 내부에서 변경이 일어나는 모든 변수는 state로 선언한다.
  //  state로 선언한 변수는 항상 setter로 수정한다.
  //  const [title, setTitle] = useState('남자 코트 추천');
  //  title = '여자코드추천' -> 안쓴다.
  //  setTitle('여자코드추천') -> 이런 식으로만 수정된다.
  const [title, setTitle] = useState([
    '남자 코트 추천',
    '수원 갈비 맛집',
    '리액트 학습'
  ]);

  const [createDates, setCreateDates] = useState([
    '2026-05-01',
    '2026-05-10',
    '2026-05-19'
  ]);

  const [details, setDetails] = useState([
    '버버리가 좋아요',
    '가보정이 짱이에요',
    '오늘부터 시작했어요'
  ]);

  const [likes, setLikes] = useState([0, 0, 0]);

  //  모달 창을 보여줄지를 여부를 결정하는 상태값을 정의
  const [modal, setModal] = useState(false);

  //  현재 눌린 배열의 인덱스를 저장하는 스테이트
  const [currentIndex, setCurrentIndex] = useState(0);

  //  함수도 선언
  function addLikes(index){
    //  배열의 값을 수정하는 방법
    //  1. 배열을 복사한다.
    const newLikes = [...likes];
    //  2. 복사한 배열을 수정한다.
    newLikes[index]++
    //  3. setState를 이용해서 원본에 넣어준다.
    setLikes(newLikes)
  }

  function deletePost(index) {
    //  필터를 이용해서 배열 삭제하기
    const newTitle = title.filter((_, i) => i != index);
    const newDates = createDates.filter((_, i) => i != index);
    const newDetails = details.filter((_, i) => i != index);
    const newLikes = likes.filter((_, i) => i != index);
    //  각 state에 할당
    setTitle(newTitle)
    setCreateDates(newDates)
    setDetails(newDetails)
    setLikes(newLikes)
  }

  //  새글입력에 필요한 스테이트
  const [inputValue, setInputValue] = useState('');
  const [inputDetail, setInputDetail] = useState('');

  //  새글 입력하는 함수
  function addPost(){
      if(inputValue.trim() === ''){
        alert('글 제목을 입력하세요')
        return
      }
      if(inputDetail.trim() === ''){
        alert('글 내용을 입력하세요')
        return;
      }
      const newTitles = [inputValue, ...title];
      setTitle(newTitles)
      //  prev 는 스테이트가 갖고 있는 바로 이전 값
      //  약식 날짜 표현 yyyy-MM-dd : Sweden 나라 표기법
      setCreateDates(prev => [
          new Date().toLocaleDateString('sv-SE'), ...prev
      ])
      setDetails(prev => [inputDetail, ...prev])
      const newLikes = [0, ...likes]
      setLikes(newLikes)
      //  입력창 초기화
      setInputValue('')
      setInputDetail('')
  }
  return (
    //  App 컴포넌트를 호출할 때 돌려줄 html 내용
    //  return 문 안에는 무조건 태그 하나로 전체를 감싸야 한다.
    //  html에서 css 접근자로 .. class -> className    
    <>
      <div className='App'>
        <div className="balack-bg">
          리액트로 만들어보는 블로그
        </div>
        <br/>
        <label htmlFor="">글 제목</label>
        <input onChange={(event)=>{
          setInputValue(event.target.value)        
          }}
          value={inputValue}
          type="text"
          placeholder='글 제목을 입력하세요'
        />
        <label htmlFor="">상세내용</label>
        <input onChange={(event)=>{
          setInputDetail(event.target.value)        
          }}
          value={inputDetail}
          type="text"
          placeholder='글 상세 내용을 입력하세요'
        />       
        <button onClick={()=>{addPost()}}>등록하기</button>
        <br/>
        <div className="list">          
          {title.map(function(t, index){
            return(
              <div key={index}>
                <h4 
                  onClick={(e)=>{
                    e.stopPropagation();  //  이벤트 버블링 방지
                    //  1. 현재 선택된 타이틀의 인덱스와 현재 인덱스가 다르면
                    //  modal = true
                    if(currentIndex != index) {
                      setModal(true)
                    } else {
                      setModal(!modal)
                    }
                    // 현재 선택한 색인을 currentIndex에 넣는다.
                    setCurrentIndex(index)
                }}>{t} <span onClick={()=>
                addLikes(index)}>👍</span>{likes[index]}
                &nbsp; &nbsp;
                <span onClick={(e)=>{
                  e.stopPropagation();
                  deletePost(index)
                }}>🗑</span>
                </h4>
                <p>{createDates[index]}</p>
              </div> 
            );
          })} 
        </div>
        {/* Modal 에 값 전달하기 */}
          {modal ? 
            <Modal 
              title={title}
              createDates={createDates}
              details={details}
              currentIndex={currentIndex}
            />
          : null}
      </div>
    </>  
  );
}

export default App
