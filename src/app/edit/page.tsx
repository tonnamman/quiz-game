"use client";
import "./edit.css";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function EditPage() {

  const [question, setQuestion] = useState("");
  const [choice1, setChoice1] = useState("");
  const [choice2, setChoice2] = useState("");
  const [choice3, setChoice3] = useState("");
  const [choice4, setChoice4] = useState("");

  const [questions, setQuestions] = useState<any[]>([]);

  async function loadQuestions() {
    const { data } = await supabase
      .from("questions")
      .select("*");

    setQuestions(data || []);
  }

  useEffect(() => {
    loadQuestions();
  }, []);

  async function addQuestion() {

    if (!question || !choice1 || !choice2 || !choice3 || !choice4) {
      alert("กรอกข้อมูลให้ครบ");
      return;
    }

    await supabase
      .from("questions")
      .insert([
        {
          question,
          choice1,
          choice2,
          choice3,
          choice4
        }
      ]);

    setQuestion("");
    setChoice1("");
    setChoice2("");
    setChoice3("");
    setChoice4("");

    loadQuestions();
  }

  return (
    <div className="mainContainer">

      <div className="gameCard">

        <h1 className="title">➕ เพิ่มคำถาม</h1>

        <input
          className="inputBox"
          placeholder="คำถาม"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <input
          className="inputBox"
          placeholder="ตัวเลือก 1 (คำตอบที่ถูก)"
          value={choice1}
          onChange={(e) => setChoice1(e.target.value)}
        />

        <input
          className="inputBox"
          placeholder="ตัวเลือก 2"
          value={choice2}
          onChange={(e) => setChoice2(e.target.value)}
        />

        <input
          className="inputBox"
          placeholder="ตัวเลือก 3"
          value={choice3}
          onChange={(e) => setChoice3(e.target.value)}
        />

        <input
          className="inputBox"
          placeholder="ตัวเลือก 4"
          value={choice4}
          onChange={(e) => setChoice4(e.target.value)}
        />

        <button
          className="addButton"
          onClick={addQuestion}
        >
          เพิ่มคำถาม
        </button>
    
        <a href="/" className="linkButton">
          ⬅ กลับไปหน้าเกม
        </a>

        <div className="questionList">

          <a href="/questions" className="linkButton">
            📋 ดู / แก้ไข / ลบ คำถาม
          </a>

          <p style={{opacity:0.6,fontSize:"13px"}}>
            ตอนนี้มีคำถามทั้งหมด {questions.length} ข้อ
          </p>

        </div>

      </div>

    </div>
  );
}