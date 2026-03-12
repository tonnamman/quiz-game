"use client";
import "./game.css";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function GamePage() {

  const [questions, setQuestions] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [showResult,setShowResult] = useState(false);

  useEffect(() => {
    loadQuestions();
  }, []);

  async function loadQuestions() {

    const { data } = await supabase
      .from("questions")
      .select("*");

    if (!data) return;

    const shuffled = [...data].sort(()=>Math.random()-0.5);

    const selected = shuffled.slice(0,10);

    setQuestions(selected);
  }

  function startGame(){

    if(questions.length === 0){
      alert("ยังไม่มีคำถาม กรุณาเพิ่มคำถามก่อน");
      return;
    }

    setScore(0);
    setCurrent(0);
    setStarted(true);
  }

  function answer(choice:string){

    const q = questions[current];

    if(!q) return;

    let newScore = score;

    if(choice === q.choice1){
      newScore = score + 1;
      setScore(newScore);
    }

    if(current + 1 >= questions.length){
      setShowResult(true);
      return;
    }

    setCurrent(prev => prev + 1);
  }

  function restartGame(){

    const shuffled = [...questions].sort(()=>Math.random()-0.5);
    const selected = shuffled.slice(0,10);

    setQuestions(selected);
    setScore(0);
    setCurrent(0);
    setShowResult(false);
    setStarted(true);
  }

  if(!started){
    return(
      <div className="mainContainer">

        <div className="gameCard">

          <h1 className="title">🎮 เกมตอบคำถาม</h1>

          <p className="subtitle">ทดสอบความรู้ของคุณ</p>

          <button
            className="startButton"
            onClick={startGame}
          >
            เริ่มเกม
          </button>

          <a href="/edit" className="linkButton">
            ➕ เพิ่มคำถาม
          </a>

        </div>

      </div>
    );
  }

  const q = questions[current];

  if(!q) return null;

  const choices = [q.choice1,q.choice2,q.choice3,q.choice4]
  .sort(()=>Math.random()-0.5);

  return(

    <div className="mainContainer">

      <div className="gameCard">

        <div className="progress">
          ข้อ {current+1} / {questions.length}
        </div>

        <h2 className="question">
          {q.question}
        </h2>

        <div className="choiceGrid">

          {choices.map((c,i)=>(
            <button
              key={i}
              className="choiceButton"
              onClick={()=>answer(c)}
            >
              {c}
            </button>
          ))}

        </div>

      </div>

      {showResult && (

        <div className="modalOverlay">

          <div className="modalCard">

            <h2 className="modalTitle">
              🎉 จบเกม
            </h2>

            <p style={{fontSize:"22px",marginBottom:"20px"}}>
              คุณตอบถูก {score} / {questions.length}
            </p>

            <div className="modalButtons">

              <button
                className="startButton"
                onClick={restartGame}
              >
                🔄 เล่นใหม่
              </button>

              <button
                className="cancelButton"
                onClick={()=>location.reload()}
              >
                🏠 หน้าแรก
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}