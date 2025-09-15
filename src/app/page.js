import { useState } from "react";

export default function Home() {
// 1 - vermelho; 2 - amarelo; 3 - verde
  const[corAtiva, setCorAtiva] = useState(1); 

  // função parecida com o for
  const trocarCor = () =>[
    setCorAtiva((corAtiva % 3) + 1) 
  ]

  const corVermelha = corAtiva === 1 ? "active": "inactive";
  const corAmarela  = corAtiva === 2 ? "active": "inactive";
  const corVerde    = corAtiva === 3 ? "active": "inactive";

  return (
   <div>
      <button onClick={trocarCor}>
        Trocar Cor
      </button>

      
   </div>
  );
}
