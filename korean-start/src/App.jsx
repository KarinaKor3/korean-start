import { Navigate, Route, Routes } from "react-router-dom";
import { TopNav } from "./components/TopNav";
import { DashboardPage } from "./pages/DashboardPage";
import { FlashcardsPage } from "./pages/FlashcardsPage";
import { LessonPage } from "./pages/LessonPage";
import { ReadingLessonDetailPage } from "./pages/ReadingLessonDetailPage";
import { VocabularyPage } from "./pages/VocabularyPage";
import { GrammarPage } from "./pages/GrammarPage";
import { GrammarTopicPage } from "./pages/GrammarTopicPage";

function App() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[600px] px-4 py-4">
      <TopNav />
      <main className="pb-6">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/flashcards/:categoryId" element={<FlashcardsPage />} />
          <Route path="/reading" element={<LessonPage />} />
          <Route path="/reading/:lessonId" element={<ReadingLessonDetailPage />} />
          <Route path="/dictionary" element={<VocabularyPage />} />
          <Route path="/grammar" element={<GrammarPage />} />
          <Route path="/grammar/:topicId" element={<GrammarTopicPage />} />
          <Route path="/lesson" element={<Navigate to="/reading" replace />} />
          <Route path="/vocabulary" element={<Navigate to="/dictionary" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
