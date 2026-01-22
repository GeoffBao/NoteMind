import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Editor from './pages/Editor';
import Blocks from './pages/Blocks';
import Logseq from './pages/Logseq';
import LogseqSplitView from './pages/LogseqSplitView';
import Whiteboard from './pages/Whiteboard';
import Graph from './pages/Graph';
import Readwise from './pages/Readwise';
import AI from './pages/AI';
import Library from './pages/Library';
import DailyReview from './pages/DailyReview';
import Board from './pages/Board';
import Journals from './pages/Journals';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/board/:id" element={<Board />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/blocks" element={<Blocks />} />
        <Route path="/notes" element={<Logseq />} />
        <Route path="/notes/split" element={<LogseqSplitView />} />
        <Route path="/whiteboard" element={<Whiteboard />} />
        <Route path="/graph" element={<Graph />} />
        <Route path="/readwise" element={<Readwise />} />
        <Route path="/ai" element={<AI />} />
        <Route path="/library" element={<Library />} />
        <Route path="/daily-review" element={<DailyReview />} />
        <Route path="/journals" element={<Journals />} />
        <Route path="/journals/daily/:date" element={<Journals />} />
      </Routes>
    </Layout>
  );
}

export default App;
