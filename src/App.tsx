
// import { BrowserRouter, Routes, Route, Navigate,  } from "react-router-dom";
// import Portfolio from "./pages/Home"

// const App = () => {
  
//   return (
//   //  <AuthProvider>
//        <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Navigate replace={true} to="/home"/>}/>
//         <Route path="home" element={<Portfolio />} />
//     </Routes>
      
//     </BrowserRouter>
  
//   );
// };

// export default App;



import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Kollectiv from './pages/Home';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Kollectiv />} />
        <Route path="/discover" element={<div>Page Découvrir</div>} />
        <Route path="/categories" element={<div>Page Catégories</div>} />
        <Route path="/creators" element={<div>Page Créateurs</div>} />
        <Route path="/approach" element={<div>Notre Approche</div>} />
        <Route path="/feed" element={<div>Feed</div>} />
        <Route path="/become-creator" element={<div>Devenir Créateur</div>} />
        <Route path="/login" element={<div>Connexion</div>} />
      </Routes>
    </Router>
  );
}

export default App;