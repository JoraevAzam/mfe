import {useState, useRef, useEffect} from 'react';
import {Send, Mic, Sparkles, Bot, User, Copy, ThumbsUp, ThumbsDown} from 'lucide-react';
// If you still use your UI primitives, keep them; otherwise swap to native elements.
function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}
import styles from './Chat.module.scss';
import { Button} from "@openedx/paragon";


interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Здравствуйте! Я ваш AI помощник по языку и обучению. Чем могу помочь сегодня?',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({behavior: 'smooth'});
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);


  const handleSend = async () => {
    if (!inputValue.trim()) return;


    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };


    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);


    setTimeout(() => {
      const responses = [
        'Отличный вопрос! В английском языке артикль "a" используется перед словами, которые начинаются с согласного звука. Например: A cat is a good pet. При этом важно понимать, что мы ориентируемся именно на звук, а не на букву.',
        'Давайте разберем это подробнее. Для начала важно понять контекст вашего вопроса. Могли бы вы уточнить, о каком именно аспекте вы хотите узнать больше?',
        'Я помогу вам с этим! Вот несколько ключевых моментов, которые стоит запомнить:\n\n1. Практика - ключ к успеху\n2. Регулярные занятия важнее длительных\n3. Используйте изученное в реальных ситуациях\n4. Не бойтесь ошибаться',
        'Это частый вопрос среди изучающих язык. Главное правило здесь - обращать внимание на контекст использования. Если вам нужны примеры, я с радостью их предоставлю!',
      ];


      const randomResponse = responses[Math.floor(Math.random() * responses.length)];


      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: randomResponse,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };


  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.chat}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logoWrap}>
            <div className={styles.logoBox}>
              <Sparkles className={styles.logoIcon}/>
            </div>
            <div className={styles.onlineDot}/>
          </div>
          <div>
            <h2 className={styles.title}>
              ИИ Помощник
              <span className={styles.badge}>GPT-4</span>
            </h2>
            <p className={styles.subtitle}>Помощник по языку и не только</p>
          </div>
        </div>
      </div>


      {/* Messages */}
      <div className={styles.messages}>
        <div className={styles.messagesInner}>
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={cn(styles.messageRow, message.role === 'user' ? styles.user : styles.assistant)}
              style={{animationDelay: `${index * 50}ms`}}
            >{/* Avatar */}
              <div className={cn(styles.avatar, message.role === 'assistant' && styles.avatarAssistant)}>
                <div
                  className={cn(styles.avatarFallback, message.role === 'user' ? styles.avatarUserGrad : styles.avatarAiGrad)}>
                  {message.role === 'user' ? (
                    <User className={styles.avatarIcon}/>
                  ) : (
                    <Bot className={styles.avatarIcon}/>
                  )}
                </div>
              </div>


              {/* Message Content */}
              <div className={cn(styles.messageCol, message.role === 'user' && styles.messageColUser)}>
                <div
                  className={cn(styles.bubble, message.role === 'user' ? styles.userBubble : styles.assistantBubble)}>
                  <p className={styles.bubbleText}>{message.content}</p>
                </div>


                {message.role === 'assistant' && (
                  <div className={styles.actions}>
                    <Button variant="ghost" size="sm" className={styles.iconBtn}>
                      <Copy className={styles.iconSm}/>
                    </Button>
                    <Button variant="ghost" size="sm" className={styles.iconBtn}>
                      <ThumbsUp className={styles.iconSm}/>
                    </Button>
                    <Button variant="ghost" size="sm" className={styles.iconBtn}>
                      <ThumbsDown className={styles.iconSm}/>
                    </Button>
                    <span className={styles.timestamp}>
{message.timestamp.toLocaleTimeString('ru-RU', {
  hour: '2-digit',
  minute: '2-digit',
})}
</span>
                  </div>
                )}
              </div>
            </div>
          ))}


          {/* Typing Indicator */}
          {isTyping && (
            <div className={styles.messageRow}>
              <div className={cn(styles.avatar, styles.avatarAssistant)}>
                <div className={cn(styles.avatarFallback, styles.avatarAiGrad)}>
                  <Bot className={styles.avatarIcon}/>
                </div>
              </div>
              <div className={styles.typingBubble}>
                <div className={styles.typingDots}>
                  <span/>
                  <span/>
                  <span/>
                </div>
              </div>
            </div>)}


          <div ref={messagesEndRef} />
        </div>
      </div>


      {/* Input Area */}
      <div className={styles.composer}>
        <div className={styles.composerInner}>
          {/* Suggestions */}
          <div className={styles.suggestions}>
            <Button
              variant="outline"
              size="sm"
              className={styles.pillButton}
              onClick={() => setInputValue('Как правильно использовать артикли?')}
            >
              Как правильно использовать артикли?
            </Button>
            <Button
              variant="outline"
              size="sm"
              className={styles.pillButton}
              onClick={() => setInputValue('Объясни разницу между Present Simple и Present Continuous')}
            >
              Объясни времена глаголов
            </Button>
            <Button
              variant="outline"
              size="sm"
              className={styles.pillButton}
              onClick={() => setInputValue('Дай советы по изучению языка')}
            >
              Советы по изучению
            </Button>
          </div>


          {/* Input */}
          <div className={styles.inputRow}>
            <div className={styles.inputWrap}>
              <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Задайте вопрос ИИ..."
                className={styles.textarea}
                rows={1}
              />
              <Button variant="ghost" size="sm" className={styles.micBtn}>
                <Mic className={styles.iconMd} />
              </Button>
            </div>
            <Button onClick={handleSend} disabled={!inputValue.trim() || isTyping} className={styles.sendBtn}>
              <Send className={styles.iconLg} />
            </Button>
          </div>


          <p className={styles.disclaimer}>ИИ может совершать ошибки. Проверяйте важную информацию.</p>
        </div>
      </div>
    </div>
  );
}
