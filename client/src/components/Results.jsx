import { BarChart } from "../components/BarChart";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../config/api";
import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";
import PublicIcon from "@mui/icons-material/Public";
import FileDownloadIcon from "@mui/icons-material/FileDownload";

// Constants
const COLORS = [
  ["142459", "176BA0", "19AADE", "1AC9E6", "1cd4d4"],
  ["29066B", "7D3AC1", "AF4BCE", "DB4CB2", "EB548C"],
];

const ACTIVITY_TYPES = [
  { key: "antibacterial", label: "Antibacterial Activity" },
  { key: "antigrampos", label: "Anti-gram Positive Activity" },
  { key: "antigramneg", label: "Anti-gram Negative Activity" },
  { key: "antieuk", label: "Antifungal or Antitumor or Cytotoxic Activity" },
  { key: "antifungal", label: "Antifungal Activity" },
  { key: "antitumor", label: "Antitumor or Cytotoxic Activity" },
];

const CLASSIFIER_LABELS = ["Decision Tree", "Logistic Regression", "SVM"];

export default function Home({ result, initialSessionId }) {
  const navigate = useNavigate();
  const { token, email } = useAuth();
  const [page, setPage] = useState("Result");
  const [selectedClassifier, setSelectedClassifier] = useState(0); // 0=tree, 1=logistic, 2=svm
  const [sessions, setSessions] = useState([]);
  const [selectedSessionId, setSelectedSessionId] = useState(initialSessionId || null);
  const [currentResult, setCurrentResult] = useState(result);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showPublicRuns, setShowPublicRuns] = useState(false);
  const [filesListOpen, setFilesListOpen] = useState(true);

  // Fetch all sessions on mount and when token changes
  useEffect(() => {
    fetchSessions();
    // Load specific session if sessionId is in URL
    if (initialSessionId && !currentResult) {
      loadSession(initialSessionId);
    }
  }, [token]);

  // Update current result when prop changes
  useEffect(() => {
    if (result) {
      setCurrentResult(result);
    }
  }, [result]);

  async function fetchSessions() {
    try {
      setLoading(true);
      const headers = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const response = await fetch(`${API_URL}/upload/sessions`, { headers });
      if (!response.ok) throw new Error("Failed to fetch sessions");
      const data = await response.json();
      setSessions(data.data);
      setError("");
    } catch (err) {
      console.error("Error fetching sessions:", err);
      setError("Failed to load sessions");
    } finally {
      setLoading(false);
    }
  }

  async function loadSession(sessionId) {
    try {
      setLoading(true);
      const headers = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const response = await fetch(`${API_URL}/upload/sessions/${sessionId}`, { headers });
      if (!response.ok) throw new Error("Failed to fetch session data");
      const data = await response.json();
      setCurrentResult(data.data);
      setSelectedSessionId(sessionId);
      setError("");
      navigate(`/results/${sessionId}`);
    } catch (err) {
      console.error("Error loading session:", err);
      setError("Failed to load session data");
    } finally {
      setLoading(false);
    }
  }

  function exportToCSV() {
    if (!currentResult || !currentResult.files) return;

    // Prepare CSV data
    const rows = [];
    
    // Header row
    rows.push(["File Name", ...ACTIVITY_TYPES.map(a => a.label)]);
    
    // Data rows for each classifier
    CLASSIFIER_LABELS.forEach((classifier, classifierIdx) => {
      rows.push([`--- ${classifier} ---`]);
      
      currentResult.files.forEach((file) => {
        const rowData = [file.fileName];
        ACTIVITY_TYPES.forEach((activity) => {
          const activityResults = file.results[activity.key];
          const value = activityResults ? activityResults[classifierIdx] : 0;
          rowData.push(value);
        });
        rows.push(rowData);
      });
    });

    // Convert to CSV string
    const csv = rows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    
    // Create download
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentResult.sessionName || 'results'}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  // Filter sessions based on search query and public runs toggle
  const filteredSessions = sessions
    .filter((session) => {
      const matchesSearch = session.sessionName.toLowerCase().includes(searchQuery.toLowerCase());
      const isMyRun = session.userEmail === email;
      const isPublicRun = !session.isPrivate;
      // If logged in: show own runs or public runs if toggle is on
      // If not logged in: show all public runs
      const matchesFilter = email
        ? isMyRun || (showPublicRuns && isPublicRun)
        : isPublicRun;
      return matchesSearch && matchesFilter;
    })
    .reverse();

  if (!currentResult || !currentResult.files || currentResult.files.length === 0) {
    return (
      <div className="mt-5 w-[60vw] mx-auto pb-5 flex flex-col h-full overflow-hidden">
        {/* Session Selector */}
        <div className="text-center mb-4 relative">
          <div className="flex justify-center">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              Select a Session
              <span className={`text-lg transition-transform ${dropdownOpen ? "rotate-180" : ""}`}>▼</span>
            </button>
          </div>
          
          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-80 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
              {/* Search Input */}
              <div className="p-3 border-b border-gray-200">
                <input
                  type="text"
                  placeholder="Search sessions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* View Public Runs Toggle */}
              {email && (
                <div className="p-3 border-b border-gray-200">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showPublicRuns}
                      onChange={(e) => setShowPublicRuns(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-gray-700">Include public runs</span>
                  </label>
                </div>
              )}

              {/* Sessions List */}
              <div className="max-h-64 overflow-y-auto">
                {filteredSessions.length > 0 ? (
                  filteredSessions.map((session) => (
                    <button
                      key={session._id}
                      onClick={() => {
                        loadSession(session._id);
                        setDropdownOpen(false);
                        setSearchQuery("");
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b border-gray-200 last:border-b-0"
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-medium text-gray-800">{session.sessionName}</div>
                        <div className="flex gap-1 flex-wrap justify-end items-center">
                          {session.isPrivate && (
                            <LockIcon sx={{ fontSize: 20, color: "#666" }} titleAccess="Private run" />
                          )}
                          {email && session.userEmail !== email && (
                            <PublicIcon sx={{ fontSize: 20, color: "#666" }} titleAccess="Public run" />
                          )}
                          {email && session.userEmail === email && (
                            <PersonIcon sx={{ fontSize: 20, color: "#666" }} titleAccess="Your run" />
                          )}
                          {session.antismashVersion && (
                            <div className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full text-xs font-medium">
                              antiSMASH v{session.antismashVersion} {session.rgiVersion ? `+ RGI v${session.rgiVersion}` : ""}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(session.createdAt).toLocaleDateString()} {new Date(session.createdAt).toLocaleTimeString()}
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-gray-500 text-sm">
                    No sessions found
                  </div>
                )}
              </div>
            </div>
          )}

          <p className="text-gray-500 mt-3">No prediction selected</p>
        </div>

        {/* Classifier Selection Tabs */}
        <div className="flex gap-2 mb-6 border-b-2 border-gray-200 justify-center">
          {CLASSIFIER_LABELS.map((label, index) => (
            <button
              key={index}
              onClick={() => setSelectedClassifier(index)}
              className={`px-4 py-2 font-semibold transition-colors ${
                selectedClassifier === index
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Scrollable Charts Section */}
        <div className="overflow-y-auto flex-1">
          {ACTIVITY_TYPES.map((activity, activityIndex) => (
            <div key={activity.key} className="mb-8">
              <h3 className="text-lg font-semibold text-center mb-2">
                {activity.label}
              </h3>
              <div className="flex flex-col mx-auto">
                <div className="h-96 flex items-center justify-center bg-gray-50 rounded border border-gray-200">
                  <p className="text-gray-400">Chart will appear here</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 w-[60vw] mx-auto pb-5 flex flex-col h-full overflow-hidden">
          {/* Session Title and File Count */}
          <div className="text-center mb-4 relative">
            <div className="flex justify-center">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                {currentResult.sessionName || "Results"}
                <span className={`text-lg transition-transform ${dropdownOpen ? "rotate-180" : ""}`}>▼</span>
              </button>
            </div>

            
            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-80 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
                {/* Search Input */}
                <div className="p-3 border-b border-gray-200">
                  <input
                    type="text"
                    placeholder="Search sessions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* View Public Runs Toggle */}
                {email && (
                  <div className="p-3 border-b border-gray-200">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showPublicRuns}
                        onChange={(e) => setShowPublicRuns(e.target.checked)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-gray-700">Include public runs</span>
                    </label>
                  </div>
                )}

                {/* Sessions List */}
                <div className="max-h-64 overflow-y-auto">
                  {filteredSessions.length > 0 ? (
                    filteredSessions.map((session) => (
                      <button
                        key={session._id}
                        onClick={() => {
                          loadSession(session._id);
                          setDropdownOpen(false);
                          setSearchQuery("");
                        }}
                        className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b border-gray-200 last:border-b-0 ${
                          selectedSessionId === session._id ? "bg-blue-100 font-semibold" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="font-medium text-gray-800">{session.sessionName}</div>
                          <div className="flex gap-1 flex-wrap justify-end items-center">
                            {email && session.userEmail === email && (
                              <PersonIcon sx={{ fontSize: 20, color: "#666" }} titleAccess="Your run" />
                            )}
                            {session.isPrivate && (
                              <LockIcon sx={{ fontSize: 20, color: "#666" }} titleAccess="Private run" />
                            )}
                            {email && session.userEmail !== email && (
                              <PublicIcon sx={{ fontSize: 20, color: "#666" }} titleAccess="Public run" />
                            )}
                            {session.antismashVersion && (
                              <div className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full text-xs font-medium">
                                antiSMASH v{session.antismashVersion} {session.rgiVersion ? `+ RGI v${session.rgiVersion}` : ""}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(session.createdAt).toLocaleDateString()} {new Date(session.createdAt).toLocaleTimeString()}
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-center text-gray-500 text-sm">
                      No sessions found
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Files List and Status */}
          <div className="mb-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFilesListOpen(!filesListOpen)}
                  className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition-colors"
                >
                  <span className={`text-sm transition-transform ${filesListOpen ? "rotate-90" : ""}`}>▶</span>
                  <h3 className="text-sm font-semibold text-gray-700">Files Compared: ({currentResult.files.length})</h3>
                </button>
              </div>

              {/* Status Badges */}
              <div className="flex items-center gap-2 flex-wrap justify-center">
                {email && currentResult.userEmail === email && (
                  <div className="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    <PersonIcon sx={{ fontSize: 16 }} />
                    Your run
                  </div>
                )}
                {currentResult.isPrivate ? (
                  <div className="flex items-center gap-1 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                    <LockIcon sx={{ fontSize: 16 }} />
                    Private
                  </div>
                ) : (
                  <div className="flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    <PublicIcon sx={{ fontSize: 16 }} />
                    Public
                  </div>
                )}
                {currentResult.antismashVersion && (
                  <div className="flex items-center gap-1 bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">
                    antiSMASH v{currentResult.antismashVersion} {currentResult.rgiVersion ? `+ RGI v${currentResult.rgiVersion}` : ""}
                  </div>
                )}
              </div>
              
              <div className="flex flex-col gap-1 text-xs text-gray-600">
                <div>
                  {new Date(currentResult.createdAt).toLocaleDateString()} {new Date(currentResult.createdAt).toLocaleTimeString()}
                </div>
              </div>

              <button
                onClick={exportToCSV}
                className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors text-sm"
                title="Export results as CSV"
              >
                <FileDownloadIcon sx={{ fontSize: 18 }} />
                Download Raw Results
              </button>
            </div>
            {filesListOpen && (
              <ul className="list-disc list-inside space-y-1 mt-2">
                {currentResult.files.map((file, idx) => (
                  <li key={idx} className="text-sm text-gray-600">
                    {file.fileName}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Classifier Selection Tabs */}
          <div className="flex gap-2 mb-6 border-b-2 border-gray-200 justify-center">
            {CLASSIFIER_LABELS.map((label, index) => (
              <button
                key={index}
                onClick={() => setSelectedClassifier(index)}
                className={`px-4 py-2 font-semibold transition-colors ${
                  selectedClassifier === index
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Scrollable Charts Section */}
          <div className="overflow-y-auto flex-1">
            {/* Render a separate graph for each activity type */}
            {ACTIVITY_TYPES.map((activity, activityIndex) => {
              // Create labels array with file names
              const labels = currentResult.files.map((file) => file.fileName);

              // Create dataset with values from the selected classifier
              const dataset = [
                {
                  label: activity.label,
                  data: currentResult.files.map((file) => {
                    const activityResults = file.results[activity.key];
                    return activityResults
                      ? activityResults[selectedClassifier]
                      : 0;
                  }),
                  backgroundColor:
                    "#" + COLORS[0][activityIndex % COLORS[0].length],
                },
              ];

              return (
                <div key={activity.key} className="mb-8">
                  <h3 className="text-lg font-semibold text-center mb-2">
                    {activity.label}
                  </h3>
                  <div className="flex flex-col mx-auto">
                    <BarChart
                      _title={activity.label}
                      labels={labels}
                      dataset={dataset}
                      modelChart={[]}
                      charts={[]}
                    />
                  </div>
                </div>
              );
            })}
          </div>
    </div>
  );
}
