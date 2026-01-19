import { useState } from "react";
import   }
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function App() {
  const [perfilAtivo, setPerfilAtivo] = useState(false);
  const [energia, setEnergia] = useState<number>(70);
  const [plano, setPlano] = useState<string[]>([]);

  function gerarPlanoIA() {
    if (energia >= 70) {
      setPlano([
        "🚀 Projeto profissional (1h)",
        "📚 Estudo estratégico (45 min)",
        "💪 Exercício físico",
        "🧠 Meditação curta"
      ]);
    } else {
      setPlano([
        "📖 Leitura leve",
        "🚶 Caminhada",
        "🧘 Descanso consciente",
        "📓 Planejamento simples"
      ]);
    }
  }

  const dadosSemana = [
    { dia: "Seg", foco: 60, saude: 40 },
    { dia: "Ter", foco: 70, saude: 50 },
    { dia: "Qua", foco: 80, saude: 60 },
    { dia: "Qui", foco: 65, saude: 55 },
    { dia: "Sex", foco: 85, saude: 70 }
  ];

  if (!perfilAtivo) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Cadastro Inicial</h2>
        <p>Ative seu assistente inteligente de tempo.</p>
        <button onClick={() => setPerfilAtivo(true)}>
          Ativar Assistente
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Assistente de Tempo Inteligente</h1>

      <p>Energia diária: {energia}%</p>
      <input
        type="range"
        min={0}
        max={100}
        value={energia}
        onChange={(e) => setEnergia(Number(e.target.value))}
      />

      <button onClick={gerarPlanoIA}>
        Gerar / Reorganizar Plano com IA
      </button>

      <ul>
        {plano.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>Balanço semanal</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={dadosSemana}>
          <XAxis dataKey="dia" />
          <YAxis />
          <Tooltip />
          <Line dataKey="foco" />
          <Line dataKey="saude" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
export default App;



