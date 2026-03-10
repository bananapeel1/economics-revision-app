import { useState, useEffect } from 'react';
import { sections, units } from './data/sections';
import Sidebar from './components/Sidebar';
import ContentTab from './components/ContentTab';
import NotesTab from './components/NotesTab';
import DiagramsTab from './components/DiagramsTab';
import FlashcardsTab from './components/FlashcardsTab';
import QuizTab from './components/QuizTab';
import TutorTab from './components/TutorTab';

const tabs = [
  { id: 'content', label: 'Content', icon: '📖' },
  { id: 'notes', label: 'Notes', icon: '📝' },
  { id: 'diagrams', label: 'Diagrams', icon: '📊' },
  { id: 'flashcards', label: 'Flashcards', icon: '🃏' },
  { id: 'quiz', label: 'Quiz', icon: '✏️' },
  { id: 'tutor', label: 'Tutor', icon: '🤖' },
];

function App() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [activeTab, setActiveTab] = useState('content');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sectionData, setSectionData] = useState(null);

  const currentSection = sections.find(s => s.id === activeSection);
  const currentUnit = units.find(u => u.number === currentSection?.unit);

  useEffect(() => {
    loadSectionData(activeSection);
  }, [activeSection]);

  async function loadSectionData(sectionId) {
    const section = sections.find(s => s.id === sectionId);
    if (!section) return;
    const unitFolder = `unit${section.unit}`;
    try {
      const mod = await import(`./data/${unitFolder}/${sectionId}.js`);
      setSectionData(mod.default);
    } catch (e) {
      console.warn(`Data not found for ${sectionId}`, e);
      setSectionData(null);
    }
  }

  function handleSectionChange(sectionId) {
    setActiveSection(sectionId);
    setActiveTab('content');
    setSidebarOpen(false);
  }

  function renderTab() {
    if (!sectionData) {
      return (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#6b7a99' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📚</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#e8ecf5' }}>Loading content...</div>
          <div style={{ fontSize: 14 }}>Content for this section is being prepared.</div>
        </div>
      );
    }

    switch (activeTab) {
      case 'content': return <ContentTab data={sectionData.content} />;
      case 'notes': return <NotesTab data={sectionData.notes} />;
      case 'diagrams': return <DiagramsTab data={sectionData.diagrams} />;
      case 'flashcards': return <FlashcardsTab cards={sectionData.flashcards} sectionId={activeSection} />;
      case 'quiz': return <QuizTab questions={sectionData.quiz} sectionId={activeSection} />;
      case 'tutor': return <TutorTab section={currentSection} unit={currentUnit} />;
      default: return null;
    }
  }

  return (
    <>
      <div className="mobile-header">
        <button className="hamburger" onClick={() => setSidebarOpen(true)}>☰</button>
        <span className="mobile-title">{currentSection?.shortTitle}</span>
      </div>

      <div className={`sidebar-overlay ${sidebarOpen ? 'show' : ''}`} onClick={() => setSidebarOpen(false)} />

      <div className="app-layout">
        <Sidebar
          sections={sections}
          units={units}
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
          isOpen={sidebarOpen}
        />

        <div className="main-content">
          <div className="content-header">
            <div className="content-header-top">
              <span className="content-header-section-num">Section {currentSection?.number}</span>
              <span className="content-header-unit-badge">Unit {currentUnit?.number}: {currentUnit?.title}</span>
            </div>
            <h1 className="content-header-title">{currentSection?.title}</h1>
            <div className="tab-bar">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="tab-icon">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tab-content">
            {renderTab()}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
