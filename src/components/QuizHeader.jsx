import { useContext } from "react";
import PokeContext from "../context/PokeContext";

export default function QuizHeader() {

  const { questions } = useContext(PokeContext)

  return (
    <header className="flex w-full flex-col gap-2.5">
      <div className="flex items-center justify-between font-mono text-xs tracking-[0.18em] text-[#FFFDF9] sm:text-sm">
        <span>QUESTION {questions} / 10</span>
        <span className="text-[#FFE4E6]/80">{questions * 10}%</span>
      </div>
     
    </header>
  );
}
