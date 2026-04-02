import './Research.css'

const Research = () => {
  return (
    <section id="research" className="research">
      <div className="section-header">
        <span className="section-number accent">02.</span>
        <h2 className="section-title">Research</h2>
        <div className="section-line"></div>
      </div>

      <div className="research-main">
        <div className="research-card featured">
          <div className="research-tag">Undergraduate Thesis · 2025–2026</div>
          <h3>Coronary-3D-UNet</h3>
          <p className="research-subtitle">
            A 3D Convolutional Neural Network Architecture for Early Detection 
            of Coronary Artery Blockage
          </p>
          <p className="research-desc">
            Developed a two-stage 3D-CNN pipeline with Dual-Attention mechanism 
            for segmentation and automated geometric quantification of coronary 
            artery blockage from raw CT scans.
          </p>

          <div className="research-metrics">
            <div className="metric">
              <span className="metric-value accent">84.6%</span>
              <span className="metric-label">Dice Score</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric">
              <span className="metric-value accent">83%</span>
              <span className="metric-label">Fewer Parameters</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric">
              <span className="metric-value accent">3.8M</span>
              <span className="metric-label">vs 22.6M baseline</span>
            </div>
          </div>

          <div className="research-tech">
            {['PyTorch', '3D CNN', 'Dual-Attention', 'Medical Imaging', 'CT Scans', 'BRAC University'].map(tag => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>

          <div className="research-status">
            <span className="status-dot"></span>
            <span>Manuscript in Preparation</span>
          </div>
        </div>

        <div className="research-interests">
          <h3>Research Interests</h3>
          <div className="interests-grid">
            {[
              { icon: '🧠', title: 'Medical Image Analysis', desc: 'Deep learning for automated diagnosis' },
              { icon: '🫀', title: 'Cardiovascular AI', desc: 'Coronary artery disease detection' },
              { icon: '⚡', title: 'Model Optimization', desc: 'Efficient architectures for healthcare' },
              { icon: '👁️', title: '3D Computer Vision', desc: 'Volumetric data processing' },
            ].map(item => (
              <div key={item.title} className="interest-item">
                <span className="interest-icon">{item.icon}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Research