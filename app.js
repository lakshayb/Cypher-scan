// CypherScan Neural-Powered Security Intelligence System
// Global Application State Management

class CypherScanState {
    constructor() {
        this.isAuthenticated = false;
        this.currentAgent = null;
        this.currentPage = 'command';
        this.activeScans = new Map();
        this.filteredThreats = [];
        this.cypherScore = 847;
        this.neuralActivity = [];
        this.agents = [
            {
                id: 'demo',
                password: 'demo',
                name: 'Agent Alpha'
            }
        ];
        
        // Import application data from JSON
        this.data = {
            brandIdentity: {
                name: "CypherScan",
                tagline: "Neural-Powered Security Intelligence",
                version: "1.0.0-Neural",
                theme: "quantum-cyber"
            },
            securityMetrics: {
                cypherScore: 847,
                maxCypherScore: 1000,
                threatVelocity: -12.5,
                attackSurfaceDensity: 0.34,
                securityEntropy: 0.67,
                neuralTrustIndex: 94.2,
                quantumStability: 89.7
            },
            threatIntelligence: [
                {
                    id: "CYPH-2024-ALPHA",
                    title: "Neural Injection in Authentication Matrix",
                    classification: "Quantum Critical",
                    cypherRisk: 9.9,
                    threatVector: "Authentication Bypass",
                    emergencePattern: "SQL-injection-evolved",
                    affectedNodes: ["auth-matrix", "user-validation"],
                    securityDNA: "ATTCCG-VULNER-GENCODE",
                    aiAnalysis: "This neural-evolved threat exhibits quantum properties allowing simultaneous multi-state exploitation",
                    remediationPath: "quantum-patch-sequence-alpha",
                    discoveredAt: "2025-08-26T07:15:23.847Z"
                },
                {
                    id: "CYPH-2024-BETA",
                    title: "Quantum Entangled XSS in Data Streams",
                    classification: "Neural High",
                    cypherRisk: 8.7,
                    threatVector: "Cross-Dimensional Scripting",
                    emergencePattern: "xss-quantum-evolution",
                    affectedNodes: ["data-stream", "neural-processor"],
                    securityDNA: "GCTAAG-SCRIPT-MUTATION",
                    aiAnalysis: "Exhibits multi-dimensional script execution across parallel data streams",
                    remediationPath: "neural-sanitization-protocol",
                    discoveredAt: "2025-08-26T08:42:11.236Z"
                },
                {
                    id: "CYPH-2024-GAMMA",
                    title: "Cryptographic Genome Corruption",
                    classification: "Neural Medium",
                    cypherRisk: 7.2,
                    threatVector: "Quantum Key Degradation",
                    emergencePattern: "encryption-entropy-decay",
                    affectedNodes: ["crypto-engine", "key-matrix"],
                    securityDNA: "ATCGTA-CRYPTO-CORRUPT",
                    aiAnalysis: "Gradual cryptographic strength degradation through quantum decoherence",
                    remediationPath: "quantum-key-restoration",
                    discoveredAt: "2025-08-26T09:18:45.592Z"
                }
            ],
            neuralScans: [
                {
                    id: "NSCAN-ALPHA-001",
                    target: "quantum-app.cyphertech.io",
                    scanType: "Quantum Vulnerability Scan",
                    status: "Neural Processing Complete",
                    startedAt: "2025-08-26T06:30:00Z",
                    completedAt: "2025-08-26T07:15:00Z",
                    duration: "45m 23s",
                    quantumState: "Superposition Resolved",
                    threatsDiscovered: 17,
                    cypherScoreImpact: -23,
                    neuralConfidence: 97.8
                },
                {
                    id: "NSCAN-BETA-002",
                    target: "neural-api.cyberdyne.net",
                    scanType: "Neural Pattern Recognition",
                    status: "Threat DNA Sequencing",
                    startedAt: "2025-08-26T10:00:00Z",
                    progress: 73,
                    quantumState: "Entanglement Active",
                    estimatedCompletion: "2025-08-26T10:42:00Z"
                }
            ],
            scanProfiles: [
                {
                    id: "quantum-deep",
                    name: "Quantum Deep Scan",
                    description: "Multi-dimensional threat analysis using quantum algorithms",
                    neuralLayers: 12,
                    quantumDepth: "Subatomic",
                    estimatedTime: "35-50 minutes",
                    icon: "⧬"
                },
                {
                    id: "neural-pattern",
                    name: "Neural Pattern Recognition",
                    description: "AI-powered anomaly detection with learning capabilities",
                    neuralLayers: 8,
                    adaptiveMode: "Enabled",
                    estimatedTime: "20-35 minutes",
                    icon: "◈"
                },
                {
                    id: "dna-sequence",
                    name: "Security DNA Sequencing",
                    description: "Genetic-style analysis of application security structure",
                    genomeMarkers: 247,
                    mutationSensitivity: "High",
                    estimatedTime: "40-60 minutes",
                    icon: "⚛"
                },
                {
                    id: "cypher-decrypt",
                    name: "Cypher Decryption Analysis",
                    description: "Advanced cryptographic implementation assessment",
                    algorithmCoverage: "RSA, AES, ECC, Quantum-resistant",
                    cryptoDepth: "Mathematical Analysis",
                    estimatedTime: "25-40 minutes",
                    icon: "🔐"
                }
            ],
            aiPersonality: {
                name: "ARIA",
                fullName: "Adaptive Risk Intelligence Assistant",
                personality: "Helpful cybersecurity expert with quantum computing knowledge",
                capabilities: ["Threat Analysis", "Risk Explanation", "Remediation Guidance", "Security Education"],
                specializations: ["Quantum Cryptography", "Neural Networks", "Advanced Persistent Threats", "Zero-Day Analysis"]
            }
        };
        
        this.filteredThreats = [...this.data.threatIntelligence];
        this.initializeNeuralActivity();
    }
    
    initializeNeuralActivity() {
        this.neuralActivity = [
            "Quantum entanglement established with target systems",
            "Neural pattern recognition algorithms updated",
            "Threat DNA sequencing completed for 3 new samples",
            "ARIA intelligence corpus expanded by 247 threat vectors",
            "Cypher Score recalculated: +12 points gained",
            "Neural network optimization: 94.2% efficiency achieved"
        ];
    }
    
    updateCypherScore(change) {
        this.cypherScore = Math.max(0, Math.min(1000, this.cypherScore + change));
        this.data.securityMetrics.cypherScore = this.cypherScore;
        this.updateScoreDisplay();
    }
    
    updateScoreDisplay() {
        const scoreElements = document.querySelectorAll('#cypherScore, #mainCypherScore');
        scoreElements.forEach(element => {
            if (element) {
                element.textContent = this.cypherScore;
            }
        });
    }
}

// Initialize global state
const cypherState = new CypherScanState();

// Utility Functions
function $(id) {
    return document.getElementById(id);
}

function show(element) {
    if (typeof element === 'string') element = $(element);
    if (element) element.classList.remove('hidden');
}

function hide(element) {
    if (typeof element === 'string') element = $(element);
    if (element) element.classList.add('hidden');
}

function toggle(element, className = 'hidden') {
    if (typeof element === 'string') element = $(element);
    if (element) element.classList.toggle(className);
}

// Cypher Initialization Sequence
function initializeCypherSystem() {
    console.log('🔬 CypherScan Neural Systems Initializing...');
    
    // Animate ASCII logo glitch effect
    const asciiLogo = $('asciiLogo');
    if (asciiLogo) {
        setTimeout(() => {
            asciiLogo.style.animation = 'cypherGlitch 0.5s ease-in-out 3';
        }, 1000);
    }
    
    // Progress through initialization phases
    const initTexts = [
        "Initializing Neural Networks...",
        "Establishing Quantum Entanglement...", 
        "Loading Threat Intelligence Database...",
        "Calibrating Security DNA Analyzers...",
        "Activating ARIA Assistant...",
        "Neural Systems Online"
    ];
    
    const initTextElement = document.querySelector('.init-text');
    let textIndex = 0;
    
    const textInterval = setInterval(() => {
        if (initTextElement && textIndex < initTexts.length) {
            initTextElement.textContent = initTexts[textIndex];
            textIndex++;
        } else {
            clearInterval(textInterval);
            setTimeout(() => {
                hide('cypherInit');
                show('authPortal');
            }, 1000);
        }
    }, 500);
}

// Authentication System
function handleAuthSubmit(event) {
    event.preventDefault();
    const email = $('email').value.trim();
    const password = $('password').value.trim();
    const confirmPassword = $('confirmPassword').value.trim();
    const submitBtn = $('authSubmit');
    const isLoginMode = $('authTitle').textContent.includes('Authentication Required');

    if (!email || !password) {
        alert('Agent ID and Neural Key are required.');
        return;
    }

    const originalText = submitBtn.querySelector('.btn-text').textContent;
    submitBtn.querySelector('.btn-text').textContent = isLoginMode ? 'Engaging Neural Interface...' : 'Initializing Profile...';
    submitBtn.disabled = true;

    setTimeout(() => {
        if (isLoginMode) {
            // Login Mode
            const agent = cypherState.agents.find(a => a.id === email && a.password === password);
            if (agent) {
                cypherState.isAuthenticated = true;
                cypherState.currentAgent = agent;
                hide('authPortal');
                show('commandCenter');
                initializeCommandCenter();
                console.log('🔓 Neural authentication successful for Agent:', agent.name);
            } else {
                alert('Invalid Agent ID or Neural Key.');
            }
        } else {
            // Registration Mode
            if (password !== confirmPassword) {
                alert('Neural Keys do not match.');
            } else if (cypherState.agents.some(a => a.id === email)) {
                alert('Agent ID already exists.');
            } else {
                const newAgent = {
                    id: email,
                    password: password,
                    name: `Agent ${email.split('@')[0] || 'Newbie'}`
                };
                cypherState.agents.push(newAgent);
                alert('Agent profile initialized successfully. Please log in.');
                toggleAuthMode(); // Switch to login mode
            }
        }

        // Reset form and button
        $('authForm').reset();
        submitBtn.querySelector('.btn-text').textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}


function toggleAuthMode() {
    const authTitle = $('authTitle');
    const authSubmit = $('authSubmit');
    const authModeText = $('authModeText');
    const authModeLink = $('authModeLink');
    const confirmPasswordGroup = $('confirmPasswordGroup');
    
    const isLoginMode = authTitle.textContent.includes('Authentication Required');
    
    if (isLoginMode) {
        authTitle.textContent = 'Initialize Agent Profile';
        authSubmit.querySelector('.btn-text').textContent = 'Create Neural Agent';
        authModeText.textContent = 'Already have an agent profile?';
        authModeLink.textContent = 'Neural Authentication';
        show(confirmPasswordGroup);
    } else {
        authTitle.textContent = 'Neural Authentication Required';
        authSubmit.querySelector('.btn-text').textContent = 'Engage Neural Interface';
        authModeText.textContent = 'New to CypherScan?';
        authModeLink.textContent = 'Initialize Agent Profile';
        hide(confirmPasswordGroup);
    }
}

function logoutAgent() {
    cypherState.isAuthenticated = false;
    cypherState.currentAgent = null;
    hide('commandCenter');
    hide('agentMenu');
    show('authPortal');
    console.log('🔒 Agent disconnected from neural network');
}

// Command Center Initialization
function initializeCommandCenter() {
    if (cypherState.currentAgent) {
        document.querySelector('.agent-name').textContent = cypherState.currentAgent.name;
    }
    updateNeuralMetrics();
    renderNeuralActivity();
    renderThreatChart();
    startNeuralAnimations();
    console.log('⚡ Command Center neural systems online');
}

function updateNeuralMetrics() {
    const metrics = cypherState.data.securityMetrics;
    
    // Update metric displays
    const updates = [
        ['mainCypherScore', metrics.cypherScore],
        ['threatVelocity', metrics.threatVelocity],
        ['neuralTrust', metrics.neuralTrustIndex + '%'],
        ['quantumStability', metrics.quantumStability + '%'],
        ['cypherScore', metrics.cypherScore]
    ];
    
    updates.forEach(([id, value]) => {
        const element = $(id);
        if (element) element.textContent = value;
    });
}

function renderNeuralActivity() {
    const activityStream = $('neuralActivity');
    if (!activityStream) return;
    
    activityStream.innerHTML = cypherState.neuralActivity.map(activity => `
        <div class="activity-item">
            <span class="activity-timestamp">[${new Date().toLocaleTimeString()}]</span>
            ${activity}
        </div>
    `).join('');
}

function renderThreatChart() {
    const ctx = $('threatChart');
    if (!ctx) return;
    
    // Clear existing chart
    if (window.threatChartInstance) {
        window.threatChartInstance.destroy();
    }
    
    const chartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Quantum Critical',
                data: [2, 1, 3, 2, 1, 2, 1],
                backgroundColor: '#1FB8CD',
                borderColor: '#1FB8CD',
                tension: 0.4
            },
            {
                label: 'Neural High',
                data: [5, 4, 6, 5, 3, 4, 5],
                backgroundColor: '#FFC185',
                borderColor: '#FFC185',
                tension: 0.4
            },
            {
                label: 'Neural Medium',
                data: [3, 2, 4, 3, 2, 3, 4],
                backgroundColor: '#B4413C',
                borderColor: '#B4413C',
                tension: 0.4
            }
        ]
    };

    window.threatChartInstance = new Chart(ctx, {
        type: 'line',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(107, 70, 193, 0.2)' },
                    ticks: { color: '#10B981' }
                },
                x: {
                    grid: { color: 'rgba(107, 70, 193, 0.2)' },
                    ticks: { color: '#10B981' }
                }
            },
            plugins: {
                legend: {
                    labels: { color: '#10B981' }
                }
            }
        }
    });
}

function startNeuralAnimations() {
    // Start threat radar animation
    const threatRadar = $('threatRadar');
    if (threatRadar) {
        setInterval(() => {
            const blip = threatRadar.querySelector('.radar-blip');
            if (blip && Math.random() < 0.3) {
                blip.style.top = Math.random() * 40 + 10 + 'px';
                blip.style.left = Math.random() * 40 + 10 + 'px';
            }
        }, 2000);
    }
    
    // Add periodic neural activity updates
    setInterval(() => {
        addNeuralActivity();
    }, 30000);
}

function addNeuralActivity(activity) {
    const defaultActivities = [
        "Neural pattern recognition scan completed",
        "Quantum threat correlation analysis updated", 
        "Security DNA mutation detected and cataloged",
        "ARIA assistant knowledge base expanded",
        "Threat velocity recalculated: improving trend",
        "Neural network optimization cycle complete"
    ];
    
    const newActivity = activity || defaultActivities[Math.floor(Math.random() * defaultActivities.length)];
    cypherState.neuralActivity.unshift(newActivity);
    cypherState.neuralActivity = cypherState.neuralActivity.slice(0, 6); // Keep only latest 6
    
    if (cypherState.currentPage === 'command') {
        renderNeuralActivity();
    }
}

// Navigation System
function switchPage(pageName) {
    console.log('🔄 Switching to neural page:', pageName);
    
    // Update navigation
    document.querySelectorAll('.menu-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = $(`${pageName}Page`);
    if (targetPage) {
        targetPage.classList.add('active');
        cypherState.currentPage = pageName;
        
        // Initialize page-specific content
        setTimeout(() => {
            switch(pageName) {
                case 'command':
                    initializeCommandCenter();
                    break;
                case 'quantum':
                    renderScanProfiles();
                    break;
                case 'threats':
                    renderThreatIntelligence();
                    break;
                case 'dna':
                    initializeSecurityDNA();
                    break;
                case 'neural':
                    renderNeuralScans();
                    break;
                case 'ai':
                    initializeARIA();
                    break;
            }
        }, 50);
    }
}

// Quantum Scanner System
function renderScanProfiles() {
    const scanProfiles = $('scanProfiles');
    if (!scanProfiles) return;
    
    scanProfiles.innerHTML = cypherState.data.scanProfiles.map(profile => `
        <div class="scan-profile-card" onclick="selectScanProfile('${profile.id}')">
            <div class="profile-header">
                <div class="profile-icon">${profile.icon}</div>
                <div>
                    <h3 class="profile-title">${profile.name}</h3>
                </div>
            </div>
            <p class="profile-description">${profile.description}</p>
            <div class="profile-stats">
                <span>Neural Layers: ${profile.neuralLayers || 'N/A'}</span>
                <span>Time: ${profile.estimatedTime}</span>
            </div>
        </div>
    `).join('');
}

function selectScanProfile(profileId) {
    const profile = cypherState.data.scanProfiles.find(p => p.id === profileId);
    if (profile) {
        // Pre-select the profile in the modal
        setTimeout(() => {
            const scanProfileSelect = $('scanProfile');
            if (scanProfileSelect) {
                scanProfileSelect.value = profileId;
            }
        }, 100);
        showQuantumScanModal();
    }
}

function showQuantumScanModal() {
    // Populate scan profile options
    const scanProfileSelect = $('scanProfile');
    if (scanProfileSelect) {
        scanProfileSelect.innerHTML = '<option value="">Select Neural Configuration</option>' +
            cypherState.data.scanProfiles.map(profile => 
                `<option value="${profile.id}">${profile.name}</option>`
            ).join('');
    }
    
    show('quantumScanModal');
}

function closeQuantumScanModal() {
    hide('quantumScanModal');
}

function startQuantumScan(event) {
    event.preventDefault();
    
    const target = $('scanTarget').value;
    const profileId = $('scanProfile').value;
    const designation = $('scanDesignation').value;
    
    if (!target || !profileId) {
        alert('Please specify target and neural configuration');
        return;
    }
    
    const profile = cypherState.data.scanProfiles.find(p => p.id === profileId);
    const scanId = 'NSCAN-' + Date.now();
    
    const scan = {
        id: scanId,
        target,
        scanType: profile.name,
        designation: designation || `Operation ${profile.name}`,
        status: 'Neural Processing',
        startedAt: new Date().toISOString(),
        progress: 0,
        profile: profile
    };
    
    cypherState.activeScans.set(scanId, scan);
    
    closeQuantumScanModal();
    showScanProgress(scan);
    simulateNeuralScan(scanId);
    
    // Reset form
    $('quantumScanForm').reset();
    
    addNeuralActivity(`Quantum scan initiated: ${target}`);
}

function showScanProgress(scan) {
    $('scanningTarget').textContent = `Neural Scanning: ${scan.target}`;
    $('scanStatus').textContent = 'Initializing quantum entanglement...';
    $('neuralProgress').style.width = '0%';
    $('scanPercentage').textContent = '0%';
    $('scanLogs').innerHTML = '<div class="log-line">>>> Initializing neural networks...</div>';
    
    show('scanProgressModal');
}

function simulateNeuralScan(scanId) {
    const scan = cypherState.activeScans.get(scanId);
    if (!scan) return;
    
    const progressSteps = [
        { progress: 15, status: 'Quantum entanglement established...', log: 'Neural probe deployed to target quantum space' },
        { progress: 30, status: 'Security DNA extraction in progress...', log: 'Genetic markers identified: 247 security genes found' },
        { progress: 45, status: 'Threat pattern recognition active...', log: 'Neural networks analyzing 12,847 attack vectors' },
        { progress: 60, status: 'Cypher decryption analysis running...', log: 'Quantum cryptographic analysis: 94.2% confidence' },
        { progress: 75, status: 'Cross-dimensional vulnerability mapping...', log: 'Multi-state threat correlation complete' },
        { progress: 90, status: 'Neural validation and quantum verification...', log: 'ARIA assistant reviewing findings' },
        { progress: 100, status: 'Neural processing complete', log: 'Scan finished - Cypher Score impact calculated' }
    ];
    
    let stepIndex = 0;
    const interval = setInterval(() => {
        if (stepIndex >= progressSteps.length) {
            clearInterval(interval);
            completeNeuralScan(scanId);
            return;
        }
        
        const step = progressSteps[stepIndex];
        scan.progress = step.progress;
        
        // Update UI
        $('neuralProgress').style.width = step.progress + '%';
        $('scanPercentage').textContent = step.progress + '%';
        $('scanStatus').textContent = step.status;
        
        // Add log entry
        const scanLogs = $('scanLogs');
        if (scanLogs) {
            const logEntry = document.createElement('div');
            logEntry.className = 'log-line';
            logEntry.textContent = `[${new Date().toLocaleTimeString()}] ${step.log}`;
            scanLogs.appendChild(logEntry);
            scanLogs.scrollTop = scanLogs.scrollHeight;
        }
        
        stepIndex++;
    }, 3000);
}

function completeNeuralScan(scanId) {
    const scan = cypherState.activeScans.get(scanId);
    if (!scan) return;
    
    scan.status = 'Neural Processing Complete';
    scan.completedAt = new Date().toISOString();
    scan.threatsDiscovered = Math.floor(Math.random() * 15) + 3;
    scan.cypherScoreImpact = Math.floor(Math.random() * 20) - 10;
    scan.neuralConfidence = 85 + Math.random() * 15;
    
    // Update Cypher Score
    cypherState.updateCypherScore(scan.cypherScoreImpact);
    
    // Add to neural scans
    cypherState.data.neuralScans.unshift({
        ...scan,
        duration: generateNeuralDuration()
    });
    
    cypherState.activeScans.delete(scanId);
    
    setTimeout(() => {
        closeScanProgress();
        addNeuralActivity(`Neural scan complete: ${scan.threatsDiscovered} threats discovered`);
        alert(`🔬 Neural Processing Complete!\n\nTarget: ${scan.target}\nThreats Discovered: ${scan.threatsDiscovered}\nCypher Score Impact: ${scan.cypherScoreImpact >= 0 ? '+' : ''}${scan.cypherScoreImpact}\nNeural Confidence: ${scan.neuralConfidence.toFixed(1)}%\n\nCheck Threat Intelligence for detailed analysis.`);
    }, 2000);
}

function generateNeuralDuration() {
    const minutes = Math.floor(Math.random() * 40) + 20;
    const seconds = Math.floor(Math.random() * 60);
    return `${minutes}m ${seconds}s`;
}

function closeScanProgress() {
    hide('scanProgressModal');
}

function pauseNeuralScan() {
    alert('⏸️ Neural scan paused. Quantum entanglement maintained.');
}

function terminateNeuralScan() {
    if (confirm('⚠️ Terminate neural scan? All quantum progress will be lost.')) {
        closeScanProgress();
        alert('🛑 Neural scan terminated. Quantum entanglement severed.');
    }
}

// Threat Intelligence System
function renderThreatIntelligence() {
    const threatList = $('threatList');
    if (!threatList) return;
    
    threatList.innerHTML = cypherState.filteredThreats.map(threat => `
        <div class="threat-star" onclick="showThreatDetails('${threat.id}')">
            <div class="threat-header">
                <h3 class="threat-title">${threat.title}</h3>
                <span class="threat-classification ${threat.classification.toLowerCase().replace(' ', '-')}">${threat.classification}</span>
            </div>
            <p class="threat-description">${threat.aiAnalysis}</p>
            <div class="threat-meta">
                <span>Cypher Risk: ${threat.cypherRisk}/10</span>
                <span>Vector: ${threat.threatVector}</span>
            </div>
            <div class="threat-dna-code">${threat.securityDNA}</div>
        </div>
    `).join('');
}

function filterThreats() {
    const threatFilter = $('threatFilter');
    if (!threatFilter) return;
    
    const classification = threatFilter.value;
    
    if (classification) {
        cypherState.filteredThreats = cypherState.data.threatIntelligence.filter(
            threat => threat.classification === classification
        );
    } else {
        cypherState.filteredThreats = [...cypherState.data.threatIntelligence];
    }
    
    renderThreatIntelligence();
}

function showThreatDetails(threatId) {
    const threat = cypherState.data.threatIntelligence.find(t => t.id === threatId);
    if (!threat) return;
    
    $('threatTitle').textContent = threat.title;
    $('threatDetails').innerHTML = `
        <div class="threat-detail-grid">
            <div class="detail-section">
                <h4>Classification</h4>
                <span class="threat-classification ${threat.classification.toLowerCase().replace(' ', '-')}">${threat.classification}</span>
            </div>
            <div class="detail-section">
                <h4>Cypher Risk Score</h4>
                <span class="risk-score">${threat.cypherRisk}/10</span>
            </div>
            <div class="detail-section">
                <h4>Threat Vector</h4>
                <p>${threat.threatVector}</p>
            </div>
            <div class="detail-section">
                <h4>Security DNA</h4>
                <code class="threat-dna-code">${threat.securityDNA}</code>
            </div>
        </div>
        
        <div class="analysis-section">
            <h4>ARIA Neural Analysis</h4>
            <p>${threat.aiAnalysis}</p>
        </div>
        
        <div class="remediation-section">
            <h4>Recommended Remediation Path</h4>
            <p><code>${threat.remediationPath}</code></p>
        </div>
        
        <div class="meta-section">
            <h4>Affected Neural Nodes</h4>
            <div class="node-list">
                ${threat.affectedNodes.map(node => `<span class="neural-node">${node}</span>`).join('')}
            </div>
        </div>
        
        <div class="discovery-section">
            <h4>Discovery Timestamp</h4>
            <p>${new Date(threat.discoveredAt).toLocaleString()}</p>
        </div>
    `;
    
    show('threatModal');
}

function closeThreatModal() {
    hide('threatModal');
}

// Security DNA Analysis
function initializeSecurityDNA() {
    generateDNABasePairs();
    animateDNAHelix();
}

function generateDNABasePairs() {
    const basePairs = $('basePairs');
    if (!basePairs) return;
    
    // Generate DNA base pairs representing security architecture
    const pairs = [];
    for (let i = 0; i < 20; i++) {
        const delay = i * 0.15;
        pairs.push(`
            <div class="base-pair" style="top: ${i * 15}px; animation-delay: ${delay}s;"></div>
        `);
    }
    basePairs.innerHTML = pairs.join('');
}

function animateDNAHelix() {
    // DNA helix is animated via CSS, this function could add additional effects
    console.log('🧬 Security DNA helix visualization active');
}

// Neural Scan History
function renderNeuralScans() {
    const neuralScans = $('neuralScans');
    if (!neuralScans) return;
    
    neuralScans.innerHTML = cypherState.data.neuralScans.map(scan => `
        <div class="neural-scan-card">
            <div class="scan-header">
                <div class="scan-target">${scan.target}</div>
                <span class="scan-status ${scan.status.includes('Complete') ? 'complete' : 'processing'}">${scan.status}</span>
            </div>
            <div class="scan-details">
                <p><strong>Scan Type:</strong> ${scan.scanType}</p>
                <p><strong>Started:</strong> ${new Date(scan.startedAt).toLocaleString()}</p>
                ${scan.completedAt ? `<p><strong>Completed:</strong> ${new Date(scan.completedAt).toLocaleString()}</p>` : ''}
                ${scan.duration ? `<p><strong>Duration:</strong> ${scan.duration}</p>` : ''}
                ${scan.threatsDiscovered ? `<p><strong>Threats Discovered:</strong> ${scan.threatsDiscovered}</p>` : ''}
                ${scan.neuralConfidence ? `<p><strong>Neural Confidence:</strong> ${scan.neuralConfidence.toFixed(1)}%</p>` : ''}
                ${scan.cypherScoreImpact ? `<p><strong>Cypher Score Impact:</strong> ${scan.cypherScoreImpact >= 0 ? '+' : ''}${scan.cypherScoreImpact}</p>` : ''}
            </div>
        </div>
    `).join('');
}

// ARIA AI Assistant
function initializeARIA() {
    console.log('🤖 ARIA Neural Assistant initialized');
    // ARIA is ready for interaction
}

function sendToARIA() {
    const ariaInput = $('ariaInput');
    const ariaChat = $('ariaChat');
    
    if (!ariaInput || !ariaChat) return;
    
    const message = ariaInput.value.trim();
    if (!message) return;
    
    // Add user message
    ariaChat.innerHTML += `
        <div class="chat-message user">
            <div class="message-avatar">👤</div>
            <div class="message-content">
                <p>${message}</p>
            </div>
        </div>
    `;
    
    ariaInput.value = '';
    
    // Simulate ARIA response
    setTimeout(() => {
        const response = generateARIAResponse(message);
        ariaChat.innerHTML += `
            <div class="chat-message aria">
                <div class="message-avatar">🤖</div>
                <div class="message-content">
                    <p>${response}</p>
                </div>
            </div>
        `;
        ariaChat.scrollTop = ariaChat.scrollHeight;
    }, 1500);
    
    ariaChat.scrollTop = ariaChat.scrollHeight;
}

function generateARIAResponse(message) {
    const responses = {
        'threat': 'Based on our neural analysis, I\'ve identified several quantum-critical threats in your security posture. The most concerning is the neural injection vulnerability in your authentication matrix.',
        'cypher': `Your current Cypher Score of ${cypherState.cypherScore} indicates a strong security posture. However, I recommend focusing on quantum key degradation threats to improve further.`,
        'scan': 'I suggest running a Quantum Deep Scan for comprehensive threat detection. This profile uses 12 neural layers and provides subatomic-level analysis.',
        'dna': 'Your Security DNA shows an attack surface density of 0.34 and security entropy of 0.67. These metrics suggest room for improvement in access control architecture.',
        'help': 'I\'m ARIA, your Adaptive Risk Intelligence Assistant. I can help analyze threats, explain vulnerabilities, recommend scan profiles, and guide remediation strategies.',
        'default': 'Interesting question! Based on my neural network analysis and quantum computing capabilities, I recommend reviewing your current threat landscape and considering additional security measures.'
    };
    
    const lowerMessage = message.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return responses.default;
}

// Navigation and UI Controls
function toggleNav() {
    const nav = document.querySelector('.neural-nav');
    if (nav) nav.classList.toggle('open');
}

function toggleAgentMenu() {
    toggle('agentMenu');
}

// Event Listener Setup
function initializeEventListeners() {
    console.log('🔧 Initializing CypherScan neural interfaces...');
    
    // Authentication
    const authForm = $('authForm');
    if (authForm) {
        authForm.addEventListener('submit', handleAuthSubmit);
    }
    
    const authModeLink = $('authModeLink');
    if (authModeLink) {
        authModeLink.addEventListener('click', (e) => {
            e.preventDefault();
            toggleAuthMode();
        });
    }
    
    // Navigation
    document.querySelectorAll('.menu-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page) {
                switchPage(page);
            }
        });
    });
    
    const navToggle = $('navToggle');
    if (navToggle) {
        navToggle.addEventListener('click', toggleNav);
    }
    
    const navCollapse = $('navCollapse');
    if (navCollapse) {
        navCollapse.addEventListener('click', toggleNav);
    }
    
    // Agent profile menu
    const agentProfile = $('agentProfile');
    if (agentProfile) {
        agentProfile.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleAgentMenu();
        });
    }
    
    const logoutBtn = $('logoutAgent');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logoutAgent();
        });
    }
    
    // Quick actions
    const initQuantumScan = $('initQuantumScan');
    if (initQuantumScan) {
        initQuantumScan.addEventListener('click', showQuantumScanModal);
    }
    
    const viewThreatDNA = $('viewThreatDNA');
    if (viewThreatDNA) {
        viewThreatDNA.addEventListener('click', () => switchPage('dna'));
    }
    
    const consultARIA = $('consultARIA');
    if (consultARIA) {
        consultARIA.addEventListener('click', () => switchPage('ai'));
    }
    
    // Quantum scan modal
    const quantumScanForm = $('quantumScanForm');
    if (quantumScanForm) {
        quantumScanForm.addEventListener('submit', startQuantumScan);
    }
    
    const quantumScanClose = $('quantumScanClose');
    if (quantumScanClose) {
        quantumScanClose.addEventListener('click', closeQuantumScanModal);
    }
    
    // Scan progress modal
    const scanProgressClose = $('scanProgressClose');
    if (scanProgressClose) {
        scanProgressClose.addEventListener('click', closeScanProgress);
    }
    
    const pauseNeural = $('pauseNeural');
    if (pauseNeural) {
        pauseNeural.addEventListener('click', pauseNeuralScan);
    }
    
    const terminateNeural = $('terminateNeural');
    if (terminateNeural) {
        terminateNeural.addEventListener('click', terminateNeuralScan);
    }
    
    // Threat filter
    const threatFilter = $('threatFilter');
    if (threatFilter) {
        threatFilter.addEventListener('change', filterThreats);
    }
    
    // Threat modal
    const threatClose = $('threatClose');
    if (threatClose) {
        threatClose.addEventListener('click', closeThreatModal);
    }
    
    // ARIA Assistant
    const ariaSend = $('ariaSend');
    if (ariaSend) {
        ariaSend.addEventListener('click', sendToARIA);
    }
    
    const ariaInput = $('ariaInput');
    if (ariaInput) {
        ariaInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendToARIA();
            }
        });
    }
    
    // Combined document click listener for closing menus and modals
    document.addEventListener('click', (e) => {
        // Close modals on backdrop click
        if (e.target.classList.contains('modal')) {
            e.target.classList.add('hidden');
        }

        // Close agent menu when clicking outside
        const agentProfile = $('agentProfile');
        const agentMenu = $('agentMenu');
        
        if (agentProfile && agentMenu && !agentMenu.classList.contains('hidden') && !agentProfile.contains(e.target)) {
            agentMenu.classList.add('hidden');
        }
    });
    
    console.log('✅ Neural interfaces initialized successfully');
}

// Global function exposure
window.switchPage = switchPage;
window.selectScanProfile = selectScanProfile;
window.showThreatDetails = showThreatDetails;
window.showQuantumScanModal = showQuantumScanModal;

// Application Bootstrap
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 CypherScan Neural-Powered Security Intelligence - Booting...');
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Start initialization sequence
    setTimeout(initializeCypherSystem, 1000);
    
    console.log('⚡ CypherScan systems ready for neural engagement');
});