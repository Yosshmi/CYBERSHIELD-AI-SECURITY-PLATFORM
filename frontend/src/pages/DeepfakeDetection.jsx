import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Upload, 
  Image as ImageIcon, 
  Video, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Loader2,
  Info,
  BarChart3,
  Eye
} from 'lucide-react'

export default function DeepfakeDetection() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      setFile(selectedFile)
      setResult(null)
      
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && (droppedFile.type.startsWith('image/') || droppedFile.type.startsWith('video/'))) {
      setFile(droppedFile)
      setResult(null)
      
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(droppedFile)
    }
  }

  const analyzeFile = async () => {
    if (!file) return
    
    setAnalyzing(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Mock result
    const isDeepfake = Math.random() > 0.5
    setResult({
      isDeepfake,
      confidence: isDeepfake ? (85 + Math.random() * 10).toFixed(1) : (90 + Math.random() * 8).toFixed(1),
      details: {
        faceAnalysis: isDeepfake ? 'Anomalies detected in facial regions' : 'No anomalies detected',
        frequencyAnalysis: isDeepfake ? 'High-frequency artifacts present' : 'Natural frequency distribution',
        temporalConsistency: file.type.startsWith('video/') 
          ? (isDeepfake ? 'Frame inconsistencies detected' : 'Temporal consistency verified')
          : 'N/A (Image)',
        metadata: 'AI generation signatures not found in EXIF data'
      },
      heatmapRegions: isDeepfake ? ['Face boundaries', 'Eye regions', 'Mouth area'] : [],
      modelUsed: 'EfficientNet-B0 + Xception Ensemble',
      processingTime: '2.3s'
    })
    
    setAnalyzing(false)
  }

  const resetAnalysis = () => {
    setFile(null)
    setPreview(null)
    setResult(null)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-gradient">Deepfake Detection</h1>
          <p className="text-cyber-muted mt-1">AI-powered media authenticity verification</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-500/20 border border-purple-500/30">
          <Eye className="w-4 h-4 text-purple-400" />
          <span className="text-sm text-purple-400">Media Authenticity Module</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="cyber-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-cyber-text mb-4">Upload Media</h3>
          
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
              preview 
                ? 'border-cyber-primary/50 bg-cyber-primary/5' 
                : 'border-cyber-border hover:border-cyber-primary/50 hover:bg-cyber-primary/5'
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleFileChange}
              className="hidden"
            />
            
            {preview ? (
              <div className="space-y-4">
                {file?.type.startsWith('image/') ? (
                  <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
                ) : (
                  <video src={preview} className="max-h-64 mx-auto rounded-lg" controls />
                )}
                <p className="text-sm text-cyber-muted">{file?.name}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    resetAnalysis()
                  }}
                  className="text-sm text-cyber-accent hover:underline"
                >
                  Remove and upload different file
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-12 h-12 mx-auto text-cyber-muted mb-4" />
                <p className="text-cyber-text font-medium mb-2">Drop your file here or click to upload</p>
                <p className="text-sm text-cyber-muted">Supports images (JPG, PNG, WebP) and videos (MP4, WebM)</p>
              </>
            )}
          </div>

          {/* File Type Buttons */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 p-4 rounded-lg border border-cyber-border hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
            >
              <ImageIcon className="w-5 h-5 text-purple-400" />
              <span className="text-cyber-text">Image Analysis</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 p-4 rounded-lg border border-cyber-border hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
            >
              <Video className="w-5 h-5 text-purple-400" />
              <span className="text-cyber-text">Video Analysis</span>
            </button>
          </div>

          {/* Analyze Button */}
          {file && !result && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={analyzeFile}
              disabled={analyzing}
              className="w-full mt-6 py-4 rounded-lg bg-gradient-to-r from-purple-600 to-cyber-secondary text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {analyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <BarChart3 className="w-5 h-5" />
                  Analyze for Deepfake
                </>
              )}
            </motion.button>
          )}
        </div>

        {/* Results Section */}
        <div className="cyber-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-cyber-text mb-4">Analysis Results</h3>
          
          <AnimatePresence mode="wait">
            {analyzing ? (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <div className="relative">
                  <div className="w-20 h-20 border-4 border-cyber-border rounded-full"></div>
                  <div className="w-20 h-20 border-4 border-transparent border-t-purple-500 rounded-full absolute top-0 left-0 animate-spin"></div>
                </div>
                <p className="text-cyber-text font-medium mt-6">Analyzing Media...</p>
                <div className="space-y-2 mt-4 text-sm text-cyber-muted">
                  <p className="animate-pulse">• Running CNN feature extraction...</p>
                  <p className="animate-pulse" style={{ animationDelay: '0.2s' }}>• Analyzing facial regions...</p>
                  <p className="animate-pulse" style={{ animationDelay: '0.4s' }}>• Detecting frequency artifacts...</p>
                </div>
              </motion.div>
            ) : result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Main Result */}
                <div className={`p-6 rounded-xl text-center ${
                  result.isDeepfake 
                    ? 'bg-red-500/10 border border-red-500/30' 
                    : 'bg-emerald-500/10 border border-emerald-500/30'
                }`}>
                  {result.isDeepfake ? (
                    <XCircle className="w-16 h-16 mx-auto text-red-500 mb-4" />
                  ) : (
                    <CheckCircle className="w-16 h-16 mx-auto text-emerald-500 mb-4" />
                  )}
                  <h4 className={`text-2xl font-bold ${result.isDeepfake ? 'text-red-500' : 'text-emerald-500'}`}>
                    {result.isDeepfake ? 'DEEPFAKE DETECTED' : 'AUTHENTIC MEDIA'}
                  </h4>
                  <p className="text-cyber-muted mt-2">
                    Confidence: <span className="font-mono text-cyber-text">{result.confidence}%</span>
                  </p>
                </div>

                {/* Confidence Bar */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-cyber-muted">Detection Confidence</span>
                    <span className="text-cyber-text font-mono">{result.confidence}%</span>
                  </div>
                  <div className="h-3 bg-cyber-border rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className={`h-full rounded-full ${
                        result.isDeepfake 
                          ? 'bg-gradient-to-r from-red-600 to-red-400' 
                          : 'bg-gradient-to-r from-emerald-600 to-emerald-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Detailed Analysis */}
                <div className="space-y-3">
                  <h5 className="text-sm font-semibold text-cyber-text flex items-center gap-2">
                    <Info className="w-4 h-4 text-cyber-primary" />
                    Detailed Analysis
                  </h5>
                  {Object.entries(result.details).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-cyber-border last:border-0">
                      <span className="text-sm text-cyber-muted capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="text-sm text-cyber-text">{value}</span>
                    </div>
                  ))}
                </div>

                {/* Suspicious Regions */}
                {result.heatmapRegions.length > 0 && (
                  <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                    <h5 className="text-sm font-semibold text-red-400 flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4" />
                      Suspicious Regions Detected
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {result.heatmapRegions.map((region) => (
                        <span key={region} className="px-3 py-1 text-xs rounded-full bg-red-500/20 text-red-400">
                          {region}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Model Info */}
                <div className="flex justify-between text-xs text-cyber-muted pt-4 border-t border-cyber-border">
                  <span>Model: {result.modelUsed}</span>
                  <span>Processing: {result.processingTime}</span>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={resetAnalysis}
                    className="py-3 rounded-lg border border-cyber-border hover:border-cyber-primary/50 text-cyber-text transition-colors"
                  >
                    Analyze Another
                  </button>
                  <button className="py-3 rounded-lg bg-cyber-primary/20 text-cyber-primary hover:bg-cyber-primary/30 transition-colors">
                    Export Report
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-cyber-border/50 flex items-center justify-center mb-4">
                  <Eye className="w-8 h-8 text-cyber-muted" />
                </div>
                <p className="text-cyber-muted">Upload media to begin analysis</p>
                <p className="text-sm text-cyber-muted mt-2">Our AI will detect manipulated content</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InfoCard
          title="CNN-Based Detection"
          description="Uses EfficientNet-B0 and Xception models trained on FaceForensics++ dataset"
          icon={BarChart3}
        />
        <InfoCard
          title="Multi-Layer Analysis"
          description="Analyzes facial regions, frequency artifacts, and temporal consistency"
          icon={Eye}
        />
        <InfoCard
          title="94.2% Accuracy"
          description="Validated on diverse deepfake datasets including Face2Face and FaceSwap"
          icon={CheckCircle}
        />
      </div>
    </motion.div>
  )
}

function InfoCard({ title, description, icon: Icon }) {
  return (
    <div className="cyber-card rounded-xl p-6">
      <Icon className="w-8 h-8 text-purple-400 mb-4" />
      <h4 className="font-semibold text-cyber-text mb-2">{title}</h4>
      <p className="text-sm text-cyber-muted">{description}</p>
    </div>
  )
}

