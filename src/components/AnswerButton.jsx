import { useContext } from "react";
import PokeContext from "../context/PokeContext";

export default function AnswerButton({ label }) {

  const { pokemon, dispatch } = useContext(PokeContext)

  const checkAnswer = (name) => {
    if (pokemon.name === name.toLowerCase()) {
      dispatch({
        type: "INCREASE_SCORE"
      })
    } else {
      dispatch({
        type: "DECREASE_LIFE"
      })
    }

  }



  return (
    <button
      onClick={() => checkAnswer(label)}
      type="button"
      className="flex h-12 w-full cursor-pointer items-center justify-center rounded-lg border border-[#F8FAFC]/35 bg-[#1D2128] px-4 font-mono text-sm tracking-wider text-[#F8FAFC] transition-[transform,background-color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#38BDF8] hover:bg-[#272D37] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70 focus-visible:outline-none sm:h-13 sm:text-base"
    >
      {label}
    </button>
  );
}
