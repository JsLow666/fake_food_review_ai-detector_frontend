import React, { useState } from 'react'
import { Loader2, Shield, AlertTriangle, Search } from 'lucide-react'

interface AnalysisResult {
  suspicionScore: number
  result: 'Genuine' | 'Suspicious'
  evidence: string
}

function App() {
  const [review, setReview] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

 const analyzeReview = async () => {
  if (!review.trim()) return

  setIsLoading(true)
  setResult(null)

  try {
    const response = await fetch(
      'https://fhewvcqnn7.execute-api.ap-southeast-5.amazonaws.com/default/food_review_1',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: review })
      }
    )

    const data = await response.json()

    if (data.classification.error) {
      setResult({
        suspicionScore: 0,
        result: 'Suspicious',
        evidence: `Error: ${data.classification.error}`
      })
    } else {
      const isFake = data.classification.isFake
      const confidence = data.classification.confidence * 100 // 模型返回 isFake 的置信度

      // ✅ 修正 suspicionScore 逻辑
      const suspicionScore = isFake ? confidence : 100 - confidence

      setResult({
        suspicionScore,
        result: isFake ? 'Suspicious' : 'Genuine',
        evidence: data.classification.evidence
      })
    }
  } catch (err: any) {
    setResult({
      suspicionScore: 0,
      result: 'Suspicious',
      evidence: `Error: ${err.message}`
    })
  } finally {
    setIsLoading(false)
  }
}



  return (
    <div className="min-h-screen font-['Inter'] relative overflow-hidden">
      {/* Glassmorphism Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50"></div>
      <div className="fixed inset-0 bg-gradient-to-tr from-purple-100/30 via-transparent to-pink-100/30"></div>
      
      {/* Floating Elements */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-xl"></div>
      <div className="fixed bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-pink-200/20 to-orange-200/20 rounded-full blur-xl"></div>
      <div className="fixed top-1/2 left-1/4 w-24 h-24 bg-gradient-to-r from-green-200/20 to-blue-200/20 rounded-full blur-xl"></div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Main Card */}
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                🍔 Fake Food Review AI-Detector
              </h1>
              <p className="text-lg text-gray-600 font-medium">
                Paste a food review and detect if it's genuine or fake
              </p>
            </div>

            {/* Input Section */}
            <div className="mb-8">
              <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6">
                <textarea
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Paste your food review here... (e.g., 'This restaurant was absolutely amazing! The food was incredible and the service was perfect. I would definitely recommend this place to everyone!')"
                  className="w-full h-32 bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl p-4 text-gray-800 placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-transparent transition-all duration-300"
                  rows={4}
                />
                
                <button
                  onClick={analyzeReview}
                  disabled={!review.trim() || isLoading}
                  className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-3"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing Review...
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      Analyze Review
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Results Section */}
            {result && (
              <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 space-y-6">
                {/* Suspicion Score */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold text-gray-800">Suspicion Score</h3>
                    <span className="text-2xl font-bold text-gray-800">{result.suspicionScore}%</span>
                  </div>
                  <div className="w-full bg-white/30 rounded-full h-4 backdrop-blur-sm border border-white/40">
                    <div
                      className={`h-4 rounded-full transition-all duration-1000 ${
                        result.suspicionScore > 50
                          ? 'bg-gradient-to-r from-red-400 to-red-600'
                          : 'bg-gradient-to-r from-green-400 to-green-600'
                      }`}
                      style={{ width: `${result.suspicionScore}%` }}
                    ></div>
                  </div>
                </div>

                {/* Result Badge */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Result</h3>
                  <div className="flex items-center gap-3">
                    {result.result === 'Genuine' ? (
                      <>
                        <Shield className="w-6 h-6 text-green-600" />
                        <span className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-full font-semibold shadow-lg">
                          Genuine
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-6 h-6 text-red-600" />
                        <span className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-full font-semibold shadow-lg">
                          Suspicious
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Evidence */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Evidence / Explanation</h3>
                  <div className="bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl p-4">
                    <p className="text-gray-700 leading-relaxed">{result.evidence}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Sample Reviews */}
            {!result && !isLoading && (
              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Try these sample reviews:</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setReview("This restaurant was absolutely amazing! The food was incredible and the service was perfect. I would definitely recommend this place to everyone! Five stars!")}
                    className="w-full text-left p-3 bg-white/20 hover:bg-white/30 border border-white/30 rounded-lg transition-all duration-200 text-sm text-gray-700"
                  >
                    "This restaurant was absolutely amazing! The food was incredible..."
                  </button>
                  <button
                    onClick={() => setReview("I visited this place last Tuesday with my family. The pasta was a bit overcooked, but the atmosphere was nice. The waitress was friendly, though we had to wait about 20 minutes for our order. Overall decent experience.")}
                    className="w-full text-left p-3 bg-white/20 hover:bg-white/30 border border-white/30 rounded-lg transition-all duration-200 text-sm text-gray-700"
                  >
                    "I visited this place last Tuesday with my family. The pasta was a bit overcooked..."
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-gray-600 text-sm">
              Powered by advanced AI algorithms • Built with React & TypeScript
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
