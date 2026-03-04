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
    ep: 4,
    title: 'Linear Regression',
    subtitle: 'Predicting with y = mx + b',
    icon: '📈',
    gradient: ['#3b82f6', '#06b6d4'],
    status: 'coming',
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
   TOPIC VIEW — Supervised vs Unsupervised
   ══════════════════════════════════════════════════════ */
function TopicView({ topicId, onBack }) {
  const [section, setSection] = useState('overview')
  const [clustered, setClustered] = useState(false)

  return (
    <div className="topic-view">
      <div className="tv-topbar">
        <button className="tv-back" onClick={onBack}>← Back to Dashboard</button>
        <div className="tv-title-row">
          <span className="tv-ep">EP 01</span>
          <h1 className="tv-title">Machine Learning: 4 Types Explained</h1>
        </div>
      </div>

      <SupervisedUnsupervisedSection section={section} setSection={setSection} clustered={clustered} setClustered={setClustered} />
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
                The model trains on labeled data — every input comes with a correct answer. It learns the mapping and can predict outputs for new, unseen data.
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
