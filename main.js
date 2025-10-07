// ESP Research Platform - Main JavaScript

// Global variables
let espStates = {
    player: false,
    item: false,
    vehicle: false,
    loot: false,
    radar: false
};

let simulationRunning = false;
let simulationInterval = null;
let players = [];
let memoryVisualization = null;
let researchChart = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeMatrixBackground();
    initializeTypewriter();
    initializeTextSplitting();
    initializeMemoryVisualization();
    initializeResearchChart();
    initializeESPRangeSlider();
    createCodeRain();
    
    // Start with some demo players
    createDemoPlayers();
});

// Matrix background animation
function initializeMatrixBackground() {
    const canvas = document.getElementById('matrixCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const charArray = chars.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(26, 26, 26, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00d4ff';
        ctx.font = fontSize + 'px JetBrains Mono';
        
        for (let i = 0; i < drops.length; i++) {
            const text = charArray[Math.floor(Math.random() * charArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(drawMatrix, 35);
    
    // Resize handler
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Typewriter effect
function initializeTypewriter() {
    const typed = new Typed('#typed-text', {
        strings: [
            'Educational Research Platform',
            'Game Security Analysis',
            'Anti-Cheat Technology',
            'Memory Forensics Study',
            'ESP Detection Methods'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: false
    });
}

// Text splitting animation
function initializeTextSplitting() {
    Splitting();
    
    anime({
        targets: '[data-splitting] .char',
        translateY: [-100, 0],
        opacity: [0, 1],
        easing: 'easeOutExpo',
        duration: 1400,
        delay: anime.stagger(30)
    });
}

// ESP toggle functionality
function toggleESP(type) {
    espStates[type] = !espStates[type];
    
    const toggle = event.currentTarget;
    const toggleSwitch = toggle.querySelector('.toggle-switch');
    
    if (espStates[type]) {
        toggle.classList.add('active');
        toggleSwitch.style.transform = 'translateX(24px)';
        toggleSwitch.style.backgroundColor = '#00d4ff';
    } else {
        toggle.classList.remove('active');
        toggleSwitch.style.transform = 'translateX(0)';
        toggleSwitch.style.backgroundColor = '#fff';
    }
    
    updateESPStatus();
    updateESPDisplay();
}

// Update ESP status display
function updateESPStatus() {
    const activeESPs = Object.keys(espStates).filter(key => espStates[key]);
    const statusElement = document.getElementById('espStatus');
    
    if (activeESPs.length === 0) {
        statusElement.textContent = 'None';
    } else {
        statusElement.textContent = activeESPs.map(esp => 
            esp.charAt(0).toUpperCase() + esp.slice(1)
        ).join(', ');
    }
}

// ESP Range slider
function initializeESPRangeSlider() {
    const slider = document.getElementById('espRange');
    const rangeValue = document.getElementById('rangeValue');
    
    if (slider) {
        slider.addEventListener('input', function() {
            rangeValue.textContent = this.value + 'm';
            updateESPDisplay();
        });
    }
}

// Create demo players for simulation
function createDemoPlayers() {
    players = [];
    const simulationArea = document.getElementById('espSimulation');
    const rect = simulationArea.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const player = {
            id: i,
            x: Math.random() * (rect.width - 40) + 20,
            y: Math.random() * (rect.height - 40) + 20,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            health: Math.floor(Math.random() * 100) + 1,
            distance: Math.floor(Math.random() * 500) + 50,
            name: `Player_${i + 1}`
        };
        players.push(player);
    }
    
    updatePlayerCount();
    renderPlayers();
}

// Update player count display
function updatePlayerCount() {
    const countElement = document.getElementById('playerCount');
    if (countElement) {
        countElement.textContent = players.length;
    }
}

// Render players in simulation
function renderPlayers() {
    const entitiesContainer = document.getElementById('gameEntities');
    if (!entitiesContainer) return;
    
    entitiesContainer.innerHTML = '';
    
    players.forEach(player => {
        const playerElement = document.createElement('div');
        playerElement.className = 'player-entity';
        playerElement.style.left = player.x + 'px';
        playerElement.style.top = player.y + 'px';
        playerElement.setAttribute('data-player-id', player.id);
        
        entitiesContainer.appendChild(playerElement);
    });
}

// Update ESP display based on active features
function updateESPDisplay() {
    const overlaysContainer = document.getElementById('espOverlays');
    if (!overlaysContainer) return;
    
    overlaysContainer.innerHTML = '';
    
    const range = parseInt(document.getElementById('espRange')?.value || 500);
    
    players.forEach(player => {
        if (player.distance > range) return;
        
        if (espStates.player) {
            createPlayerESP(overlaysContainer, player);
        }
        
        if (espStates.radar) {
            createRadarESP(overlaysContainer, player);
        }
    });
}

// Create player ESP overlay
function createPlayerESP(container, player) {
    // ESP Box
    const box = document.createElement('div');
    box.className = 'esp-box';
    box.style.left = (player.x - 15) + 'px';
    box.style.top = (player.y - 15) + 'px';
    box.style.width = '30px';
    box.style.height = '30px';
    container.appendChild(box);
    
    // Distance marker
    const distance = document.createElement('div');
    distance.className = 'distance-marker';
    distance.textContent = player.distance + 'm';
    distance.style.left = (player.x + 20) + 'px';
    distance.style.top = (player.y - 10) + 'px';
    container.appendChild(distance);
    
    // Health bar
    const healthBar = document.createElement('div');
    healthBar.style.position = 'absolute';
    healthBar.style.left = (player.x - 15) + 'px';
    healthBar.style.top = (player.y - 25) + 'px';
    healthBar.style.width = '30px';
    healthBar.style.height = '4px';
    healthBar.style.background = 'rgba(255, 0, 0, 0.5)';
    healthBar.style.border = '1px solid #fff';
    
    const healthFill = document.createElement('div');
    healthFill.style.width = player.health + '%';
    healthFill.style.height = '100%';
    healthFill.style.background = player.health > 50 ? '#10b981' : '#ef4444';
    
    healthBar.appendChild(healthFill);
    container.appendChild(healthBar);
}

// Create radar ESP overlay
function createRadarESP(container, player) {
    const radar = document.createElement('div');
    radar.style.position = 'absolute';
    radar.style.top = '20px';
    radar.style.right = '20px';
    radar.style.width = '100px';
    radar.style.height = '100px';
    radar.style.border = '2px solid #00d4ff';
    radar.style.borderRadius = '50%';
    radar.style.background = 'rgba(0, 212, 255, 0.1)';
    
    const dot = document.createElement('div');
    dot.style.position = 'absolute';
    dot.style.width = '4px';
    dot.style.height = '4px';
    dot.style.background = '#ef4444';
    dot.style.borderRadius = '50%';
    dot.style.left = '48px';
    dot.style.top = '48px';
    
    radar.appendChild(dot);
    container.appendChild(radar);
}

// Simulation controls
function startSimulation() {
    if (simulationRunning) return;
    
    simulationRunning = true;
    simulationInterval = setInterval(updateSimulation, 50);
}

function pauseSimulation() {
    simulationRunning = false;
    if (simulationInterval) {
        clearInterval(simulationInterval);
        simulationInterval = null;
    }
}

function resetSimulation() {
    pauseSimulation();
    createDemoPlayers();
    updateESPDisplay();
}

// Update simulation state
function updateSimulation() {
    const simulationArea = document.getElementById('espSimulation');
    const rect = simulationArea.getBoundingClientRect();
    
    players.forEach(player => {
        // Update position
        player.x += player.vx;
        player.y += player.vy;
        
        // Bounce off walls
        if (player.x <= 0 || player.x >= rect.width - 20) {
            player.vx *= -1;
        }
        if (player.y <= 0 || player.y >= rect.height - 20) {
            player.vy *= -1;
        }
        
        // Keep within bounds
        player.x = Math.max(0, Math.min(rect.width - 20, player.x));
        player.y = Math.max(0, Math.min(rect.height - 20, player.y));
    });
    
    renderPlayers();
    updateESPDisplay();
}

// Memory visualization using p5.js
function initializeMemoryVisualization() {
    const sketch = function(p) {
        let memoryBlocks = [];
        let connections = [];
        
        p.setup = function() {
            const container = document.getElementById('memoryVisualization');
            const canvas = p.createCanvas(container.offsetWidth, container.offsetHeight);
            canvas.parent('memoryVisualization');
            
            // Create memory blocks
            for (let i = 0; i < 20; i++) {
                memoryBlocks.push({
                    x: p.random(50, p.width - 50),
                    y: p.random(50, p.height - 50),
                    size: p.random(20, 40),
                    value: p.random(0, 255),
                    connections: []
                });
            }
            
            // Create connections
            for (let i = 0; i < memoryBlocks.length; i++) {
                for (let j = i + 1; j < memoryBlocks.length; j++) {
                    if (p.random() < 0.3) {
                        connections.push({
                            from: i,
                            to: j,
                            strength: p.random(0.1, 1)
                        });
                    }
                }
            }
        };
        
        p.draw = function() {
            p.background(26, 26, 26);
            
            // Draw connections
            p.stroke(0, 212, 255, 100);
            p.strokeWeight(1);
            connections.forEach(conn => {
                const from = memoryBlocks[conn.from];
                const to = memoryBlocks[conn.to];
                p.line(from.x, from.y, to.x, to.y);
            });
            
            // Draw memory blocks
            p.noStroke();
            memoryBlocks.forEach((block, index) => {
                // Update block position slightly
                block.x += p.sin(p.frameCount * 0.01 + index) * 0.5;
                block.y += p.cos(p.frameCount * 0.01 + index) * 0.5;
                
                // Draw block
                const alpha = p.map(p.sin(p.frameCount * 0.02 + index), -1, 1, 100, 255);
                p.fill(0, 212, 255, alpha);
                p.rect(block.x - block.size/2, block.y - block.size/2, block.size, block.size);
                
                // Draw address label
                p.fill(255);
                p.textAlign(p.CENTER, p.CENTER);
                p.textSize(8);
                p.text(`0x${(0x400000 + index * 0x100).toString(16).toUpperCase()}`, block.x, block.y + block.size/2 + 15);
            });
        };
        
        p.windowResized = function() {
            const container = document.getElementById('memoryVisualization');
            p.resizeCanvas(container.offsetWidth, container.offsetHeight);
        };
    };
    
    memoryVisualization = new p5(sketch);
}

// Research chart initialization
function initializeResearchChart() {
    const chartContainer = document.getElementById('researchChart');
    if (!chartContainer) return;
    
    researchChart = echarts.init(chartContainer);
    
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(45, 55, 72, 0.9)',
            borderColor: '#00d4ff',
            textStyle: {
                color: '#e2e8f0'
            }
        },
        legend: {
            data: ['Signature Detection', 'Behavioral Analysis', 'Machine Learning', 'Hybrid Approach'],
            textStyle: {
                color: '#e2e8f0'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['2019', '2020', '2021', '2022', '2023', '2024', '2025'],
            axisLine: {
                lineStyle: {
                    color: '#4a5568'
                }
            },
            axisLabel: {
                color: '#94a3b8'
            }
        },
        yAxis: {
            type: 'value',
            name: 'Detection Rate (%)',
            nameTextStyle: {
                color: '#94a3b8'
            },
            axisLine: {
                lineStyle: {
                    color: '#4a5568'
                }
            },
            axisLabel: {
                color: '#94a3b8'
            },
            splitLine: {
                lineStyle: {
                    color: '#2d3748'
                }
            }
        },
        series: [
            {
                name: 'Signature Detection',
                type: 'line',
                data: [65, 68, 72, 75, 78, 82, 85],
                lineStyle: {
                    color: '#ef4444'
                },
                itemStyle: {
                    color: '#ef4444'
                }
            },
            {
                name: 'Behavioral Analysis',
                type: 'line',
                data: [45, 52, 61, 69, 76, 83, 89],
                lineStyle: {
                    color: '#10b981'
                },
                itemStyle: {
                    color: '#10b981'
                }
            },
            {
                name: 'Machine Learning',
                type: 'line',
                data: [30, 42, 58, 71, 82, 91, 96],
                lineStyle: {
                    color: '#3b82f6'
                },
                itemStyle: {
                    color: '#3b82f6'
                }
            },
            {
                name: 'Hybrid Approach',
                type: 'line',
                data: [70, 76, 83, 89, 93, 96, 98],
                lineStyle: {
                    color: '#f59e0b'
                },
                itemStyle: {
                    color: '#f59e0b'
                }
            }
        ]
    };
    
    researchChart.setOption(option);
    
    // Resize handler
    window.addEventListener('resize', function() {
        researchChart.resize();
    });
}

// Create code rain effect
function createCodeRain() {
    const codeSnippets = [
        'memory_read(process, address)',
        'WorldToScreen(matrix, pos)',
        'ESP_Overlay::Render()',
        'AntiCheat::Scan()',
        'detection_probability++',
        'bypass_security_check()',
        'validate_player_input()',
        'signature_scan()',
        'behavioral_analysis()',
        'machine_learning_detect()'
    ];
    
    function createRainDrop() {
        const drop = document.createElement('div');
        drop.className = 'code-rain';
        drop.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        drop.style.left = Math.random() * window.innerWidth + 'px';
        drop.style.animationDuration = (Math.random() * 3 + 2) + 's';
        drop.style.animationDelay = Math.random() * 2 + 's';
        
        document.body.appendChild(drop);
        
        setTimeout(() => {
            drop.remove();
        }, 5000);
    }
    
    setInterval(createRainDrop, 300);
}

// Smooth scrolling functions
function scrollToSimulator() {
    document.getElementById('simulator').scrollIntoView({
        behavior: 'smooth'
    });
}

function scrollToResearch() {
    document.getElementById('research').scrollIntoView({
        behavior: 'smooth'
    });
}

// Add scroll animations
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.research-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialize scroll animations
window.addEventListener('load', function() {
    const elements = document.querySelectorAll('.research-card');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
});