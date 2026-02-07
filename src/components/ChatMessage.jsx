 
import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/profile.png';
import './ChatMessage.css';

 export function ChatMessage({message,sender}){
        return (
        <div className={
              sender==='profile'
                ? 'chat-message-user'
                :'chat-message-robot'
              }>
              {sender==='robot' && (
                <img src={RobotProfileImage} 
                 className="chat-message-profile"
                />)
              }
              <div className="chat-message-text">
                 {message}
              </div>
              {sender==='profile' && (
                <img src={UserProfileImage}
                className="chat-message-profile"
                />)
              }
            </div>
          );
        }