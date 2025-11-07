import { createContext } from "react";
import { useState } from "react";

export const ElemContext = createContext("");

export const ElemProvider = ({ children }) => {
  const [lista, setLista] = useState(["", "", "", "", "", "", "", "", ""]);
  const [lepes, setLepes] = useState(1);
  const [allapot, setAllapot] = useState("O");
  function katt(index) {
    console.log(index);
    console.log(lepes);
    /*state valtoztatas:
    1. elmentem az aktuális állapotot
    2. módosítom az elmentett változót
    3. frissítem a statet az új értékkel*/
    const sl = [...lista];
    sl[index] = lepes % 2 !== 0 ? "X" : "O";
    let sv = lepes % 2 !== 0 ? "X" : "O";
    setAllapot(sv);
    console.log("ez a sa: " + lepes + "allapot: " + allapot);
    setLepes(lepes + 1);
    console.log(lepes);
    setLista([...sl]);
    console.log(lista);
  }
  return (
    <ElemContext.Provider value={{ lista, lepes, allapot, katt }}>
      {children}
    </ElemContext.Provider>
  );
};
