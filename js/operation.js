// 运维看板 JavaScript

// 模拟数据生成
function generateData(count, min, max) {
    const data = [];
    for (let i = 0; i < count; i++) {
        data.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return data;
}

// 初始化GTM流量分布图表
function initGTMTrafficChart() {
    const canvas = document.getElementById('gtmTrafficChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 24}, (_, i) => `${i}:00`),
            datasets: [
                {
                    label: '华东机房',
                    data: generateData(24, 30, 40),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '华南机房',
                    data: generateData(24, 25, 32),
                    borderColor: '#48bb78',
                    backgroundColor: 'rgba(72, 187, 120, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '阿里云机房',
                    data: generateData(24, 32, 42),
                    borderColor: '#ed8936',
                    backgroundColor: 'rgba(237, 137, 54, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#718096' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: {
                        color: '#718096',
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    grid: { color: '#e2e8f0' },
                    min: 0,
                    max: 50
                }
            }
        }
    });
}

// 初始化服务器负载均衡图表
function initServerBalanceChart() {
    const canvas = document.getElementById('serverBalanceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 60}, (_, i) => i + 1),
            datasets: [
                {
                    label: '服务器-01',
                    data: generateData(60, 380, 450),
                    borderColor: '#667eea',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                },
                {
                    label: '服务器-02',
                    data: generateData(60, 360, 430),
                    borderColor: '#48bb78',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                },
                {
                    label: '服务器-03',
                    data: generateData(60, 350, 420),
                    borderColor: '#ed8936',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#718096' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化机房切换记录图表
function initRoomSwitchChart() {
    const canvas = document.getElementById('roomSwitchChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            datasets: [{
                label: '切换次数',
                data: [2, 1, 3, 0, 1, 2, 1],
                backgroundColor: 'rgba(102, 126, 234, 0.8)',
                borderColor: '#667eea',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { display: false }
                },
                y: {
                    ticks: {
                        color: '#718096',
                        stepSize: 1
                    },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化高防流量趋势图表
function initDDOSChart() {
    const canvas = document.getElementById('ddosChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 24}, (_, i) => `${i}:00`),
            datasets: [
                {
                    label: '华东高防',
                    data: generateData(24, 1.8, 2.8),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '华南高防',
                    data: generateData(24, 3.5, 4.5),
                    borderColor: '#ed8936',
                    backgroundColor: 'rgba(237, 137, 54, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '阿里云防护',
                    data: generateData(24, 2.5, 3.5),
                    borderColor: '#48bb78',
                    backgroundColor: 'rgba(72, 187, 120, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#718096' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: {
                        color: '#718096',
                        callback: function(value) {
                            return value + ' Gbps';
                        }
                    },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化网关负载图表
function initGatewayLoadChart() {
    const canvas = document.getElementById('gatewayLoadChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 24}, (_, i) => `${i}:00`),
            datasets: [
                {
                    label: 'CPU使用率',
                    data: generateData(24, 50, 80),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '内存使用率',
                    data: generateData(24, 60, 85),
                    borderColor: '#48bb78',
                    backgroundColor: 'rgba(72, 187, 120, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '带宽使用率',
                    data: generateData(24, 70, 90),
                    borderColor: '#ed8936',
                    backgroundColor: 'rgba(237, 137, 54, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#718096' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' },
                    min: 0,
                    max: 100
                }
            }
        }
    });
}

// 初始化时延图表
function initLatencyChart() {
    const canvas = document.getElementById('latencyChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 60}, (_, i) => i + 1),
            datasets: [
                {
                    label: '平均时延',
                    data: generateData(60, 8, 15),
                    borderColor: '#667eea',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                },
                {
                    label: 'P95时延',
                    data: generateData(60, 20, 35),
                    borderColor: '#48bb78',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                },
                {
                    label: 'P99时延',
                    data: generateData(60, 35, 55),
                    borderColor: '#ed8936',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#718096' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化吞吐量图表
function initThroughputChart() {
    const canvas = document.getElementById('throughputChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 60}, (_, i) => i + 1),
            datasets: [
                {
                    label: '上行流量',
                    data: generateData(60, 1500, 3000),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '下行流量',
                    data: generateData(60, 1200, 2500),
                    borderColor: '#48bb78',
                    backgroundColor: 'rgba(72, 187, 120, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#718096' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化聚合效率图表
function initEfficiencyChart() {
    const canvas = document.getElementById('efficiencyChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 30}, (_, i) => `${i + 1}日`),
            datasets: [{
                label: '聚合效率',
                data: generateData(30, 80, 95),
                borderColor: '#48bb78',
                backgroundColor: 'rgba(72, 187, 120, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' },
                    min: 0,
                    max: 100
                }
            }
        }
    });
}

// 初始化模式分布图表
function initModeDistChart() {
    const canvas = document.getElementById('modeDistChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['速率叠加', '时延优先', '多发选收'],
            datasets: [{
                data: [65, 28, 7],
                backgroundColor: ['#667eea', '#48bb78', '#ed8936'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: { color: '#718096' }
                }
            }
        }
    });
}

// 初始化链路质量图表
function initQualityChart() {
    const canvas = document.getElementById('qualityChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['优秀', '良好', '一般', '差'],
            datasets: [{
                data: [45, 32, 18, 5],
                backgroundColor: ['#48bb78', '#4299e1', '#ed8936', '#f56565'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: { color: '#718096' }
                }
            }
        }
    });
}

// 初始化成功率图表
function initSuccessRateChart() {
    const canvas = document.getElementById('successRateChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 30}, (_, i) => `${i + 1}日`),
            datasets: [
                {
                    label: '建立成功率',
                    data: generateData(30, 96, 99),
                    borderColor: '#667eea',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: '稳定性',
                    data: generateData(30, 94, 98),
                    borderColor: '#48bb78',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#718096' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' },
                    min: 90,
                    max: 100
                }
            }
        }
    });
}

// 初始化在线率趋势图表
function initOnlineRateChart() {
    const canvas = document.getElementById('onlineRateChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 30}, (_, i) => `${i + 1}日`),
            datasets: [{
                label: '设备在线率',
                data: generateData(30, 94, 98),
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' },
                    min: 90,
                    max: 100
                }
            }
        }
    });
}

// 初始化IDC带宽图表
function initBandwidthChart() {
    const canvas = document.getElementById('bandwidthChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 24}, (_, i) => `${i}:00`),
            datasets: [{
                label: '带宽使用率',
                data: generateData(24, 60, 85),
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' },
                    min: 0,
                    max: 100
                }
            }
        }
    });
}

// 初始化IDC时延图表
function initIdcLatencyChart() {
    const canvas = document.getElementById('idcLatencyChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 60}, (_, i) => i + 1),
            datasets: [{
                label: '网络时延',
                data: generateData(60, 5, 12),
                borderColor: '#48bb78',
                borderWidth: 2,
                fill: false,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化丢包率图表
function initPacketLossChart() {
    const canvas = document.getElementById('packetLossChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 60}, (_, i) => i + 1),
            datasets: [{
                label: '丢包率',
                data: generateData(60, 0, 0.05),
                borderColor: '#ed8936',
                borderWidth: 2,
                fill: false,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: {
                        color: '#718096',
                        callback: function(value) {
                            return value.toFixed(2) + '%';
                        }
                    },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 告警标签页切换
function initAlertTabs() {
    const tabs = document.querySelectorAll('.alert-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // 这里可以添加切换告警内容的逻辑
            console.log('切换到:', this.dataset.tab);
        });
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initGTMTrafficChart();
    initServerBalanceChart();
    initRoomSwitchChart();
    initDDOSChart();
    initGatewayLoadChart();
    initLatencyChart();
    initThroughputChart();
    initEfficiencyChart();
    initModeDistChart();
    initQualityChart();
    initSuccessRateChart();
    initAlertTabs();

    // 自动刷新数据（每30秒）
    setInterval(() => {
        console.log('刷新运维数据...');
        // 这里可以添加实际的数据刷新逻辑
    }, 30000);
});
