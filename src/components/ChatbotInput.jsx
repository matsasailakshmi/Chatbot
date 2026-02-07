import { useState} from 'react';
import {Chatbot} from 'supersimpledev';
import  './ChatbotInput.css'
export function ChatbotInput({chatMessages,setChatMessages})
        {
          const[inputText,setInputText]=useState('');
          function saveInputText(event)
          {
            setInputText(event.target.value);
          }
           function sendMessage()
          {
            const newChatMessage=[
              ...chatMessages,
              {
                message:inputText,
                sender:'profile',
                id:crypto.randomUUID()
              }
            ]
            setChatMessages(newChatMessage)

            const response=Chatbot.getResponse(inputText);
            setChatMessages([
              ...newChatMessage,
              {
                message:response,
                sender:'robot',
                id:crypto.randomUUID()
              }
            ])
            setInputText('')
          }
        
          return(
            <div className="chat-input-container">
              <input 
                placeholder="Sent a message to chatbot" 
                size="30"
                onChange={saveInputText}
                value={inputText}
                className="chat-input"
              />
              <button 
              onClick={sendMessage}
              className="send-button"
              >send</button>
            </div>
          );
        }