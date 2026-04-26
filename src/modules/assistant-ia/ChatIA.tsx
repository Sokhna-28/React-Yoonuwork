import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './assistant-ia.scss';

type Message = {
  id: number;
  texte: string;
  expediteur: 'bot' | 'user';
};

const reponses: { [key: string]: string } = {
  'bonjour': 'Bonjour ! Je suis SunuBot, votre assistant YoonuWork. Comment puis-je vous aider ?',
  'salut': 'Salut ! Je suis SunuBot. Que puis-je faire pour vous aujourd\'hui ?',
  'cv': 'Pour améliorer votre CV, je vous conseille de : \n• Mettre en avant vos compétences clés\n• Ajouter vos expériences récentes\n• Inclure une photo professionnelle\n• Mentionner vos formations et certifications',
  'emploi': 'Pour trouver un emploi sur YoonuWork :\n• Allez dans "Trouver un travail immédiat"\n• Consultez les missions près de chez vous\n• Postulez directement depuis l\'application',
  'mission': 'Vous pouvez trouver des missions dans la section "Trouver un travail immédiat". Les missions sont triées par distance et adaptées à vos compétences.',
  'formation': 'YoonuWork propose des formations courtes dans plusieurs domaines :\n• Français Professionnel\n• WhatsApp Business\n• Menuiserie\n• Couture\n• Et bien plus encore !',
  'entretien': 'Pour préparer votre entretien :\n• Renseignez-vous sur l\'entreprise\n• Préparez vos réponses aux questions classiques\n• Soignez votre tenue\n• Arrivez à l\'heure\n• Posez des questions à la fin',
  'competence': 'Pour valoriser vos compétences :\n• Complétez votre profil sur YoonuWork\n• Obtenez des badges de certification\n• Suivez les formations recommandées\n• Ajoutez vos expériences passées',
  'profil': 'Pour améliorer votre profil :\n• Ajoutez une photo professionnelle\n• Remplissez toutes les sections\n• Obtenez des certifications\n• Demandez des recommandations',
  'aide': 'Je peux vous aider avec :\n• Trouver un emploi\n• Améliorer votre CV\n• Préparer un entretien\n• Trouver des formations\n• Valoriser vos compétences',
  'merci': 'Avec plaisir ! N\'hésitez pas si vous avez d\'autres questions. Je suis là pour vous aider 😊',
  'aurevoir': 'Au revoir ! Bonne chance dans votre recherche d\'emploi. YoonuWork est là pour vous 👋',
};

const getReponse = (message: string): string => {
  const msg = message.toLowerCase();
  for (const cle in reponses) {
    if (msg.includes(cle)) {
      return reponses[cle];
    }
  }
  return 'Je ne suis pas sûr de comprendre votre question. Vous pouvez me poser des questions sur :\n• La recherche d\'emploi\n• Votre CV\n• Les formations\n• La préparation d\'entretien\n• Vos compétences';
};

const messagesInitiaux: Message[] = [
  {
    id: 1,
    texte: 'Bonjour et bienvenue sur YoonuWork ! 👋 Je suis SunuBot, votre assistant personnel. Comment puis-je vous aider aujourd\'hui ?',
    expediteur: 'bot',
  },
];

const ChatIA = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>(messagesInitiaux);
  const [saisie, setSaisie] = useState('');
  const [enChargement, setEnChargement] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const envoyerMessage = () => {
    if (!saisie.trim() || enChargement) return;

    const messageUser: Message = {
      id: messages.length + 1,
      texte: saisie,
      expediteur: 'user',
    };

    setMessages(prev => [...prev, messageUser]);
    setSaisie('');
    setEnChargement(true);

    setTimeout(() => {
      const reponseBot: Message = {
        id: messages.length + 2,
        texte: getReponse(saisie),
        expediteur: 'bot',
      };
      setMessages(prev => [...prev, reponseBot]);
      setEnChargement(false);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') envoyerMessage();
  };

  return (
    <div className="chat-container">

      {/* Header */}
      <div className="ia-header">
        <button
          onClick={() => navigate('/ia')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', marginRight: '8px' }}
        >
          ←
        </button>
        <div className="ia-logo-icon">
          <svg width="24" height="24" viewBox="0 0 60 60" fill="none">
            <circle cx="30" cy="30" r="28" fill="#1b2b6b"/>
            <circle cx="22" cy="26" r="5" fill="white"/>
            <circle cx="38" cy="26" r="5" fill="white"/>
            <circle cx="22" cy="26" r="2.5" fill="#00BFFF"/>
            <circle cx="38" cy="26" r="2.5" fill="#00BFFF"/>
            <path d="M20 38 Q30 44 40 38" stroke="#F5A623" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          </svg>
        </div>
        <span className="ia-app-name">SunuBot</span>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-message-wrapper ${msg.expediteur}`}>
            {msg.expediteur === 'bot' && (
              <div className="chat-avatar">
                <svg width="28" height="28" viewBox="0 0 60 60" fill="none">
                  <circle cx="30" cy="30" r="28" fill="#1b2b6b"/>
                  <circle cx="22" cy="26" r="5" fill="white"/>
                  <circle cx="38" cy="26" r="5" fill="white"/>
                  <circle cx="22" cy="26" r="2.5" fill="#00BFFF"/>
                  <circle cx="38" cy="26" r="2.5" fill="#00BFFF"/>
                  <path d="M20 38 Q30 44 40 38" stroke="#F5A623" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                </svg>
                <span className="chat-avatar-nom">SunuBot</span>
              </div>
            )}
            <div className={`chat-bulle ${msg.expediteur}`}>
              {msg.texte.split('\n').map((ligne, i) => (
                <span key={i}>{ligne}<br /></span>
              ))}
            </div>
          </div>
        ))}

        {/* Indicateur chargement */}
        {enChargement && (
          <div className="chat-message-wrapper bot">
            <div className="chat-avatar">
              <svg width="28" height="28" viewBox="0 0 60 60" fill="none">
                <circle cx="30" cy="30" r="28" fill="#1b2b6b"/>
                <circle cx="22" cy="26" r="5" fill="white"/>
                <circle cx="38" cy="26" r="5" fill="white"/>
                <circle cx="22" cy="26" r="2.5" fill="#00BFFF"/>
                <circle cx="38" cy="26" r="2.5" fill="#00BFFF"/>
                <path d="M20 38 Q30 44 40 38" stroke="#F5A623" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              </svg>
              <span className="chat-avatar-nom">SunuBot</span>
            </div>
            <div className="chat-bulle bot chat-loading">
              <span>●</span><span>●</span><span>●</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Suggestions rapides */}
      <div className="chat-suggestions">
        {['CV', 'Emploi', 'Formation', 'Entretien'].map((sugg) => (
          <button
            key={sugg}
            className="chat-suggestion-btn"
            onClick={() => {
              setSaisie(sugg);
              setTimeout(() => envoyerMessage(), 100);
            }}
          >
            {sugg}
          </button>
        ))}
      </div>

      {/* Barre saisie */}
      <div className="chat-input-bar">
        <input
          type="text"
          placeholder="Posez votre question..."
          value={saisie}
          onChange={(e) => setSaisie(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="chat-input-send" onClick={envoyerMessage}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M3 12 L21 12 M14 5 L21 12 L14 19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

    </div>
  );
};

export default ChatIA;