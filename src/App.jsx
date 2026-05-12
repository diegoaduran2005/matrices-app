import { useState } from "react";

export default function App() {

  const [matriz, setMatriz] = useState([
    [3,1,1,1,96],
    [1,4,1,1,128],
    [1,1,5,1,200],
    [1,1,1,6,300]
  ]);

  const [resultado, setResultado] = useState([]);

  const cambiarValor = (fila, columna, valor) => {

    const nueva = [...matriz];

    nueva[fila][columna] = Number(valor);

    setMatriz(nueva);

  };

  const resolverSistema = () => {

    const M = matriz.map(fila => [...fila]);

    const n = 4;

    for(let i = 0; i < n; i++){

      let pivote = M[i][i];

      for(let j = 0; j <= n; j++){

        M[i][j] = M[i][j] / pivote;

      }

      for(let k = 0; k < n; k++){

        if(k !== i){

          let factor = M[k][i];

          for(let j = 0; j <= n; j++){

            M[k][j] =
            M[k][j] - factor * M[i][j];

          }

        }

      }

    }

    const soluciones = M.map(fila => fila[n]);

    setResultado(soluciones);

  };

  return (

    <div style={{
      background:"#0f172a",
      minHeight:"100vh",
      color:"white",
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      padding:"40px",
      fontFamily:"Arial"
    }}>

      <h1>
        Sistema de Matrices 4x4
      </h1>

      <p>
        Método de Gauss-Jordan
      </p>

      <div
        style={{
          display:"grid",
          gridTemplateColumns:"repeat(5,80px)",
          gap:"10px",
          marginTop:"30px"
        }}
      >

        {matriz.map((fila, i) =>

          fila.map((valor, j) => (

            <input
              key={i + "-" + j}
              type="number"
              value={valor}
              onChange={(e) =>
                cambiarValor(i,j,e.target.value)
              }

              style={{
                padding:"10px",
                textAlign:"center",
                fontSize:"18px",
                borderRadius:"10px",
                border:"none"
              }}
            />

          ))

        )}

      </div>

      <button
        onClick={resolverSistema}

        style={{
          marginTop:"30px",
          padding:"15px 30px",
          border:"none",
          borderRadius:"10px",
          background:"#2563eb",
          color:"white",
          fontSize:"18px",
          cursor:"pointer"
        }}
      >

        Resolver Sistema

      </button>

      {resultado.length > 0 && (

        <div
          style={{
            marginTop:"40px",
            background:"#1e293b",
            padding:"30px",
            borderRadius:"20px"
          }}
        >

          <h2>Resultados</h2>

          <p>x1 = {resultado[0].toFixed(2)}</p>
          <p>x2 = {resultado[1].toFixed(2)}</p>
          <p>x3 = {resultado[2].toFixed(2)}</p>
          <p>x4 = {resultado[3].toFixed(2)}</p>

        </div>

      )}

    </div>

  );

}