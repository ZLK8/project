import { useState, useEffect } from 'react';
import { Play, Settings, Clock, CheckCircle, XCircle, Loader } from 'lucide-react';
import { runAutomationPipeline, getJobHistory } from '../services/automationOrchestrator';
import { testWordPressConnection } from '../services/wordpressPublisher';
import { testTelegramConnection, sendTestMessage } from '../services/telegramNotifier';
import type { AutomationJob, WordPressConfig, TelegramConfig } from '../types/automation';

export default function AutomationPanel() {
  const [isRunning, setIsRunning] = useState(false);
  const [jobs, setJobs] = useState<AutomationJob[]>([]);
  const [showConfig, setShowConfig] = useState(false);

  const [wpConfig, setWpConfig] = useState<WordPressConfig>({
    siteUrl: '',
    username: '',
    password: ''
  });

  const [tgConfig, setTgConfig] = useState<TelegramConfig>({
    botToken: '',
    chatId: ''
  });

  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    loadJobHistory();
    loadConfigFromStorage();
  }, []);

  function loadConfigFromStorage() {
    const savedWpConfig = localStorage.getItem('wpConfig');
    const savedTgConfig = localStorage.getItem('tgConfig');

    if (savedWpConfig) {
      setWpConfig(JSON.parse(savedWpConfig));
    }

    if (savedTgConfig) {
      setTgConfig(JSON.parse(savedTgConfig));
    }
  }

  function saveConfigToStorage() {
    localStorage.setItem('wpConfig', JSON.stringify(wpConfig));
    localStorage.setItem('tgConfig', JSON.stringify(tgConfig));
    setStatusMessage('Configuration saved successfully');
    setTimeout(() => setStatusMessage(''), 3000);
  }

  async function loadJobHistory() {
    const history = await getJobHistory(20);
    setJobs(history);
  }

  async function handleRunAutomation() {
    if (!wpConfig.siteUrl || !tgConfig.botToken) {
      setStatusMessage('Please configure WordPress and Telegram settings first');
      setShowConfig(true);
      return;
    }

    setIsRunning(true);
    setStatusMessage('Running automation pipeline...');

    try {
      const results = await runAutomationPipeline(wpConfig, tgConfig);
      setStatusMessage(
        `Completed: ${results.success} successful, ${results.failed} failed`
      );
      await loadJobHistory();
    } catch (error) {
      setStatusMessage(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsRunning(false);
    }
  }

  async function handleTestWordPress() {
    setStatusMessage('Testing WordPress connection...');
    const result = await testWordPressConnection(wpConfig);

    if (result.success) {
      setStatusMessage('WordPress connection successful');
    } else {
      setStatusMessage(`WordPress error: ${result.error}`);
    }
  }

  async function handleTestTelegram() {
    setStatusMessage('Testing Telegram connection...');
    const result = await testTelegramConnection(tgConfig);

    if (result.success) {
      setStatusMessage('Telegram connection successful');

      const sendResult = await sendTestMessage(tgConfig);
      if (sendResult.success) {
        setStatusMessage('Test message sent successfully');
      } else {
        setStatusMessage(`Failed to send test message: ${sendResult.error}`);
      }
    } else {
      setStatusMessage(`Telegram error: ${result.error}`);
    }
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                <Settings className="w-8 h-8 mr-3 text-green-600" />
                Automation Control Panel
              </h2>

              <button
                onClick={() => setShowConfig(!showConfig)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                {showConfig ? 'Hide Config' : 'Show Config'}
              </button>
            </div>

            {statusMessage && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-blue-800">
                {statusMessage}
              </div>
            )}

            {showConfig && (
              <div className="mb-8 space-y-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">WordPress Configuration</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Site URL
                      </label>
                      <input
                        type="text"
                        value={wpConfig.siteUrl}
                        onChange={(e) => setWpConfig({ ...wpConfig, siteUrl: e.target.value })}
                        placeholder="https://yourdomain.com"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Username
                      </label>
                      <input
                        type="text"
                        value={wpConfig.username}
                        onChange={(e) => setWpConfig({ ...wpConfig, username: e.target.value })}
                        placeholder="admin"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Application Password
                      </label>
                      <input
                        type="password"
                        value={wpConfig.password}
                        onChange={(e) => setWpConfig({ ...wpConfig, password: e.target.value })}
                        placeholder="xxxx xxxx xxxx xxxx"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <button
                      onClick={handleTestWordPress}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                    >
                      Test Connection
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">Telegram Configuration</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Bot Token
                      </label>
                      <input
                        type="password"
                        value={tgConfig.botToken}
                        onChange={(e) => setTgConfig({ ...tgConfig, botToken: e.target.value })}
                        placeholder="123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Chat ID
                      </label>
                      <input
                        type="text"
                        value={tgConfig.chatId}
                        onChange={(e) => setTgConfig({ ...tgConfig, chatId: e.target.value })}
                        placeholder="@yourchannel or -100123456789"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <button
                      onClick={handleTestTelegram}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                    >
                      Test Connection
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={saveConfigToStorage}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold transition-colors"
                  >
                    Save Configuration
                  </button>
                </div>
              </div>
            )}

            <div className="mb-8">
              <button
                onClick={handleRunAutomation}
                disabled={isRunning}
                className={`w-full ${
                  isRunning ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'
                } text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-xl flex items-center justify-center space-x-3`}
              >
                {isRunning ? (
                  <>
                    <Loader className="w-6 h-6 animate-spin" />
                    <span>Running Automation...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-6 h-6" />
                    <span>Run Automation Now</span>
                  </>
                )}
              </button>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center">
                <Clock className="w-6 h-6 mr-2 text-green-600" />
                Job History
              </h3>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {jobs.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No automation jobs yet</p>
                ) : (
                  jobs.map((job) => (
                    <div
                      key={job.id}
                      className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            {job.status === 'sent' && (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            )}
                            {job.status === 'failed' && (
                              <XCircle className="w-5 h-5 text-red-600" />
                            )}
                            {job.status === 'pending' && (
                              <Clock className="w-5 h-5 text-yellow-600" />
                            )}

                            <span className="font-bold text-gray-900">
                              {job.match.homeTeam} vs {job.match.awayTeam}
                            </span>
                          </div>

                          <div className="text-sm text-gray-600">
                            <div>Competition: {job.match.competition}</div>
                            <div>Status: {job.status}</div>
                            {job.wordpressUrl && (
                              <div>
                                <a
                                  href={job.wordpressUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline"
                                >
                                  View Article
                                </a>
                              </div>
                            )}
                            {job.error && (
                              <div className="text-red-600 mt-1">Error: {job.error}</div>
                            )}
                          </div>
                        </div>

                        <div className="text-xs text-gray-500">
                          {new Date(job.createdAt).toLocaleString('vi-VN')}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
