import { useEffect } from "react";
import "./App.css";
import { AppRouter } from "./router/AppRouter";
import { whoami } from "./utils";
import { userStore } from "./store/user";
import { useAtom } from "jotai";

// import { useMqttState } from './hooks/mqtt-react-hooks';


function App() {

    const [user, setUser] = useAtom(userStore);
    // const { connectionStatus } = useMqttState();

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const res = await whoami();
                setUser(res);
            } catch (error) {
                console.error("Failed to fetch user data", error);
            }
        };

        fetchUserData();
    }, []);


  return (
    <>
      {/* <h1>{`Status: ${connectionStatus}`}</h1> */}
      {/* <div>User: {user ? JSON.stringify(user) : 'Loading...'}</div> */}
      {/* {user?.is_admin ? (<div>YOU ARE AN ADMIN</div>) : (<div>YOU ARE NOT AN ADMIN</div>) }
      <h1>MY APP</h1> */}
      {/* <div>
        <button onClick={() => navigateTo("")}>Home</button>
        <button onClick={() => navigateTo("comparador")}>Comparador</button>
        <button onClick={() => navigateTo("grid")}>Grid</button>
      </div>

      <NavBar tabs={[
        { label: 'Resultados Globais', path: '' },
        { label: 'Reservas', path: 'comparador' },
        { label: 'Comparador', path: 'grid' },
      ]} /> */}
      
      <AppRouter />
    </>
  );
}

export default App;
