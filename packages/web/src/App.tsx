import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Editor from './pages/Editor';
import Blocks from './pages/Blocks';
import Whiteboard from './pages/Whiteboard';
import Graph from './pages/Graph';
import Readwise from './pages/Readwise';
import AI from './pages/AI';
import Inbox from './pages/Inbox';
import Recall from './pages/Recall';
import Board from './pages/Board';
import Journal from './pages/Journal';
import Tasks from './pages/Tasks';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/board/:id" element={<Board />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/blocks" element={<Blocks />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/journal/daily/:date" element={<Journal />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/whiteboard" element={<Whiteboard />} />
        <Route path="/graph" element={<Graph />} />
        <Route path="/readwise" element={<Readwise />} />
        <Route path="/ai" element={<AI />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/recall" element={<Recall />} />
      </Routes>
    </Layout>
  );
}

export default App;
