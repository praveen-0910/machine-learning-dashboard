import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './index.css'

/* ══════════════════════════════════════════════════════
   TOPIC REGISTRY — add new topics here
   ══════════════════════════════════════════════════════ */
const TOPICS = [
  {
    id: 'ml-types',
    ep: 1,
    title: 'Machine Learning: 4 Types',
    subtitle: 'Supervised, Unsupervised, Semi-Supervised, Reinforcement',
    icon: '🧠',
    gradient: ['#8b5cf6', '#ec4899'],
    status: 'live',
  },
  {
    id: 'linear-regression',
    ep: 2,
    title: 'Linear Regression',
    subtitle: 'Predicting with y = mx + b',
    icon: '📈',
    gradient: ['#3b82f6', '#06b6d4'],
    status: 'live',
  },
  {
    id: 'overfitting',
    ep: 3,
    title: 'Overfitting vs Underfitting',
    subtitle: 'The "Ratta Maar" Problem',
    icon: '📚',
    gradient: ['#ef4444', '#f59e0b'],
    status: 'live',
  },
  {
    id: 'vector-less-rag',
    ep: 4,
    title: 'PageIndex RAG',
    subtitle: 'Vectorless Tree Search',
    icon: '🌳',
    gradient: ['#ec4899', '#8b5cf6'],
    status: 'live',
  },
  {
    id: 'decision-trees',
    ep: 5,
    title: 'Decision Trees',
    subtitle: 'If-Else logic on steroids',
    icon: '🌳',
    gradient: ['#f59e0b', '#10b981'],
    status: 'coming',
  },
  {
    id: 'k-means',
    ep: 6,
    title: 'K-Means Clustering',
    subtitle: 'Unsupervised grouping',
    icon: '🫧',
    gradient: ['#ec4899', '#8b5cf6'],
    status: 'coming',
  },
]

/* ══════════════════════════════════════════════════════
   SUPERVISED vs UNSUPERVISED — CONTENT DATA
   ══════════════════════════════════════════════════════ */
const SUP_UNSUP_SECTIONS = [
  { id: 'overview', label: 'Overview', icon: '🎯' },
  { id: 'supervised', label: 'Supervised', icon: '👨‍🏫' },
  { id: 'unsupervised', label: 'Unsupervised', icon: '🔍' },
  { id: 'semi-supervised', label: 'Semi-Supervised', icon: '🟡' },
  { id: 'reinforcement', label: 'Reinforcement', icon: '🎮' },
  { id: 'comparison', label: 'Compare', icon: '⚖️' },
]

const COMPARISON_DATA = [
  { aspect: 'Data Type', sup: 'Labeled ✅', unsup: 'Unlabeled ❌' },
  { aspect: 'Supervision', sup: 'Teacher 👨‍🏫', unsup: 'No Teacher 🤷' },
  { aspect: 'Goal', sup: 'Predict output', unsup: 'Discover patterns' },
  { aspect: 'Algorithms', sup: 'Regression, SVM, Trees', unsup: 'K-Means, PCA, DBSCAN' },
  { aspect: 'Evaluation', sup: 'Accuracy, F1, MSE', unsup: 'Silhouette, Inertia' },
  { aspect: 'Use Case', sup: 'Spam filter, Pricing', unsup: 'Customer segments' },
]

const SUP_PIPELINE = [
  { icon: '📊', name: 'Raw Data', color: '#a78bfa', sub: 'Features + Observations' },
  { icon: '🏷️', name: 'Labels', color: '#10b981', sub: 'Correct Answers' },
  { icon: '🏋️', name: 'Training', color: '#06b6d4', sub: 'Learn input → output' },
  { icon: '🧠', name: 'Model', color: '#f59e0b', sub: 'Learned function' },
  { icon: '🎯', name: 'Predict', color: '#ec4899', sub: 'New data → output' },
]

const UNSUP_PIPELINE = [
  { icon: '📊', name: 'Raw Data', color: '#a78bfa', sub: 'Features only' },
  { icon: '❓', name: 'No Labels', color: '#ef4444', sub: 'No answers given' },
  { icon: '⚙️', name: 'Algorithm', color: '#06b6d4', sub: 'K-Means, PCA...' },
  { icon: '🔍', name: 'Patterns', color: '#f59e0b', sub: 'Structure emerges' },
  { icon: '💡', name: 'Insights', color: '#ec4899', sub: 'Groups, anomalies' },
]

const SUP_EXAMPLES = [
  { icon: '📧', title: 'Spam Detection', desc: 'Email → Spam or Not Spam', color: '#3b82f6', type: 'Classification' },
  { icon: '🏠', title: 'House Pricing', desc: 'Features → Price (₹)', color: '#8b5cf6', type: 'Regression' },
  { icon: '🏥', title: 'Disease Prediction', desc: 'Symptoms → Diagnosis', color: '#10b981', type: 'Classification' },
  { icon: '📈', title: 'Stock Forecast', desc: 'History → Future Price', color: '#f59e0b', type: 'Regression' },
]

const UNSUP_EXAMPLES = [
  { icon: '👥', title: 'Customer Segments', desc: 'Group similar buyers', color: '#ec4899', type: 'Clustering' },
  { icon: '🎵', title: 'Music Recommendation', desc: 'Group similar songs', color: '#8b5cf6', type: 'Clustering' },
  { icon: '🔬', title: 'Anomaly Detection', desc: 'Find outliers in data', color: '#ef4444', type: 'Clustering' },
  { icon: '📉', title: 'Dimensionality Reduction', desc: 'Compress 100 features → 3', color: '#06b6d4', type: 'PCA' },
]

/* ══════════════════════════════════════════════════════
   SEMI-SUPERVISED LEARNING
   ══════════════════════════════════════════════════════ */
const SEMI_EXAMPLES = [
  { icon: '📸', title: 'Google Photos', desc: 'Kuch labeled, baaki auto-detect', color: '#f59e0b', type: 'Hybrid' },
  { icon: '💬', title: 'ChatBot Training', desc: '10% good/bad labeled, baaki learn', color: '#06b6d4', type: 'Hybrid' },
  { icon: '📝', title: 'Text Classification', desc: 'Kuch articles tagged, baaki infer', color: '#8b5cf6', type: 'Hybrid' },
  { icon: '🏷️', title: 'Self-Training', desc: 'Model khud apne predictions predict', color: '#10b981', type: 'Hybrid' },
]

/* ══════════════════════════════════════════════════════
   REINFORCEMENT LEARNING
   ══════════════════════════════════════════════════════ */
const RL_EXAMPLES = [
  { icon: '🤖', title: 'Robot Learning', desc: 'Task puro = reward! Fail = loss', color: '#10b981', type: 'Trial & Error' },
  { icon: '🎮', title: 'Game AI (AlphaGo)', desc: 'Win game = +100 points, lose = -100', color: '#06b6d4', type: 'Gaming' },
  { icon: '🚗', title: 'Self-Driving Car', desc: 'Safe driving = reward, crash = penalty', color: '#ec4899', type: 'Simulation' },
  { icon: '📺', title: 'Recommendation System', desc: 'User clicked = reward, skipped = loss', color: '#f59e0b', type: 'Interactive' },
]

/* ══════════════════════════════════════════════════════
   LINEAR VS LOGISTIC REGRESSION — CONTENT DATA
   ══════════════════════════════════════════════════════ */
const LIN_LOG_SECTIONS = [
  { id: 'overview', label: 'Overview', icon: '🎯' },
  { id: 'linear', label: 'Linear', icon: '📈' },
  { id: 'logistic', label: 'Logistic', icon: '📉' },
  { id: 'comparison', label: 'Compare', icon: '⚖️' },
]

const LINEAR_EXAMPLES = [
  { icon: '🏠', title: 'House Pricing', desc: 'Predict exact price (₹)', color: '#3b82f6', type: 'Continuous' },
  { icon: '🌡️', title: 'Weather', desc: 'Predict exact temp (°C)', color: '#8b5cf6', type: 'Continuous' },
  { icon: '📈', title: 'Stock Forecast', desc: 'Predict future price', color: '#10b981', type: 'Continuous' },
  { icon: '🚗', title: 'Car Mileage', desc: 'Predict exact km/l', color: '#f59e0b', type: 'Continuous' },
]

const LOGISTIC_EXAMPLES = [
  { icon: '📧', title: 'Spam Filter', desc: 'Spam (1) or Safe (0)', color: '#ef4444', type: 'Category' },
  { icon: '🏥', title: 'Medical Diagnosis', desc: 'Sick (1) or Healthy (0)', color: '#ec4899', type: 'Category' },
  { icon: '💳', title: 'Fraud Detection', desc: 'Fraud (1) or Legit (0)', color: '#06b6d4', type: 'Category' },
  { icon: '🌧️', title: 'Rain Predictor', desc: 'Yes Rain (1) or No (0)', color: '#f59e0b', type: 'Category' },
]

const LIN_LOG_COMPARISON = [
  { aspect: 'Goal', lin: 'Predict a Number', log: 'Predict a Category (Yes/No)' },
  { aspect: 'Question', lin: '"Kitna?" (How much?)', log: '"Kounsa?" (Which one?)' },
  { aspect: 'Output Type', lin: 'Continuous (e.g., ₹50k, 22°C)', log: 'Discrete (e.g., 0 or 1)' },
  { aspect: 'Graph Shape', lin: 'Straight Line (/)', log: 'S-Curve (Sigmoid)' },
  { aspect: 'Equation Tool', lin: 'Real numbers (-∞ to +∞)', log: 'Probabilities (0 to 1)' },
]

/* ══════════════════════════════════════════════════════
   COMPONENTS
   ══════════════════════════════════════════════════════ */

/* ─── FLOATING PARTICLES ─── */
function Particles() {
  return (
    <div className="particles">
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
          }}
        />
      ))}
    </div>
  )
}

/* ─── TOPIC CARD (Home Grid) ─── */
function TopicCard({ topic, index, onClick }) {
  return (
    <motion.div
      className={`topic-card ${topic.status === 'coming' ? 'locked' : ''}`}
      style={{ '--g1': topic.gradient[0], '--g2': topic.gradient[1] }}
      initial={{ opacity: 0, y: 40, rotateX: -8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: index * 0.08, type: 'spring', damping: 16 }}
      whileHover={topic.status === 'live' ? { y: -8, scale: 1.02, rotateX: 2 } : {}}
      onClick={() => topic.status === 'live' && onClick(topic.id)}
    >
      <div className="tc-glow" />
      <div className="tc-shine" />
      <div className="tc-content">
        <div className="tc-ep">EP {String(topic.ep).padStart(2, '0')}</div>
        <div className="tc-icon">{topic.status === 'coming' ? '🔒' : topic.icon}</div>
        <h3 className="tc-title">{topic.status === 'coming' ? 'Coming Soon' : topic.title}</h3>
        <p className="tc-sub">{topic.status === 'coming' ? 'Stay tuned for the next topic!' : topic.subtitle}</p>
        {topic.status === 'live' && <div className="tc-badge live">Explore →</div>}
      </div>
    </motion.div>
  )
}

/* ─── 3D PIPELINE NODE ─── */
function PipelineNode({ node, index, total }) {
  return (
    <motion.div
      className="pipe-node"
      style={{ '--pn-color': node.color }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.12, type: 'spring', damping: 14 }}
      whileHover={{ scale: 1.08, y: -6 }}
    >
      <div className="pn-ring" />
      <div className="pn-icon">{node.icon}</div>
      <div className="pn-name">{node.name}</div>
      <div className="pn-sub">{node.sub}</div>
      {index < total - 1 && (
        <motion.div
          className="pn-connector"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: index * 0.12 + 0.08, duration: 0.3 }}
        >
          <div className="pn-conn-line" />
          <div className="pn-conn-dot" />
        </motion.div>
      )}
    </motion.div>
  )
}

/* ─── EXAMPLE CARD ─── */
function ExampleCard({ item, index }) {
  return (
    <motion.div
      className="example-card"
      style={{ '--ec-color': item.color }}
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.1, type: 'spring', damping: 16 }}
      whileHover={{ y: -4, scale: 1.03 }}
    >
      <div className="ec-icon">{item.icon}</div>
      <div className="ec-info">
        <div className="ec-title">{item.title}</div>
        <div className="ec-desc">{item.desc}</div>
      </div>
      <div className="ec-type">{item.type}</div>
    </motion.div>
  )
}

/* ─── ANIMATED SCATTER PLOT ─── */
function ScatterViz({ clustered }) {
  const dots = [
    { sx: 18, sy: 72, cx: 22, cy: 22, c: 0 },
    { sx: 65, sy: 18, cx: 18, cy: 30, c: 0 },
    { sx: 82, sy: 55, cx: 25, cy: 18, c: 0 },
    { sx: 38, sy: 85, cx: 20, cy: 35, c: 0 },
    { sx: 12, sy: 40, cx: 15, cy: 26, c: 0 },
    { sx: 45, sy: 30, cx: 52, cy: 22, c: 1 },
    { sx: 72, sy: 42, cx: 48, cy: 30, c: 1 },
    { sx: 30, sy: 58, cx: 55, cy: 18, c: 1 },
    { sx: 88, sy: 25, cx: 50, cy: 35, c: 1 },
    { sx: 55, sy: 70, cx: 52, cy: 26, c: 1 },
    { sx: 78, sy: 80, cx: 82, cy: 22, c: 2 },
    { sx: 92, sy: 38, cx: 78, cy: 30, c: 2 },
    { sx: 60, sy: 90, cx: 85, cy: 18, c: 2 },
    { sx: 95, sy: 75, cx: 80, cy: 35, c: 2 },
    { sx: 75, sy: 60, cx: 82, cy: 26, c: 2 },
  ]
  const colors = ['#10b981', '#06b6d4', '#ec4899']
  const labels = ['Group A', 'Group B', 'Group C']

  return (
    <div className="scatter-viz">
      <div className="sv-axes">
        <div className="sv-y-label">Feature 2</div>
        <div className="sv-x-label">Feature 1</div>
      </div>
      {dots.map((d, i) => (
        <motion.div
          key={i}
          className="sv-dot"
          style={{ '--dc': clustered ? colors[d.c] : 'rgba(255,255,255,0.3)' }}
          animate={{
            left: `${clustered ? d.cx : d.sx}%`,
            top: `${clustered ? d.cy : d.sy}%`,
          }}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: 'spring', damping: 12, delay: i * 0.03 }}
        />
      ))}
      {clustered &&
        [
          { x: 20, y: 26, color: colors[0] },
          { x: 51, y: 26, color: colors[1] },
          { x: 81, y: 26, color: colors[2] },
        ].map((c, i) => (
          <motion.div
            key={`ring-${i}`}
            className="sv-ring"
            style={{ left: `${c.x}%`, top: `${c.y}%`, borderColor: `${c.color}40` }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
          />
        ))}
      {clustered && labels.map((l, i) => (
        <motion.div
          key={`label-${i}`}
          className="sv-clabel"
          style={{ left: `${[20, 51, 81][i]}%`, color: colors[i] }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 + i * 0.1 }}
        >
          {l}
        </motion.div>
      ))}
    </div>
  )
}

/* ─── CAT/DOG VISUAL ─── */
function CatDogViz() {
  const data = [
    { e: '🐱', l: 'Cat', c: '#f59e0b' }, { e: '🐶', l: 'Dog', c: '#3b82f6' },
    { e: '🐱', l: 'Cat', c: '#f59e0b' }, { e: '🐶', l: 'Dog', c: '#3b82f6' },
    { e: '🐱', l: 'Cat', c: '#f59e0b' }, { e: '🐶', l: 'Dog', c: '#3b82f6' },
  ]
  return (
    <div className="catdog-viz">
      <div className="cd-grid">
        {data.map((d, i) => (
          <motion.div
            key={i}
            className="cd-card"
            style={{ '--cd-c': d.c }}
            initial={{ opacity: 0, rotateY: -20, scale: 0.8 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={{ delay: i * 0.07, type: 'spring', damping: 14 }}
          >
            <span className="cd-emoji">{d.e}</span>
            <span className="cd-label">{d.l}</span>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="cd-arrow"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="cd-arrow-line" />
        <div className="cd-arrow-text">Train Model</div>
        <div className="cd-arrow-line" />
      </motion.div>
      <motion.div
        className="cd-result"
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.7, type: 'spring' }}
      >
        <div className="cd-result-icon">🐱</div>
        <div className="cd-result-label">New Photo →</div>
        <div className="cd-result-pred">Cat <span>92%</span></div>
      </motion.div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   TOPIC VIEW
   ══════════════════════════════════════════════════════ */
function TopicView({ topicId, onBack }) {
  const [section, setSection] = useState('overview')
  const [clustered, setClustered] = useState(false)

  const topic = TOPICS.find(t => t.id === topicId)

  return (
    <div className="topic-view">
      <div className="tv-topbar">
        <button className="tv-back" onClick={onBack}>← Back to Dashboard</button>
        <div className="tv-title-row">
          <span className="tv-ep">EP {String(topic?.ep).padStart(2, '0')}</span>
          <h1 className="tv-title">{topic?.title}</h1>
        </div>
      </div>

      {topicId === 'ml-types' && <SupervisedUnsupervisedSection section={section} setSection={setSection} clustered={clustered} setClustered={setClustered} />}
      {topicId === 'linear-regression' && <LinearLogisticSection section={section} setSection={setSection} />}
      {topicId === 'overfitting' && <OverUnderFitSection section={section} setSection={setSection} />}
      {topicId === 'vector-less-rag' && <VectorLessRagSection section={section} setSection={setSection} />}
    </div>
  )
}



/* ══════════════════════════════════════════════════════
   SUPERVISED VS UNSUPERVISED SECTION
   ══════════════════════════════════════════════════════ */
function SupervisedUnsupervisedSection({ section, setSection, clustered, setClustered }) {
  return (
    <div className="tv-content">
      <div className="tv-tabs">
        {SUP_UNSUP_SECTIONS.map((s) => (
          <button
            key={s.id}
            className={`tv-tab ${section === s.id ? 'active' : ''}`}
            onClick={() => setSection(s.id)}
          >
            <span className="tv-tab-icon">{s.icon}</span>
            {s.label}
          </button>
        ))}
      </div>

      <div className="tv-content-inner">
        <AnimatePresence mode="wait">
          {section === 'overview' && (
            <motion.div key="overview" className="tv-section" {...fadeInOut}>
              <div className="overview-hero">
                <motion.div className="oh-card sup" {...cardAnim(0)}>
                  <div className="oh-glow sup" />
                  <div className="oh-icon">👨‍🏫</div>
                  <h2>Supervised Learning</h2>
                  <p>Data has <strong>correct answers</strong> (labels). Model learns input → output mapping.</p>
                  <div className="oh-tags">
                    <span className="oh-tag">Classification</span>
                    <span className="oh-tag">Regression</span>
                  </div>
                </motion.div>

                <div className="oh-vs">
                  <div className="oh-vs-line" />
                  <span>VS</span>
                  <div className="oh-vs-line" />
                </div>

                <motion.div className="oh-card unsup" {...cardAnim(0.15)}>
                  <div className="oh-glow unsup" />
                  <div className="oh-icon">🔍</div>
                  <h2>Unsupervised Learning</h2>
                  <p>Data has <strong>no labels</strong>. Model discovers hidden patterns and structure.</p>
                  <div className="oh-tags">
                    <span className="oh-tag">Clustering</span>
                    <span className="oh-tag">PCA</span>
                  </div>
                </motion.div>
              </div>

              <motion.div className="insight-box" {...cardAnim(0.3)}>
                <div className="ib-icon">💡</div>
                <div>
                  <strong>The key question:</strong> Does your data have correct answers?
                  <br />
                  <span className="ib-dim">Yes → Supervised &nbsp;|&nbsp; No → Unsupervised</span>
                </div>
              </motion.div>

              <motion.div className="oh-grid-4" {...cardAnim(0.35)}>
                <motion.div className="oh-card-4 ss-card-overview" {...cardAnim(0.36)}>
                  <div className="oh-icon">🟡</div>
                  <h3>Semi-Supervised</h3>
                  <p>Thoda labeled, thoda unlabeled data. Best of both!</p>
                  <div className="oh-tags">
                    <span className="oh-tag">10% Labeled</span>
                    <span className="oh-tag">90% Unlabeled</span>
                  </div>
                </motion.div>

                <motion.div className="oh-card-4 rl-card-overview" {...cardAnim(0.37)}>
                  <div className="oh-icon">🎮</div>
                  <h3>Reinforcement</h3>
                  <p>Learn through rewards. Khel-khel mein seekhna!</p>
                  <div className="oh-tags">
                    <span className="oh-tag">Rewards</span>
                    <span className="oh-tag">Actions</span>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div className="demo-section" {...cardAnim(0.4)}>
                <h3 className="ds-title">🐱 Supervised Example: Cat vs Dog Classifier</h3>
                <CatDogViz />
              </motion.div>

              <motion.div className="demo-section" {...cardAnim(0.5)}>
                <div className="ds-header">
                  <h3 className="ds-title">🫧 Unsupervised Example: Customer Clustering</h3>
                  <button
                    className={`ds-toggle ${clustered ? 'on' : ''}`}
                    onClick={() => setClustered(!clustered)}
                  >
                    {clustered ? '🔄 Scatter' : '▶ Run K-Means'}
                  </button>
                </div>
                <ScatterViz clustered={clustered} />
              </motion.div>
            </motion.div>
          )}

          {section === 'supervised' && (
            <motion.div key="supervised" className="tv-section" {...fadeInOut}>
              <motion.h3 className="section-heading sup" {...cardAnim(0)}>
                👨‍🏫 Supervised Learning Pipeline
              </motion.h3>
              <motion.p className="section-desc" {...cardAnim(0.05)}>
                The model trains- [x] Build the `RagSimulator` UI (Query Input, Path A VS Path B visualization)
- [x] Add state logic to toggle between Vector Search (Semantics/Hallucination) and PageIndex (Tree Search) for new, unseen data.
              </motion.p>

              <div className="pipeline-3d">
                {SUP_PIPELINE.map((node, i) => (
                  <PipelineNode key={i} node={node} index={i} total={SUP_PIPELINE.length} />
                ))}
              </div>

              <motion.div className="code-block" {...cardAnim(0.3)}>
                <div className="cb-header">
                  <span className="cb-dot red" /><span className="cb-dot yellow" /><span className="cb-dot green" />
                  <span className="cb-title">supervised_learning.py</span>
                </div>
                <pre className="cb-code">
{`from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

# Step 1: Split labeled data
X_train, X_test, y_train, y_test = train_test_split(X, y)

# Step 2: Train model with labels (supervised!)
model = RandomForestClassifier()
model.fit(X_train, y_train)    # ← teacher gives answers

# Step 3: Predict on new data
predictions = model.predict(X_test)
accuracy = model.score(X_test, y_test)  # 94.2% ✅`}
                </pre>
              </motion.div>

              <motion.h4 className="sub-heading" {...cardAnim(0.35)}>Real-World Examples</motion.h4>
              <div className="examples-grid">
                {SUP_EXAMPLES.map((item, i) => (
                  <ExampleCard key={i} item={item} index={i} />
                ))}
              </div>
            </motion.div>
          )}

          {section === 'unsupervised' && (
            <motion.div key="unsupervised" className="tv-section" {...fadeInOut}>
              <motion.h3 className="section-heading unsup" {...cardAnim(0)}>
                🔍 Unsupervised Learning Pipeline
              </motion.h3>
              <motion.p className="section-desc" {...cardAnim(0.05)}>
                No labels, no teacher. The model must discover hidden structure — groups, patterns, anomalies — by itself from the raw data.
              </motion.p>

              <div className="pipeline-3d">
                {UNSUP_PIPELINE.map((node, i) => (
                  <PipelineNode key={i} node={node} index={i} total={UNSUP_PIPELINE.length} />
                ))}
              </div>

              <motion.div className="code-block" {...cardAnim(0.3)}>
                <div className="cb-header">
                  <span className="cb-dot red" /><span className="cb-dot yellow" /><span className="cb-dot green" />
                  <span className="cb-title">unsupervised_learning.py</span>
                </div>
                <pre className="cb-code">
{`from sklearn.cluster import KMeans

# No labels! Just raw features
customers = load_data()  # columns: age, spending, frequency

# Let the algorithm find groups
kmeans = KMeans(n_clusters=3)
kmeans.fit(customers)      # ← no y_labels given!

# Discover segments
labels = kmeans.labels_    # [0, 2, 1, 0, 2, 1, ...]
# Cluster 0: Budget Shoppers
# Cluster 1: Premium Buyers
# Cluster 2: Occasional Visitors`}
                </pre>
              </motion.div>

              <motion.h4 className="sub-heading" {...cardAnim(0.35)}>Real-World Examples</motion.h4>
              <div className="examples-grid">
                {UNSUP_EXAMPLES.map((item, i) => (
                  <ExampleCard key={i} item={item} index={i} />
                ))}
              </div>
            </motion.div>
          )}

          {section === 'semi-supervised' && (
            <motion.div key="semi-supervised" className="tv-section" {...fadeInOut}>
              <motion.h3 className="section-heading ss" {...cardAnim(0)}>
                🟡 Semi-Supervised Learning
              </motion.h3>
              <motion.p className="section-desc" {...cardAnim(0.05)}>
                Best of both worlds: learn from labeled (10%) AND unlabeled (90%) data. Perfect when labels are expensive!
              </motion.p>

              <div className="ss-comparison">
                <motion.div className="ss-card labeled-card" {...cardAnim(0.1)}>
                  <div className="ss-card-header">📌 Labeled Data (10%)</div>
                  <div className="ss-card-visual">
                    <div className="label-item">📷 Google Photo</div>
                    <div className="label-item">✅ Face: Praveen</div>
                    <div className="label-item">✅ Tag: Friend</div>
                  </div>
                  <p className="ss-card-desc">Teacher ne likha: "Yeh Praveen hai, Face recognize karo"</p>
                </motion.div>

                <motion.div className="ss-plus" {...cardAnim(0.15)}>+</motion.div>

                <motion.div className="ss-card unlabeled-card" {...cardAnim(0.2)}>
                  <div className="ss-card-header">🔄 Unlabeled Data (90%)</div>
                  <div className="ss-card-visual">
                    <div className="unlabel-item">📷 Photo</div>
                    <div className="unlabel-item">❓ ???</div>
                    <div className="unlabel-item">❓ ???</div>
                    <div className="unlabel-item">📷 Photo</div>
                  </div>
                  <p className="ss-card-desc">Machine khud observe kare aur seekhe!</p>
                </motion.div>
              </div>

              <motion.div className="insight-box ss" {...cardAnim(0.3)}>
                <div className="ib-icon">💡</div>
                <div>
                  <strong>The Magic:</strong> Model labeled data se seekhta hai, phir unlabeled data pe apply karta hai. Itna simple!
                </div>
              </motion.div>

              <motion.h4 className="sub-heading" {...cardAnim(0.35)}>Real-World Examples</motion.h4>
              <div className="examples-grid">
                {SEMI_EXAMPLES.map((item, i) => (
                  <ExampleCard key={i} item={item} index={i} />
                ))}
              </div>

              <motion.div className="code-block" {...cardAnim(0.5)}>
                <div className="cb-header">
                  <span className="cb-dot red" /><span className="cb-dot yellow" /><span className="cb-dot green" />
                  <span className="cb-title">semi_supervised.py</span>
                </div>
                <pre className="cb-code">
{`# Thoda labeled (10%), thoda unlabeled (90%)
X_labeled = load_labeled_data()      # 100 labeled photos
X_unlabeled = load_unlabeled_data()  # 900 unlabeled photos

# Combine both
X_combined = [X_labeled, X_unlabeled]

# Train on full dataset
model = SemiSupervisedModel()
model.fit(X_combined)  # ← labeled + unlabeled TOGETHER!

# Result: Better accuracy with less labels`}
                </pre>
              </motion.div>
            </motion.div>
          )}

          {section === 'reinforcement' && (
            <motion.div key="reinforcement" className="tv-section" {...fadeInOut}>
              <motion.h3 className="section-heading rl" {...cardAnim(0)}>
                🎮 Reinforcement Learning
              </motion.h3>
              <motion.p className="section-desc" {...cardAnim(0.05)}>
                Learn by doing! Take actions, get rewards/penalties, and improve your strategy. Just like a game!
              </motion.p>

              <div className="rl-comparison">
                <motion.div className="rl-step-card" {...cardAnim(0.1)}>
                  <div className="rl-step-icon">🤖</div>
                  <div className="rl-step-title">ACTION</div>
                  <p>Machine karega kya?</p>
                  <div className="rl-example">Ek move karo</div>
                </motion.div>

                <motion.div className="rl-step-arrow" {...cardAnim(0.12)}>➜</motion.div>

                <motion.div className="rl-step-card" {...cardAnim(0.14)}>
                  <div className="rl-step-icon">⚡</div>
                  <div className="rl-step-title">RESULT</div>
                  <p>Kya hua?</p>
                  <div className="rl-example">Move successful!</div>
                </motion.div>

                <motion.div className="rl-step-arrow" {...cardAnim(0.16)}>➜</motion.div>

                <motion.div className="rl-step-card" {...cardAnim(0.18)}>
                  <div className="rl-step-icon">🎁</div>
                  <div className="rl-step-title">REWARD</div>
                  <p>Good ya Bad?</p>
                  <div className="rl-example">+10 points!</div>
                </motion.div>

                <motion.div className="rl-step-arrow" {...cardAnim(0.2)}>➜</motion.div>

                <motion.div className="rl-step-card" {...cardAnim(0.22)}>
                  <div className="rl-step-icon">🧠</div>
                  <div className="rl-step-title">LEARN</div>
                  <p>Strategy improve!</p>
                  <div className="rl-example">Better next time</div>
                </motion.div>
              </div>

              <motion.div className="rl-analogy-box" {...cardAnim(0.3)}>
                <h4>🐕 Dog Training Analogy</h4>
                <div className="rl-analogy-cards">
                  <div className="analogy-card">
                    <div className="ac-icon">👨‍🏫</div>
                    <p><strong>Dog ko command:</strong> "Baitho!"</p>
                  </div>
                  <div className="analogy-arrow">→</div>
                  <div className="analogy-card">
                    <div className="ac-icon">🐶</div>
                    <p><strong>Dog baith gaya:</strong> Good action!</p>
                  </div>
                  <div className="analogy-arrow">→</div>
                  <div className="analogy-card">
                    <div className="ac-icon">🍖</div>
                    <p><strong>Treat diya:</strong> +100 reward!</p>
                  </div>
                </div>
                <p className="analogy-note">Dog seekh gaya: "Baithe = treat" → Next time baithe! <strong>RL exactly yahi hai!</strong></p>
              </motion.div>

              <motion.h4 className="sub-heading" {...cardAnim(0.4)}>Real-World Examples</motion.h4>
              <div className="examples-grid">
                {RL_EXAMPLES.map((item, i) => (
                  <ExampleCard key={i} item={item} index={i} />
                ))}
              </div>

              <motion.div className="code-block" {...cardAnim(0.55)}>
                <div className="cb-header">
                  <span className="cb-dot red" /><span className="cb-dot yellow" /><span className="cb-dot green" />
                  <span className="cb-title">reinforcement_learning.py</span>
                </div>
                <pre className="cb-code">
{`# Reinforcement Learning: Learn by doing!
agent = RLAgent()
environment = GameEnv()

while training:
    # Action: Agent kya kare?
    action = agent.act(state)
    
    # Result: Kya hua?
    next_state, reward = environment.step(action)
    # reward = +100 (win) ya -100 (lose)
    
    # Learning: Strategy improve karo
    agent.remember(state, action, reward, next_state)
    agent.learn()  # ← Reward se seekh raha hai!

# Result: Agent khud strategies discover karta hai!`}
                </pre>
              </motion.div>
            </motion.div>
          )}

          {section === 'comparison' && (
            <motion.div key="comparison" className="tv-section" {...fadeInOut}>
              <motion.h3 className="section-heading compare" {...cardAnim(0)}>
                ⚖️ Head-to-Head Comparison
              </motion.h3>

              <div className="compare-table">
                <div className="cmp-header">
                  <div className="cmp-cell cmp-aspect" />
                  <div className="cmp-cell cmp-sup">👨‍🏫 Supervised</div>
                  <div className="cmp-cell cmp-unsup">🔍 Unsupervised</div>
                </div>
                {COMPARISON_DATA.map((row, i) => (
                  <motion.div
                    key={i}
                    className={`cmp-row ${i % 2 === 0 ? 'even' : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08, type: 'spring', damping: 18 }}
                  >
                    <div className="cmp-cell cmp-aspect">{row.aspect}</div>
                    <div className="cmp-cell cmp-sup">{row.sup}</div>
                    <div className="cmp-cell cmp-unsup">{row.unsup}</div>
                  </motion.div>
                ))}
              </div>

              <div className="formula-row">
                <motion.div className="formula-card sup" {...cardAnim(0.4)}>
                  <div className="fc-label">Supervised</div>
                  <code className="fc-code">model.fit(X, <span className="fc-hl">y</span>) → predict</code>
                  <div className="fc-note">Needs X (features) AND y (labels)</div>
                </motion.div>
                <motion.div className="formula-card unsup" {...cardAnim(0.5)}>
                  <div className="fc-label">Unsupervised</div>
                  <code className="fc-code">model.fit(X) → discover</code>
                  <div className="fc-note">Only needs X (features). No labels.</div>
                </motion.div>
              </div>

              <motion.div className="summary-box" {...cardAnim(0.6)}>
                <div className="sb-icon">🎯</div>
                <div className="sb-text">
                  <strong>Remember:</strong> Supervised = Teacher gives answers | Unsupervised = Discover patterns | Semi-Supervised = Mix both | Reinforcement = Learn via rewards
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   VISUALIZATIONS FOR LINEAR & LOGISTIC
   ══════════════════════════════════════════════════════ */
function LinearMileageSim() {
  const [weight, setWeight] = useState(3000)
  const [hp, setHp] = useState(150)
  const [aero, setAero] = useState(5) // 1-10 (Boxy to Sleek)
  const [hybrid, setHybrid] = useState(false)
  
  const [isDriving, setIsDriving] = useState(false)
  const [mpgResult, setMpgResult] = useState(null)

  // MPG = Baseline - (Weight * 0.005) - (HP * 0.05) + (Aero * 1.5) + (Hybrid * 15)
  const predictedMpg = Math.max(0, Math.round(45 - (0.005 * weight) - (0.05 * hp) + (aero * 1.5) + (hybrid ? 15 : 0)))

  // Visual interpolations for the car
  const carWidth = 140 + ((weight - 2000) / 3000) * 80;
  const carSpoil = hp > 250;
  const hpRed = Math.min(255, 50 + hp);
  
  // Aero rounding logic (Boxy -> Sleek)
  const baseCurve = 10;
  const frontCurve = baseCurve + (aero * 3); // More sleek as aero increases
  const borderRadiusStyle = `${baseCurve}px ${frontCurve}px 5px 5px`;

  const handleDrive = () => {
    setIsDriving(true)
    setMpgResult(null)
    setTimeout(() => {
      setMpgResult(predictedMpg)
      setIsDriving(false)
    }, 2500)
  }

  return (
    <div className="gamified-sim">
      <div className="gs-header lin">
        <div className="gs-icon">🏎️</div>
        <h3>Car Mileage Predictor</h3>
      </div>
      
      <div className="hs-body car-sim">
        <div className="hs-controls tr-controls" style={{flex: '0 0 280px'}}>
          <div className="hs-group">
            <label>Weight: {weight} lbs</label>
            <input type="range" min="2000" max="5000" step="100" value={weight} onChange={e => setWeight(Number(e.target.value))} className="gs-slider lin" disabled={isDriving} />
          </div>
          
          <div className="hs-group">
            <label>Horsepower: {hp} hp</label>
            <input type="range" min="100" max="400" step="10" value={hp} onChange={e => setHp(Number(e.target.value))} className="gs-slider lin" disabled={isDriving} />
          </div>

          <div className="hs-group">
            <label>Aerodynamics: {aero}/10 {aero > 7 ? 'Sleek 🌬️' : aero < 4 ? 'Boxy 📦' : ''}</label>
            <input type="range" min="1" max="10" step="1" value={aero} onChange={e => setAero(Number(e.target.value))} className="gs-slider lin" disabled={isDriving} />
          </div>

          <div className="hs-group">
            <label style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'}}>
              <input type="checkbox" checked={hybrid} onChange={e => setHybrid(e.target.checked)} disabled={isDriving} style={{width: 'auto', accentColor: '#3b82f6'}}/>
              Hybrid Electric Assist ⚡
            </label>
          </div>
          
          <button className={`hs-btn car-btn ${isDriving ? 'loading' : ''}`} onClick={handleDrive} disabled={isDriving}>
            {isDriving ? 'Test Driving...' : 'Start Test Drive'}
          </button>
        </div>

        <div className="hs-display car-display">
          <div className="cd-environment" style={{ opacity: isDriving ? 1 : 0.8 }}>
            <div className={`cd-road ${isDriving ? 'moving' : ''}`} />
            
            <motion.div className={`cd-car ${isDriving ? 'driving' : ''}`} style={{ width: carWidth }}>
              {hybrid && <motion.div className="cdc-aura" initial={{opacity: 0.5}} animate={{opacity: 1}} transition={{repeat: Infinity, duration: 1, direction: 'alternate'}} />}
              <div className="cdc-body" style={{ background: `linear-gradient(to bottom, rgb(${hpRed}, 50, 50), #991b1b)`, borderRadius: borderRadiusStyle }}>
                {carSpoil && <div className="cdc-spoiler" />}
                <div className="cdc-window top" style={{ borderTopRightRadius: aero > 5 ? '25px' : '5px' }} />
                <div className="cdc-window mid" />
              </div>
              <div className="cdc-wheels">
                <div className={`cdc-wheel ${isDriving ? 'spinning' : ''}`} />
                <div className={`cdc-wheel ${isDriving ? 'spinning' : ''}`} />
              </div>
            </motion.div>
          </div>

          <div className="cd-hud">
            <div className={`cdh-gauge ${hybrid ? 'hybrid' : ''}`}>
              <div className="cdh-label">{hybrid ? 'BATTERY' : 'FUEL'}</div>
              <div className="cdh-bar">
                <motion.div 
                  className="cdh-fill" 
                  initial={{ height: '100%' }}
                  animate={{ height: isDriving ? '20%' : '100%' }}
                  transition={{ duration: 2.5, ease: "linear" }}
                />
              </div>
            </div>

            <AnimatePresence>
              {mpgResult !== null && !isDriving && (
                <motion.div 
                  className="cdh-result"
                  initial={{ opacity: 0, scale: 0.5, x: 50 }} animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                >
                  <div className="cdhr-val">{mpgResult}</div>
                  <div className="cdhr-lbl">MPG</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

function LogisticSpamSim() {
  const EMAILS = [
    { id: 1, sender: "Mom", subject: "Family dinner", body: "Hi honey, are you coming over for dinner this Sunday? Love, Mom", spamWords: 0 },
    { id: 2, sender: "Boss", subject: "Q3 Report", body: "Please send the Q3 financial report by EOD. Thanks.", spamWords: 0 },
    { id: 3, sender: "Unknown", subject: "URGENT: Win a Free iPhone!!!", body: "Click here to WIN a FREE iPhone right now! 100% Guaranteed Cash Prize! Claim your reward today!", spamWords: 6 },
    { id: 4, sender: "Pharmacy", subject: "Cheap Meds Discount", body: "Buy cheap meds online! Free shipping, huge discount, buy now!", spamWords: 4 }
  ]
  const [selectedId, setSelectedId] = useState(1)
  const currentEmail = EMAILS.find(e => e.id === selectedId)
  
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState(null)

  const handleScan = () => {
    setScanning(true)
    setResult(null)
    setTimeout(() => {
      // Sigmoid: 1 / (1 + e^-x), shift center to 2.5 spam words
      const xExp = (currentEmail.spamWords - 2.5) * 2; 
      const prob = 1 / (1 + Math.exp(-xExp))
      setResult({ prob: (prob * 100).toFixed(1), isSpam: prob > 0.5 })
      setScanning(false)
    }, 2000)
  }

  return (
    <div className="gamified-sim">
      <div className="gs-header log">
        <div className="gs-icon">📧</div>
        <h3>Email Spam Scanner</h3>
      </div>
      
      <div className="ss-body">
        <div className="ss-inbox">
          <div className="ss-inbox-title">Select Email to Scan:</div>
          {EMAILS.map(e => (
            <div key={e.id} className={`ss-email-item ${selectedId === e.id ? 'active' : ''}`} onClick={() => {if(!scanning) {setSelectedId(e.id); setResult(null)}}}>
              <strong>{e.sender}</strong>
              <span>{e.subject}</span>
            </div>
          ))}
          <button className={`ss-btn ${scanning ? 'loading' : ''}`} onClick={handleScan} disabled={scanning}>
            {scanning ? 'Scanning...' : 'Scan with AI'}
          </button>
        </div>

        <div className="ss-display">
          <div className="ss-email-view">
            <div className="sse-header">
              <div>From: {currentEmail.sender}</div>
              <strong>{currentEmail.subject}</strong>
            </div>
            <div className="sse-body">{currentEmail.body}</div>
            
            <AnimatePresence>
              {scanning && (
                <motion.div 
                  className="ss-laser"
                  initial={{ top: '0%' }} animate={{ top: '100%' }}
                  transition={{ duration: 1.8, ease: "linear", repeat: Infinity }}
                />
              )}
            </AnimatePresence>

            <AnimatePresence>
              {result && (
                <motion.div 
                  className={`ss-stamp ${result.isSpam ? 'spam' : 'safe'}`}
                  initial={{ scale: 3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", bounce: 0.6 }}
                >
                  {result.isSpam ? 'SPAM' : 'SAFE'}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="ss-gauge-container">
            <div className="ssg-title">Spam Probability</div>
            <div className="ssg-bar">
              <div className="ssg-fill" style={{ height: result ? `${result.prob}%` : '0%', background: result?.isSpam ? '#ef4444' : '#10b981' }} />
              <div className="ssg-threshold" />
            </div>
            <div className="ssg-value">{result ? `${result.prob}%` : '??%'}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LinearExplanation() {
  return (
    <motion.div className="model-explanation lin" initial={{opacity:0, y: 10}} animate={{opacity:1, y: 0}} transition={{delay: 0.2}}>
      <div className="me-header">
        <span className="me-icon">🧠</span> How Multivariable Linear Regression Works
      </div>
      <div className="me-body">
        <p>A Linear Regression model learns exactly how each feature (Weight, HP, Aero, Hybrid) moves the final predicted number (MPG) up or down.</p>
        <div className="formula-box" style={{fontSize: '16px'}}>
          <code>y = <span className="hl-b">b</span> - <span className="hl-m">w₁</span>x₁ - <span className="hl-m">w₂</span>x₂ + <span className="hl-m" style={{color:'#10b981'}}>w₃</span>x₃ + <span className="hl-m" style={{color:'#3b82f6'}}>w₄</span>x₄</code>
        </div>
        <ul className="me-list">
          <li><strong>y</strong>: The continuous predicted output (MPG)</li>
          <li><strong>x₁, x₂, x₃, x₄</strong>: The input features (Weight, HP, Aero, Hybrid)</li>
          <li><strong className="hl-m">w (Weights)</strong>: The model's learned rules. e.g. "For every 100 lbs of weight, mpg drops by 0.5".</li>
          <li><strong className="hl-b">b (Bias)</strong>: The baseline starting prediction.</li>
        </ul>
        <p className="me-note"><strong>The Equation:</strong> When you hit Test Drive, the machine physically runs <code>MPG = 45 - (Weight*0.005) - (HP*0.05) + (Aero*1.5) + (Hybrid*15)</code> to output the final prediction!</p>
      </div>
    </motion.div>
  )
}

function LogisticExplanation() {
  return (
    <motion.div className="model-explanation log" initial={{opacity:0, y: 10}} animate={{opacity:1, y: 0}} transition={{delay: 0.2}}>
      <div className="me-header">
        <span className="me-icon">🧠</span> How Logistic Regression Works
      </div>
      <div className="me-body">
        <p>Instead of outputting any random number, Logistic Regression <em>squeezes</em> the linear math into a probability between 0 and 1 using the <strong>Sigmoid Function</strong>.</p>
        <div className="formula-box">
          <code>P = 1 / (1 + e<sup>-z</sup>)</code>
        </div>
        <ul className="me-list">
          <li><strong>P</strong>: Probability (0% to 100%)</li>
          <li><strong>z</strong>: The underlying linear equation (<code style={{color: '#3b82f6'}}>mx + b</code>)</li>
          <li><strong>e</strong>: Euler's number (a mathematical constant)</li>
        </ul>
        <p className="me-note"><strong>Decision Boundary:</strong> If the probability <em>P</em> crosses 0.5 (50%), we classify it as Category 1 (e.g., SPAM). Otherwise, it stays Category 0 (e.g., SAFE).</p>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════
   LINEAR VS LOGISTIC SECTION
   ══════════════════════════════════════════════════════ */
function LinearLogisticSection({ section, setSection }) {
  return (
    <div className="tv-content">
      <div className="tv-tabs">
        {LIN_LOG_SECTIONS.map((s) => (
          <button
            key={s.id}
            className={`tv-tab ${section === s.id ? 'active' : ''}`}
            onClick={() => setSection(s.id)}
          >
            <span className="tv-tab-icon">{s.icon}</span>
            {s.label}
          </button>
        ))}
      </div>

      <div className="tv-content-inner">
        <AnimatePresence mode="wait">
          {section === 'overview' && (
            <motion.div key="overview" className="tv-section" {...fadeInOut}>
              <div className="overview-hero">
                <motion.div className="oh-card sup" {...cardAnim(0)}>
                  <div className="oh-glow sup" style={{background: 'radial-gradient(circle at top right, rgba(59,130,246,0.3) 0%, transparent 70%)'}} />
                  <div className="oh-icon">📈</div>
                  <h2>Linear Regression</h2>
                  <p>Predicts a <strong>Continuous Number</strong> (Quantity). e.g., How much?</p>
                  <div className="oh-tags">
                    <span className="oh-tag">Outputs a Value</span>
                  </div>
                </motion.div>

                <div className="oh-vs">
                  <div className="oh-vs-line" />
                  <span>VS</span>
                  <div className="oh-vs-line" />
                </div>

                <motion.div className="oh-card unsup" {...cardAnim(0.15)}>
                  <div className="oh-glow unsup" style={{background: 'radial-gradient(circle at top right, rgba(236,72,153,0.3) 0%, transparent 70%)'}} />
                  <div className="oh-icon">📉</div>
                  <h2>Logistic Regression</h2>
                  <p>Predicts a <strong>Category</strong> (Probability). e.g., Which one?</p>
                  <div className="oh-tags">
                    <span className="oh-tag">Outputs a Class</span>
                  </div>
                </motion.div>
              </div>

              <motion.div className="insight-box" {...cardAnim(0.3)}>
                <div className="ib-icon">💡</div>
                <div>
                  <strong>The core difference:</strong> Are you trying to find an exact number price (Linear) or deciding between two options like Spam/Not Spam (Logistic)?
                </div>
              </motion.div>
            </motion.div>
          )}

          {section === 'linear' && (
            <motion.div key="linear" className="tv-section" {...fadeInOut}>
              <motion.h3 className="section-heading" style={{color: '#3b82f6'}} {...cardAnim(0)}>
                📈 Linear Regression: "Kitna?"
              </motion.h3>
              <motion.p className="section-desc" {...cardAnim(0.05)}>
                Draws a straight line through data points to predict exact numerical values.
              </motion.p>
              
              <motion.div className="demo-section" {...cardAnim(0.1)}>
                <h3 className="ds-title">🏎️ Car Mileage Predictor</h3>
                <LinearMileageSim />
                <LinearExplanation />
              </motion.div>

              <motion.h4 className="sub-heading" {...cardAnim(0.2)}>Real-World Examples</motion.h4>
              <div className="examples-grid">
                {LINEAR_EXAMPLES.map((item, i) => (
                  <ExampleCard key={i} item={item} index={i} />
                ))}
              </div>
            </motion.div>
          )}

          {section === 'logistic' && (
            <motion.div key="logistic" className="tv-section" {...fadeInOut}>
              <motion.h3 className="section-heading" style={{color: '#ec4899'}} {...cardAnim(0)}>
                📉 Logistic Regression: "Kounsa?"
              </motion.h3>
              <motion.p className="section-desc" {...cardAnim(0.05)}>
                Uses an S-shaped curve (Sigmoid) to squeeze outcomes into probabilities between 0 and 1.
              </motion.p>
              
              <motion.div className="demo-section" {...cardAnim(0.1)}>
                <h3 className="ds-title">📧 Secure-Inbox Simulation</h3>
                <LogisticSpamSim />
                <LogisticExplanation />
              </motion.div>

              <motion.h4 className="sub-heading" {...cardAnim(0.2)}>Real-World Examples</motion.h4>
              <div className="examples-grid">
                {LOGISTIC_EXAMPLES.map((item, i) => (
                  <ExampleCard key={i} item={item} index={i} />
                ))}
              </div>
            </motion.div>
          )}

          {section === 'comparison' && (
            <motion.div key="comparison" className="tv-section" {...fadeInOut}>
              <motion.h3 className="section-heading compare" {...cardAnim(0)}>
                ⚖️ Head-to-Head Comparison
              </motion.h3>

              <div className="compare-table">
                <div className="cmp-header">
                  <div className="cmp-cell cmp-aspect" />
                  <div className="cmp-cell cmp-sup" style={{color: '#3b82f6'}}>📈 Linear</div>
                  <div className="cmp-cell cmp-unsup" style={{color: '#ec4899'}}>📉 Logistic</div>
                </div>
                {LIN_LOG_COMPARISON.map((row, i) => (
                  <motion.div
                    key={i}
                    className={`cmp-row ${i % 2 === 0 ? 'even' : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08, type: 'spring', damping: 18 }}
                  >
                    <div className="cmp-cell cmp-aspect">{row.aspect}</div>
                    <div className="cmp-cell cmp-sup">{row.lin}</div>
                    <div className="cmp-cell cmp-unsup">{row.log}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ── animation helpers ── */
const fadeInOut = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.3 },
}
const cardAnim = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, type: 'spring', damping: 18 },
})

/* ══════════════════════════════════════════════════════
   HOME — Dashboard Grid
   ══════════════════════════════════════════════════════ */
function Home({ onOpenTopic }) {
  return (
    <div className="home">
      <div className="home-hero">
        <motion.div
          className="hh-badge"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 14 }}
        >
          🤖 AI/ML Series
        </motion.div>
        <motion.h1
          className="hh-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Learn Machine Learning
          <br />
          <span className="hh-gradient">Visually.</span>
        </motion.h1>
        <motion.p
          className="hh-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          From zero to hero — interactive, visual, bilkul basic se. Click a topic to explore.
        </motion.p>
      </div>

      <div className="topics-grid">
        {TOPICS.map((topic, i) => (
          <TopicCard key={topic.id} topic={topic} index={i} onClick={onOpenTopic} />
        ))}
      </div>

      <motion.div
        className="home-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        {[
          { val: '6+', label: 'Topics Planned' },
          { val: 'Zero', label: 'Prerequisites' },
          { val: '100%', label: 'Visual Learning' },
          { val: '∞', label: 'Practice' },
        ].map((s, i) => (
          <div key={i} className="hs-stat">
            <div className="hs-val">{s.val}</div>
            <div className="hs-label">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   MAIN APP
   ══════════════════════════════════════════════════════ */
export default function App() {
  const [view, setView] = useState('home')

  return (
    <div className="app">
      <Particles />

      <header className="header">
        <div className="h-brand" onClick={() => setView('home')} style={{ cursor: 'pointer' }}>
          <div className="h-logo">🧠</div>
          <div className="h-text">
            <span className="h-name">FATAcode</span>
            <span className="h-tag">AI/ML Visual Series</span>
          </div>
        </div>
        <div className="h-actions">
          {view !== 'home' && (
            <motion.button
              className="h-btn"
              onClick={() => setView('home')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              ← Dashboard
            </motion.button>
          )}
        </div>
      </header>

      <main className="main-content">
        <AnimatePresence mode="wait">
          {view === 'home' ? (
            <motion.div key="home" {...fadeInOut}>
              <Home onOpenTopic={(id) => setView(id)} />
            </motion.div>
          ) : (
            <motion.div key={view} {...fadeInOut}>
              <TopicView topicId={view} onBack={() => setView('home')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   VECTOR-LESS RAG SECTION
   ══════════════════════════════════════════════════════ */
function VectorLessRagSection({ section, setSection }) {
  const RAG_SECTIONS = [
    { id: 'overview', label: 'Overview', icon: '🎯' },
    { id: 'simulation', label: 'RAG Simulator', icon: '🌳' },
  ]
  return (
    <div className="tv-content">
      <div className="tv-tabs">
        {RAG_SECTIONS.map(s => (
          <button
            key={s.id}
            className={`tv-tab ${section === s.id ? 'active' : ''}`}
            onClick={() => setSection(s.id)}
          >
            <span className="tv-tab-icon">{s.icon}</span> {s.label}
          </button>
        ))}
      </div>
      
      <div className="tv-content-inner">
        <AnimatePresence mode="wait">
          {section === 'overview' && (
            <motion.div key="ov" className="tv-section" {...fadeInOut}>
              <motion.div className="insight-box" style={{marginBottom: '20px'}} {...cardAnim(0)}>
                <div className="ib-icon">📖</div>
                <div>
                  <strong style={{fontSize: '16px', display: 'block', marginBottom: '8px', color: '#fff'}}>Theory: What is RAG? (Retrieval-Augmented Generation)</strong>
                  AI models only know their past training data. <strong>RAG</strong> is the technique of giving the AI a private database to search through so it can read facts before generating an answer. But <em>how</em> it searches changes everything.
                </div>
              </motion.div>

              <div className="overview-hero">
                <motion.div className="oh-card" style={{borderColor: '#94a3b8'}} {...cardAnim(0.1)}>
                  <div className="oh-icon">🧠</div>
                  <h2 style={{color: '#94a3b8'}}>1. LLM Only (No RAG)</h2>
                  <p>Answers straight from pre-trained memory. Great for general knowledge, but often <strong>hallucinates</strong> when asked about private corporate data or recent events.</p>
                </motion.div>

                <motion.div className="oh-card" style={{borderColor: '#3b82f6'}} {...cardAnim(0.2)}>
                  <div className="oh-icon">🔍</div>
                  <h2 style={{color: '#3b82f6'}}>2. Vector RAG (Chunks)</h2>
                  <p>Chops documents into small text 'chunks' (e.g., Fixed-size, Overlapping, Semantic) and searches by <strong>semantic similarity</strong>. Often grabs the wrong chunk if words sound similar but contexts don't match.</p>
                </motion.div>
                
                <motion.div className="oh-card" style={{borderColor: '#10b981', transform: 'scale(1.05)', zIndex: 10}} {...cardAnim(0.3)}>
                  <div className="oh-icon">🌳</div>
                  <h2 style={{color: '#10b981'}}>3. PageIndex (Tree Search)</h2>
                  <p>Builds a <strong>Hierarchical Tree Index</strong> (Table of Contents). The LLM actively reasons through the tree structure to find the precise 100% factual context.</p>
                </motion.div>
              </div>

              <motion.div className="insight-box" {...cardAnim(0.4)} style={{marginTop: '20px'}}>
                <div className="ib-icon">💡</div>
                <div>
                  <strong>The RAG Evolution:</strong> Instead of relying on "vibes" (Vectors/Chunks), VectifyAI's <strong>PageIndex</strong> turns documents into a Table-of-Contents tree, allowing the LLM to dynamically search and reason without losing the big picture.
                </div>
              </motion.div>
            </motion.div>
          )}
          {section === 'simulation' && (
            <motion.div key="sim" className="tv-section" {...fadeInOut}>
              <RagSimulator />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function RagSimulator() {
  const [queryObj, setQueryObj] = useState({ q: 'What was Q3 Revenue in the 2023 Acme Report?', ans: '' })
  const [searchType, setSearchType] = useState('vector') // 'vector' or 'graph'
  const [isSearching, setIsSearching] = useState(false)
  const [dbResult, setDbResult] = useState(null)

  const handleSearch = () => {
    setIsSearching(true)
    setDbResult(null)
    setQueryObj(prev => ({...prev, ans: ''}))
    
    // Simulate DB latency
    setTimeout(() => {
      if (searchType === 'vector') {
        setDbResult({
          type: 'Vector Embedding (Cosine)',
          chunk: '"...we are thrilled with the Q3 Revenue for the 2022 Acme subdivision, which hit $5M..."',
          match: 'Semantic Match: 92%',
          color: '#3b82f6',
          icon: '🔍',
          issue: 'Wrong Year/Subdivision retrieved due to similar wording.'
        })
        
        // Simulate LLM latency
        setTimeout(() => {
          setQueryObj(prev => ({...prev, ans: 'Based on the context, the Q3 Revenue was $5M.'}))
          setIsSearching(false)
        }, 1200)

      } else {
        setDbResult({
          type: 'PageIndex (Tree Reasoning)',
          chunk: '[2023 Report] ➡️ [Financials] ➡️ [Q3] ➡️ "Revenue: $150M"',
          match: 'Logical Tree Navigation',
          color: '#10b981',
          icon: '🌳',
          issue: 'Maintained global structure, found exact 2023 global metric.'
        })
        
        setTimeout(() => {
          setQueryObj(prev => ({...prev, ans: 'The Q3 Revenue in the 2023 Acme Report is $150M.'}))
          setIsSearching(false)
        }, 1200)
      }
    }, 1500)
  }

  return (
    <div className="gamified-sim rag-sim">
      <div className="rs-header">
        <div className="rs-controls">
          <button className={`rs-toggle ${searchType === 'vector' ? 'active v' : ''}`} onClick={() => setSearchType('vector')} disabled={isSearching}>
            🔍 Vector (Chunks)
          </button>
          <button className={`rs-toggle ${searchType === 'graph' ? 'active g' : ''}`} onClick={() => setSearchType('graph')} disabled={isSearching}>
            🌳 PageIndex (Tree Search)
          </button>
        </div>
      </div>

      <div className="rs-body">
        
        {/* User Stage */}
        <div className="rs-stage user-stage">
          <div className="stage-title">1. User Prompt</div>
          <div className="chat-bubble user">
             User: "{queryObj.q}"
          </div>
          <button className={`hs-btn ${isSearching ? 'loading' : ''}`} style={{marginTop: '15px'}} onClick={handleSearch} disabled={isSearching}>
            {isSearching ? 'Retrieving Context...' : 'Run Query'}
          </button>
        </div>

        <div className="rs-arrows">
          <div className={`rs-flow-line ${isSearching ? 'flowing' : ''}`} style={{borderColor: searchType === 'vector' ? '#3b82f6' : '#10b981'}} />
        </div>

        {/* Database Retrieval Stage */}
        <div className="rs-stage db-stage">
          <div className="stage-title">2. Retrieval (RAG)</div>
          
          <div className="db-visual-container">
            {searchType === 'vector' ? (
              <div className="vector-pool">
                 {[...Array(12)].map((_, i) => (
                   <motion.div 
                     key={`vp-${i}`}
                     className={`v-chunk ${isSearching && i === 7 ? 'target' : ''}`}
                     animate={{ y: [0, Math.random()*10 - 5, 0], x: [0, Math.random()*10 - 5, 0] }}
                     transition={{ repeat: Infinity, duration: 2 + Math.random()*2 }}
                   />
                 ))}
                 {isSearching && (
                   <motion.div className="v-scanner"
                     initial={{ top: 0, opacity: 0 }}
                     animate={{ top: '100%', opacity: [0, 1, 1, 0] }}
                     transition={{ duration: 1.5 }}
                   />
                 )}
              </div>
            ) : (
              <div className="tree-index">
                <div className={`t-node root ${isSearching ? 'active' : ''}`}>Document</div>
                <div className="t-branches-level-1">
                  <div className="t-edge left" />
                  <div className={`t-edge center ${isSearching ? 'active' : ''}`} />
                  <div className="t-edge right" />
                </div>
                <div className="t-row">
                  <div className="t-node">Intro</div>
                  <div className={`t-node ${isSearching ? 'active' : ''}`}>Finance</div>
                  <div className="t-node">Legal</div>
                </div>
                <div className="t-branches-level-2">
                  <div className={`t-edge center ${isSearching ? 'active' : ''}`} />
                </div>
                <div className="t-row">
                  <div className={`t-node leaf ${isSearching ? 'active' : ''}`}>Q3 Rev</div>
                </div>
              </div>
            )}
            
            <div className={`db-base ${searchType}`}>
               <div className="db-icon">{searchType === 'vector' ? '🔍' : '🌳'}</div>
               <div className="db-lbl">{searchType === 'vector' ? 'Vector DB' : 'Tree Index'}</div>
            </div>
          </div>

          <AnimatePresence>
            {dbResult && (
              <motion.div 
                className="db-retrieved-chunk"
                initial={{opacity:0, scale:0.8, y:20}} 
                animate={{opacity:1, scale:1, y:0}}
                style={{borderColor: dbResult.color}}
              >
                 <div className="dbr-type" style={{color: dbResult.color}}>{dbResult.icon} {dbResult.type}</div>
                 <div className="dbr-chunk">{dbResult.chunk}</div>
                 <div className="dbr-meta">
                   <span className="dbr-match">{dbResult.match}</span>
                 </div>
                 <div className="dbr-issue">{dbResult.issue}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="rs-arrows">
          <div className={`rs-flow-line ${dbResult && isSearching ? 'flowing' : ''}`} style={{borderColor: '#8b5cf6'}} />
        </div>

        {/* LLM Stage */}
        <div className="rs-stage llm-stage">
          <div className="stage-title">3. Generation (LLM)</div>
          <div className="ai-brain-icon">🧠</div>
          
          <div className="chat-bubble ai" style={{minHeight: '60px'}}>
             {queryObj.ans ? (
               <span style={{color: searchType === 'vector' ? '#ef4444' : '#10b981'}}>
                 {searchType === 'vector' ? '❌ Hallucination: ' : '✅ Factual: '}
                 {queryObj.ans}
               </span>
             ) : (
               <span style={{color: '#64748b'}}>{isSearching ? (dbResult ? 'Generating...' : 'Waiting for context...') : 'Ready for prompt.'}</span>
             )}
          </div>
        </div>

      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   OVERFITTING vs UNDERFITTING SECTION
   ══════════════════════════════════════════════════════ */
function OverUnderFitSection({ section, setSection }) {
  const OVERFIT_SECTIONS = [
    { id: 'overview', label: 'Overview', icon: '🎯' },
    { id: 'simulation', label: 'Exam Simulator', icon: '🎮' },
  ]
  return (
    <div className="tv-content">
      <div className="tv-tabs">
        {OVERFIT_SECTIONS.map(s => (
          <button
            key={s.id}
            className={`tv-tab ${section === s.id ? 'active' : ''}`}
            onClick={() => setSection(s.id)}
          >
            <span className="tv-tab-icon">{s.icon}</span> {s.label}
          </button>
        ))}
      </div>
      
      <div className="tv-content-inner">
        <AnimatePresence mode="wait">
          {section === 'overview' && (
            <motion.div key="ov" className="tv-section" {...fadeInOut}>
              <div className="overview-hero">
                <motion.div className="oh-card" style={{borderColor: '#94a3b8'}} {...cardAnim(0)}>
                  <div className="oh-glow" style={{background: 'radial-gradient(circle at top right, rgba(148,163,184,0.3) 0%, transparent 70%)'}} />
                  <div className="oh-icon">😴</div>
                  <h2 style={{color: '#94a3b8'}}>Underfitting</h2>
                  <p><strong>The Lazy Student:</strong> Didn't study enough. Fails both the practice test and the real exam.</p>
                  <div className="oh-tags"><span className="oh-tag" style={{color: '#94a3b8', borderColor: '#94a3b8'}}>Too Simple</span></div>
                </motion.div>

                <motion.div className="oh-card" style={{borderColor: '#10b981', transform: 'scale(1.05)', zIndex: 10}} {...cardAnim(0.15)}>
                  <div className="oh-glow" style={{background: 'radial-gradient(circle at top right, rgba(16,185,129,0.3) 0%, transparent 70%)'}} />
                  <div className="oh-icon">🧑‍🎓</div>
                  <h2 style={{color: '#10b981'}}>Good Fit</h2>
                  <p><strong>The Smart Student:</strong> Understands the core concepts. Passes both practice and real exams.</p>
                  <div className="oh-tags"><span className="oh-tag" style={{color: '#10b981', borderColor: '#10b981'}}>Generalizes Well</span></div>
                </motion.div>
                
                <motion.div className="oh-card" style={{borderColor: '#ef4444'}} {...cardAnim(0.3)}>
                  <div className="oh-glow" style={{background: 'radial-gradient(circle at top right, rgba(239,68,68,0.3) 0%, transparent 70%)'}} />
                  <div className="oh-icon">🤯</div>
                  <h2 style={{color: '#ef4444'}}>Overfitting</h2>
                  <p><strong>The "Ratta Maar":</strong> Memorized the textbook word-for-word, but fails the surprise exam.</p>
                  <div className="oh-tags"><span className="oh-tag" style={{color: '#ef4444', borderColor: '#ef4444'}}>Too Complex</span></div>
                </motion.div>
              </div>

              <motion.div className="insight-box" {...cardAnim(0.45)}>
                <div className="ib-icon">💡</div>
                <div>
                  <strong>The Goal:</strong> In Machine Learning, our goal is to find the "Good Fit" sweet spot where the model <strong>understands</strong> patterns instead of just memorizing the training data.
                </div>
              </motion.div>
            </motion.div>
          )}
          {section === 'simulation' && (
            <motion.div key="sim" className="tv-section" {...fadeInOut}>
              <ExamSimulator />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function ExamSimulator() {
  const [studyTime, setStudyTime] = useState(50) // 0-100
  const [isTesting, setIsTesting] = useState(false)

  // Logic calculation
  const getScores = (st) => {
    // Training Score goes up somewhat linearly, caps at 100
    const train = Math.min(100, Math.round((st / 80) * 100))
    
    // Test Score follows train until a sweet spot, then drops off due to overfitting
    let test = train;
    if (st > 60) {
      test = Math.max(20, Math.round(75 - ((st - 60) * 1.8)));
    }
    if (st > 85) {
      test = Math.max(10, Math.round(45 - ((st - 85) * 2)));
    }

    let status = 'Underfitting';
    let icon = '😴';
    let color = '#94a3b8';
    let msg = "Model hasn't learned enough. It's failing both Training and Test data.";

    if (st > 30 && st <= 75) {
      status = 'Good Fit';
      icon = '🧑‍🎓';
      color = '#10b981';
      msg = "Model understands the concepts! It generalizes well to New Test data.";
    } else if (st > 75) {
      status = 'Overfitting';
      icon = '🤯';
      color = '#ef4444';
      msg = "Model memorized the Training data word-for-word, but fails completely on New Test data! (Ratta Maar)";
    }

    return { train, test, status, icon, color, msg };
  }

  const { train, test, status, icon, color, msg } = getScores(studyTime);

  const handleTest = () => {
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
    }, 1500)
  }

  return (
    <div className="gamified-sim">
      <div className="gs-header ouf">
        <div className="gs-icon">📚</div>
        <h3>The "Ratta Maar" Exam Simulator</h3>
      </div>
      
      <div className="hs-body ouf-sim">
         <div className="hs-controls">
            <div className="hs-group">
               <label>Study Time (Model Complexity): {studyTime}%</label>
               <input type="range" min="0" max="100" value={studyTime} onChange={(e) => setStudyTime(Number(e.target.value))} className="gs-slider ouf" disabled={isTesting} />
            </div>
            
            <div className="exam-status-card" style={{borderColor: color, background: `${color}15`}}>
              <div className="esc-title" style={{color}}>{status}</div>
              <div className="esc-msg">{msg}</div>
            </div>

            <button className={`hs-btn ouf-btn ${isTesting ? 'loading' : ''}`} onClick={handleTest} disabled={isTesting} style={{background: color}}>
              {isTesting ? 'Taking Exam...' : 'Take the Final Exam'}
            </button>
         </div>
         
         <div className="hs-display ouf-display">
            <div className="ouf-student-area">
              <motion.div 
                className="ouf-student" 
                animate={{ scale: isTesting ? [1, 1.1, 1] : 1, rotate: isTesting ? [-5, 5, 0] : 0 }}
                style={{ background: color, boxShadow: `0 0 20px ${color}50` }}
              >
                 <div className="oufs-emoji">{icon}</div>
              </motion.div>
              {studyTime > 75 && !isTesting && <div className="ouf-sweat">💧</div>}
              {studyTime > 75 && !isTesting && <div className="ouf-sweat s2">💧</div>}
              <div className="ouf-book">{isTesting ? '📝' : '📖'}</div>
            </div>

            <div className="ouf-scores">
              <div className="score-col">
                <div className="sc-val">{train}%</div>
                <div className="sc-lbl">Practice Test<br/>(Training Data)</div>
                <div className="sc-bar"><div className="sc-fill" style={{height: `${train}%`, background: '#3b82f6'}} /></div>
              </div>
              <div className="score-col">
                <div className="sc-val">{isTesting ? '...' : `${test}%`}</div>
                <div className="sc-lbl">Final Exam<br/>(New Test Data)</div>
                <div className="sc-bar"><div className="sc-fill" style={{height: isTesting ? '0%' : `${test}%`, background: color}} /></div>
              </div>
            </div>
         </div>
      </div>
    </div>
  )
}
