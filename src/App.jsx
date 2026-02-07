import { useState } from 'react';
import {ChatbotInput} from './components/ChatbotInput'
import './App.css';
import ChatMessages from './components/ChatMessages';
 

function App(){
          const [chatMessages,setChatMessages]=useState([
            {
              message:'hello chatbot',
              sender:'profile',
              id:'id1'
            },
            {
              message:'hello how can i help u',
              sender:'robot',
              id:'id2'
            },
            {
              message:'can u get me todays date',
              sender:'profile',
              id:'id3'
            },
            {
              message:'Today  is February 4',
              sender:'robot',
              id:'id4'
            }
          ]);
          return(
            <div className="app-container">
            
              <ChatMessages
                chatMessages={chatMessages}
                setChatMessages={setChatMessages}
              />
                <ChatbotInput
                chatMessages={chatMessages}
                setChatMessages={setChatMessages}
              />
           </div>
          );
        }
     
export default App
