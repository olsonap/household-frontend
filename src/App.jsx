import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Components
import { GlobalProvider } from './context/GlobalContext.jsx';
import Header from './components/UI/Header.jsx';
import Sidebar from './components/UI/Sidebar.jsx';
import Footer from './components/UI/Footer.jsx';

import Dashboard from './components/Dashboard/Dashboard.jsx';
import TaskList from './components/TaskTracker/TaskList.jsx';
import NudgeList from './components/Nudger/NudgeList.jsx';
import ChoreList from './components/Chores/ChoreList.jsx';
import HabitList from './components/Habits/HabitList.jsx';
import ProfileSwitcher from './components/Profiles/ProfileSwitcher.jsx';
import VoiceInput from './components/VoiceInteraction/VoiceInput.jsx';
import VoiceOutput from './components/VoiceInteraction/VoiceOutput.jsx';




function App() {
  // Voice message state
  const [voiceMessage, setVoiceMessage] = useState('');

  return (
    <GlobalProvider>
      <Router>
        <div className="drawer drawer-mobile">
          <input id="my-drawer" type="checkbox" className="drawer-toggle" />
          <div className="drawer-content flex flex-col">
            <Header />
            <main className="flex-1 p-4">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/tasks" element={<TaskList />} />
                <Route path="/nudges" element={<NudgeList />} />
                <Route path="/chores" element={<ChoreList />} />
                <Route path="/habits" element={<HabitList />} />
                <Route path="/profiles" element={<ProfileSwitcher />} />
                <Route
                  path="/voice"
                  element={
                    <div className="space-y-6">
                      <h1 className="text-2xl font-bold mb-4">Voice Interaction</h1>
                      <div className="grid gap-4 md:grid-cols-2">
                        <VoiceInput onCommand={(msg) => setVoiceMessage(msg)} />
                        <VoiceOutput message={voiceMessage} />
                      </div>
                    </div>
                  }
                />
                <Route path="*" element={<h2>Page Not Found</h2>} />
              </Routes>
            </main>
            <Footer />
          </div>
          <Sidebar />
        </div>
      </Router>
    </GlobalProvider>
  );
}

export default App;

