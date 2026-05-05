import { useEffect, useState } from "react";
import { api } from "./services/api";

function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api
      .get("/teste")
      .then((res) => {
        console.log(res.data); //
        setMsg(res.data.mensagem);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>DevTrack FRONT</h1>
      <h2>{msg}</h2>
    </div>
  );
}

export default App;
