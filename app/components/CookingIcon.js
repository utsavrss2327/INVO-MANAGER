export default function CookingIcon({ size = 40, color = "#ff2e4d" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <style>
        {`
          .steam1 { animation: rise 2s infinite ease-in-out; transform-origin: bottom center; }
          .steam2 { animation: rise 2.2s infinite ease-in-out 0.4s; transform-origin: bottom center; }
          .steam3 { animation: rise 1.8s infinite ease-in-out 0.8s; transform-origin: bottom center; }
          .pot { animation: bubble 2s infinite ease-in-out; transform-origin: bottom center; }
          
          @keyframes rise {
            0% { opacity: 0; transform: translateY(15px) scale(0.8); }
            50% { opacity: 1; transform: translateY(0px) scale(1); }
            100% { opacity: 0; transform: translateY(-15px) scale(1.1); }
          }
          @keyframes bubble {
            0%, 100% { transform: scale(1) translateY(0); }
            50% { transform: scale(1.02) translateY(-2px); }
          }
        `}
      </style>
      
      {/* Steam */}
      <path className="steam1" d="M30 35 Q35 25 30 15 T35 -5" stroke={color} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0" />
      <path className="steam2" d="M50 30 Q55 20 50 10 T55 -10" stroke={color} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0" />
      <path className="steam3" d="M70 35 Q75 25 70 15 T75 -5" stroke={color} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0" />
      
      {/* Pot lid */}
      <path className="pot" d="M20 50 C20 40, 80 40, 80 50 Z" fill={color} />
      <rect className="pot" x="42" y="36" width="16" height="6" rx="3" fill={color} />
      
      {/* Pot body */}
      <path className="pot" d="M22 55 L78 55 C78 80, 70 90, 50 90 C30 90, 22 80, 22 55 Z" fill="none" stroke={color} strokeWidth="6" strokeLinejoin="round" />
      <line className="pot" x1="12" y1="60" x2="22" y2="60" stroke={color} strokeWidth="6" strokeLinecap="round" />
      <line className="pot" x1="88" y1="60" x2="78" y2="60" stroke={color} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
