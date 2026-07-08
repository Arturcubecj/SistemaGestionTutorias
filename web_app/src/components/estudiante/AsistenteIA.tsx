"use client";

import { useEffect, useRef, useState } from "react";

import {
  enviarMensajeIA,
  obtenerHistorialChats,
  obtenerMensajesChat
} from "../../lib/api";


type ChatMessage = {
  role: "user" | "bot";
  text: string;
};


type ChatSession = {
  id: number;
  title: string;
  messages: ChatMessage[];
};



export default function AsistenteIA() {


  const [mensaje, setMensaje] = useState("");

  const [chat, setChat] = useState<ChatMessage[]>([]);

  const [chats, setChats] = useState<ChatSession[]>([]);

  const [chatActivo, setChatActivo] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);


  const chatEndRef = useRef<HTMLDivElement | null>(null);



  // =====================================================
  // CARGAR HISTORIAL AL ABRIR EL CHATBOT
  // =====================================================

  useEffect(() => {

    cargarChats();

  }, []);



  const cargarChats = async () => {

    try {


      const perfil = JSON.parse(
        localStorage.getItem("perfil_academico") || "null"
      );


      if (!perfil?.est_id) {

        console.log(
          "No existe estudiante en sesión"
        );

        return;

      }



      const res = await obtenerHistorialChats(
        perfil.est_id
      );



      if(res.result){


        const lista:ChatSession[] =
          res.data.map((item:any)=>({

            id:item.chat_id,

            title:item.chat_titulo,

            messages:[]

          }));


        setChats(lista);


      }



    }catch(error){

      console.error(
        "Error cargando historial:",
        error
      );

    }

  };




  // =====================================================
  // SCROLL AUTOMÁTICO
  // =====================================================

  const scrollToBottom = () => {

    chatEndRef.current?.scrollIntoView({
      behavior:"smooth"
    });

  };


  useEffect(()=>{

    scrollToBottom();

  },[chat,loading]);




  // =====================================================
  // ENVIAR MENSAJE
  // =====================================================


  const enviar = async()=>{


    if(!mensaje.trim())
      return;



    const pregunta = mensaje;



    const nuevoMensaje:ChatMessage = {

      role:"user",

      text:pregunta

    };



    const chatActualizado=[

      ...chat,

      nuevoMensaje

    ];



    setChat(chatActualizado);

    setMensaje("");

    setLoading(true);



    try{


      const res = await enviarMensajeIA(

        pregunta,

        chatActivo

      );



      const respuestaBot =

        res?.data?.reply ||

        res?.data?.response ||

        (typeof res?.data === "string"
          ? res.data
          : null
        ) ||

        res?.message ||

        "Sin respuesta";




      const finalChat=[

        ...chatActualizado,

        {

          role:"bot" as const,

          text:respuestaBot

        }

      ];



      setChat(finalChat);



      if(chatActivo !== null){


        setChats(prev=>

          prev.map(c=>

            c.id===chatActivo

            ?

            {

              ...c,

              messages:finalChat

            }

            :

            c

          )

        );


      }



    }catch(error){


      setChat([

        ...chatActualizado,

        {

          role:"bot",

          text:
          "Error al conectar con el asistente IA"

        }

      ]);



    }finally{


      setLoading(false);


    }


  };





  // =====================================================
  // ABRIR CHAT DESDE LA BD
  // =====================================================


  const abrirChat = async(chatId:number)=>{


    try{


      const res =
        await obtenerMensajesChat(chatId);



      if(res.result){



        const mensajes:ChatMessage[] =

          res.data.map((m:any)=>({


            role:

              m.mensaje_rol === "user"

              ?

              "user"

              :

              "bot",



            text:m.mensaje_contenido


          }));



        setChat(mensajes);



        setChatActivo(chatId);



      }



    }catch(error){


      console.error(
        "Error obteniendo mensajes",
        error
      );


    }


  };





  // =====================================================
  // NUEVO CHAT
  // =====================================================


  const nuevoChat=()=>{


    setChat([]);

    setChatActivo(null);


  };





  return (

    <div className="chatbot-ia-layout">



      {/* SIDEBAR */}

      <aside className="chatbot-ia-sidebar">


        <button

          className="chatbot-ia-new-chat"

          onClick={nuevoChat}

        >

          + Nuevo chat


        </button>




        <div className="chatbot-ia-chat-list">


          {
          chats.length===0 &&

          (

            <p
              style={{
                fontSize:12,
                opacity:0.6
              }}
            >

              No hay conversaciones

            </p>

          )

          }




          {
          chats.map(c=>(


            <div

              key={c.id}

              className={

                `chatbot-ia-chat-item

                ${chatActivo===c.id

                ?

                "active"

                :

                ""

                }`

              }


              onClick={()=>abrirChat(c.id)}

            >

              {c.title}


            </div>


          ))

          }



        </div>



      </aside>





      {/* CHAT PRINCIPAL */}



      <main className="chatbot-ia-main">



        <div className="chatbot-ia-header">


          <h2>

            🤖 Asistente IA

          </h2>



          <p>

            Resuelve dudas académicas en tiempo real

          </p>


        </div>





        <div className="chatbot-ia-chat-box">



          {
          chat.length===0 &&

          (

          <div className="chatbot-ia-empty">

            Escribe una pregunta para comenzar...

          </div>

          )

          }




          {
          chat.map((m,i)=>(


            <div

              key={i}

              className={
                `chatbot-ia-message ${m.role}`
              }

            >


              <div

                className="chatbot-ia-bubble"

                style={{
                  whiteSpace:"pre-line"
                }}

              >

                {m.text}


              </div>


            </div>


          ))

          }





          {
          loading &&

          (

          <div className="chatbot-ia-message bot">


            <div className="chatbot-ia-bubble typing">

              Escribiendo...

            </div>


          </div>

          )

          }



          <div ref={chatEndRef}/>


        </div>





        <div className="chatbot-ia-input-container">



          <input


            value={mensaje}


            onChange={
              e=>setMensaje(e.target.value)
            }


            placeholder="Escribe tu pregunta..."


            onKeyDown={
              e=>
              e.key==="Enter" && enviar()
            }


          />




          <button

            onClick={enviar}

            disabled={loading}

          >

            {
            loading
            ?
            "..."
            :
            "Enviar"
            }


          </button>




        </div>




      </main>



    </div>

  );

}