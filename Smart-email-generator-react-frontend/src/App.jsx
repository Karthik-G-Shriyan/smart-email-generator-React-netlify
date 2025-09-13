import { useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.post("https://smart-email-generator.onrender.com/api/email/generate", {
        emailContent,
        tone
      });
      setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
    } catch (error) {
      setError('Failed to generate email reply. Please try again later.',error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedReply);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleClearAll = () => {
    setEmailContent('');
    setTone('');
    setGeneratedReply('');
    setError('');
    setCopySuccess(false);
  };

  return (
    <div className="min-vh-100 bg-gradient-primary">
      <div className="container py-4">
        {/* Header Section */}
        <div className="card border-0 shadow-lg mb-4 bg-glass">
          <div className="card-body text-center py-5">
            <div className="d-flex align-items-center justify-content-center mb-3">
              <i className="bi bi-brain display-4 text-primary me-3"></i>
              <h1 className="display-4 fw-bold text-gradient mb-0">
                Smart Email Reply Generator
              </h1>
            </div>
            <p className="lead text-muted mb-0">
              Powered by Google Gemini AI • Generate professional, contextual email responses in seconds
            </p>
          </div>
        </div>

        <div className="row g-4">
          {/* Input Section */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-lg h-100 card-hover bg-glass">
              <div className="card-body p-4">
                <div className="d-flex align-items-center mb-4">
                  <i className="bi bi-envelope-fill text-primary fs-3 me-2"></i>
                  <h4 className="fw-bold mb-0 text-dark">Input Email</h4>
                </div>

                <div className="mb-4">
                  <label htmlFor="emailContent" className="form-label fw-semibold">
                    Paste the original email content here
                  </label>
                  <textarea
                    id="emailContent"
                    className="form-control form-control-lg textarea-custom"
                    rows="10"
                    placeholder="Dear John,&#10;&#10;I hope this email finds you well. I wanted to reach out regarding..."
                    value={emailContent}
                    onChange={(e) => setEmailContent(e.target.value)}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="toneSelect" className="form-label fw-semibold">
                    Response Tone (Optional)
                  </label>
                  <select
                    id="toneSelect"
                    className="form-select form-select-lg"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                  >
                    <option value="">None</option>
                    <option value="professional">Professional</option>
                    <option value="casual">Casual</option>
                    <option value="friendly">Friendly</option>
                  </select>
                </div>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-primary btn-lg flex-grow-1 btn-gradient fw-bold"
                    onClick={handleSubmit}
                    disabled={!emailContent.trim() || loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Generating...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-magic me-2"></i>
                        Generate Reply
                      </>
                    )}
                  </button>
                  
                  <button
                    className="btn btn-outline-secondary btn-lg"
                    onClick={handleClearAll}
                    title="Clear all fields"
                  >
                    <i className="bi bi-arrow-clockwise"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-lg h-100 card-hover bg-glass">
              <div className="card-body p-4">
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-magic text-success fs-3 me-2"></i>
                    <h4 className="fw-bold mb-0 text-dark">Generated Reply</h4>
                  </div>
                  {tone && (
                    <span className={`badge bg-${tone === 'professional' ? 'primary' : tone === 'casual' ? 'info' : 'success'} fs-6 px-3 py-2`}>
                      {tone}
                    </span>
                  )}
                </div>

                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setError('')}
                      aria-label="Close"
                    ></button>
                  </div>
                )}

                {copySuccess && (
                  <div className="alert alert-success alert-dismissible fade show" role="alert">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Email reply copied to clipboard successfully!
                  </div>
                )}

                {generatedReply ? (
                  <div className="fade-in">
                    <div className="mb-4">
                      <textarea
                        className="form-control form-control-lg textarea-output"
                        rows="10"
                        value={generatedReply}
                        onChange={(e) => setGeneratedReply(e.target.value)}
                      />
                    </div>

                    <div className="d-flex gap-2 flex-wrap">
                      <button
                        className="btn btn-success btn-lg fw-bold"
                        onClick={handleCopyToClipboard}
                      >
                        <i className="bi bi-clipboard-check me-2"></i>
                        {copySuccess ? "Copied!" : "Copy to Clipboard"}
                      </button>

                    </div>
                  </div>
                ) : (
                  <div className="empty-state text-center py-5">
                    <i className="bi bi-magic display-1 text-muted opacity-25 mb-3"></i>
                    <h5 className="fw-bold text-muted mb-2">Your AI-generated reply will appear here</h5>
                    <p className="text-muted mb-0">
                      Enter an email and click "Generate Reply" to get started with AI-powered assistance
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-5">
          <hr className="border-light opacity-25 mb-3" />
          <p className="text-light mb-0">
            Built with ❤️ using React • Bootstrap • Google Gemini AI
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;