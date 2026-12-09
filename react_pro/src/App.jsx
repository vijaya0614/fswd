
import ChatType from '../components/ChatType';
import ChatMessage from '../components/ChatMessage';
const App=()=> {
   const chatMessage=[
      { message:"Hii ",sender:"user"},
       { message:"Hello how may i help u ? ",sender:"bot"},
        { message:"I want to know today's date. ",sender:"user"},
         { message:"its 08-12-2026 ",sender:"bot"},
          { message:"Thank you ",sender:"user"},
           { message:"you're welcome  ",sender:"user"}
   ];
   return (<> <ChatType/> {
   chatMessage.map((chat)=> {
      return (<div> <ChatMessage message={chat.message} sender={chat.sender}  /></div>)
   })}
   </>
   
 ) }
export default App;