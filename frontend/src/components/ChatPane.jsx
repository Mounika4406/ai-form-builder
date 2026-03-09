import { useState } from "react";
import axios from "axios";
import useFormStore from "../store/formStore";

function ChatPane(){

  const [prompt,setPrompt] = useState("");
  const [loading,setLoading] = useState(false);
  const [messages,setMessages] = useState([]);

  const {setSchema,setConversationId,conversationId} = useFormStore();

  const sendPrompt = async ()=>{

    if(!prompt.trim()) return;

    setMessages(prev=>[
      ...prev,
      {role:"user",text:prompt}
    ]);

    setLoading(true);

    try{

      const res = await axios.post(
        "http://localhost:8080/api/form/generate",
        {prompt,conversationId}
      );

      if(res.data.status==="clarification_needed"){

        setMessages(prev=>[
          ...prev,
          {
            role:"ai",
            text:"I need more information:",
            questions:res.data.questions
          }
        ]);

      }else{

        setSchema(res.data.schema);
        setConversationId(res.data.conversationId);

        setMessages(prev=>[
          ...prev,
          {role:"ai",text:"Form updated successfully."}
        ]);

      }

    }catch{

      setMessages(prev=>[
        ...prev,
        {role:"ai",text:"Error generating form"}
      ]);

    }

    setLoading(false);
    setPrompt("");

  };

  return(

    <div style={{display:"flex",flexDirection:"column",height:"100%"}}>

      {/* Header */}
      <div style={{
        padding:"18px",
        borderBottom:"1px solid #eee",
        fontWeight:"600",
        fontSize:"18px"
      }}>
        AI Form Builder
      </div>

      {/* Messages */}
      <div style={{
        flex:1,
        overflowY:"auto",
        padding:"20px"
      }}>

        {messages.map((m,i)=>(
          <div key={i} style={{
            marginBottom:"15px",
            display:"flex",
            flexDirection:"column"
          }}>

            <span style={{
              fontSize:"12px",
              color:"#888",
              marginBottom:"4px"
            }}>
              {m.role==="user"?"You":"AI"}
            </span>

            <div style={{
              background:m.role==="user"?"#2563eb":"#f3f4f6",
              color:m.role==="user"?"white":"black",
              padding:"10px 14px",
              borderRadius:"10px",
              maxWidth:"80%",
              width:"fit-content"
            }}>
              {m.text}

              {m.questions && (
                <ul style={{marginTop:"8px"}}>
                  {m.questions.map((q,j)=>(
                    <li key={j}>{q}</li>
                  ))}
                </ul>
              )}

            </div>

          </div>
        ))}

        {loading && (
          <div style={{color:"#888"}}>
            Generating form...
          </div>
        )}

      </div>

      {/* Input */}
      <div style={{
        borderTop:"1px solid #eee",
        padding:"15px",
        display:"flex",
        gap:"10px"
      }}>

        <input
          value={prompt}
          onChange={(e)=>setPrompt(e.target.value)}
          placeholder="Describe the form..."
          style={{
            flex:1,
            padding:"10px",
            borderRadius:"8px",
            border:"1px solid #ddd"
          }}
        />

        <button
          onClick={sendPrompt}
          style={{
            padding:"10px 18px",
            borderRadius:"8px",
            border:"none",
            background:"#2563eb",
            color:"white",
            cursor:"pointer"
          }}
        >
          Send
        </button>

      </div>

    </div>

  );
}

export default ChatPane;