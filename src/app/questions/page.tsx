"use client";
import "./questions.css";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function QuestionsPage() {

  const [questions, setQuestions] = useState<any[]>([]);

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const [question,setQuestion] = useState("");
  const [choice1,setChoice1] = useState("");
  const [choice2,setChoice2] = useState("");
  const [choice3,setChoice3] = useState("");
  const [choice4,setChoice4] = useState("");

  useEffect(() => {
    loadQuestions();
  }, []);

  async function loadQuestions() {
    const { data } = await supabase.from("questions").select("*");
    setQuestions(data || []);
  }

  function openEdit(q:any){

    setEditId(q.id);

    setQuestion(q.question);
    setChoice1(q.choice1);
    setChoice2(q.choice2);
    setChoice3(q.choice3);
    setChoice4(q.choice4);

    setShowModal(true);
  }

  async function saveEdit(){

    await supabase
    .from("questions")
    .update({
      question,
      choice1,
      choice2,
      choice3,
      choice4
    })
    .eq("id",editId);

    setShowModal(false);
    loadQuestions();
  }

  async function deleteQuestion(id:string){
    await supabase
    .from("questions")
    .delete()
    .eq("id",id);

    loadQuestions();
  }

  return (

    <div className="mainContainer">

      <div className="gameCard">

        <h1 className="title">📋 จัดการคำถาม</h1>

        {questions.map((q) => (

          <div key={q.id} className="questionRow">

            <div className="questionInfo">

              <div className="questionTitle">
                {q.question}
              </div>

              <div className="choicesPreview">
                <span>1️⃣ {q.choice1}</span>
                <span>2️⃣ {q.choice2}</span>
                <span>3️⃣ {q.choice3}</span>
                <span>4️⃣ {q.choice4}</span>
              </div>

            </div>

            <div className="buttonGroup">

              <button
                className="choiceButton"
                onClick={() => openEdit(q)}
              >
                แก้ไข
              </button>

              <button
                className="deleteButton"
                onClick={() => deleteQuestion(q.id)}
              >
                ลบ
              </button>

            </div>

          </div>

        ))}

        <a href="/" className="linkButton">
          ← กลับหน้าเกม
        </a>

      </div>

      {showModal && (

        <div className="modalOverlay">

          <div className="modalCard">

            <div className="modalTitle">
              แก้ไขคำถาม
            </div>

            <input
              className="inputBox"
              value={question}
              onChange={(e)=>setQuestion(e.target.value)}
              placeholder="คำถาม"
            />

            <input
              className="inputBox"
              value={choice1}
              onChange={(e)=>setChoice1(e.target.value)}
              placeholder="ตัวเลือก 1 (คำตอบ)"
            />

            <input
              className="inputBox"
              value={choice2}
              onChange={(e)=>setChoice2(e.target.value)}
              placeholder="ตัวเลือก 2"
            />

            <input
              className="inputBox"
              value={choice3}
              onChange={(e)=>setChoice3(e.target.value)}
              placeholder="ตัวเลือก 3"
            />

            <input
              className="inputBox"
              value={choice4}
              onChange={(e)=>setChoice4(e.target.value)}
              placeholder="ตัวเลือก 4"
            />

            <div className="modalButtons">

              <button
                className="startButton"
                onClick={saveEdit}
              >
                บันทึก
              </button>

              <button
                className="cancelButton"
                onClick={()=>setShowModal(false)}
              >
                ยกเลิก
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );
}