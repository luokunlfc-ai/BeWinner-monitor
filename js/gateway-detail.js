// 网关详情 JavaScript

// 模拟数据生成
function generateData(count, min, max) {
    const data = [];
    for (let i = 0; i < count; i++) {
        data.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return data;
}

// 初始化带宽使用趋势图
function initBandwidthChart() {
    const canvas = document.getElementById('bandwidthChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 24}, (_, i) => `${i}:00`),
            datasets: [
                {
                    label: '上行带宽 (Gbps)',
                    data: generateData(24, 0.8, 1.8),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '下行带宽 (Gbps)',
                    data: generateData(24, 0.9, 2.1),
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
                    labels: { color: '#4a5568', font: { size: 12 } }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096', font: { size: 11 } },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096', font: { size: 11 } },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化资源使用率图
function initResourceChart() {
    const canvas = document.getElementById('resourceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 24}, (_, i) => `${i}:00`),
            datasets: [
                {
                    label: 'CPU使用率 (%)',
                    data: generateData(24, 35, 65),
                    borderColor: '#667eea',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: '内存使用率 (%)',
                    data: generateData(24, 55, 75),
                    borderColor: '#ed8936',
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
                    labels: { color: '#4a5568', font: { size: 12 } }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096', font: { size: 11 } },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096', font: { size: 11 } },
                    grid: { color: '#e2e8f0' },
                    min: 0,
                    max: 100
                }
            }
        }
    });
}

// 初始化时延图
function initLatencyChart() {
    const canvas = document.getElementById('latencyChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 60}, (_, i) => i + 1),
            datasets: [{
                label: '平均时延 (ms)',
                data: generateData(60, 8, 18),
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
                legend: {
                    display: true,
                    labels: { color: '#4a5568', font: { size: 12 } }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096', font: { size: 11 } },
                    grid: { color: '#e2e8f0' }
                },
                y: {
                    ticks: { color: '#718096', font: { size: 11 } },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 搜索设备
function initDeviceSearch() {
    const searchInput = document.querySelector('.header-actions .input-text');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                console.log('搜索设备:', this.value);
            }
        });
    }
}

// 刷新按钮
function initRefresh() {
    const refreshBtn = document.querySelector('.header-actions .btn-secondary');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            console.log('刷新设备列表...');
        });
    }
}

// 分页功能
function initPagination() {
    const pageButtons = document.querySelectorAll('.btn-page');

    pageButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.disabled) return;

            const text = this.textContent.trim();
            if (text === '上一页' || text === '下一页') {
                console.log('翻页:', text);
            } else {
                console.log('跳转到第', text, '页');
                pageButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// 实时数据更新
function startRealtimeUpdate() {
    setInterval(() => {
        updateRealtimeData();
    }, 5000);
}

function updateRealtimeData() {
    // 更新实时上行带宽
    const upBandwidth = document.querySelectorAll('.metric-value')[1];
    if (upBandwidth) {
        const newValue = (Math.random() * 0.6 + 0.9).toFixed(1);
        upBandwidth.textContent = newValue + ' Gbps';
    }

    // 更新实时下行带宽
    const downBandwidth = document.querySelectorAll('.metric-value')[2];
    if (downBandwidth) {
        const newValue = (Math.random() * 0.8 + 0.9).toFixed(1);
        downBandwidth.textContent = newValue + ' Gbps';
    }

    console.log('实时数据已更新');
}

// 获取URL参数
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    const gatewayId = getUrlParameter('id');
    console.log('当前网关ID:', gatewayId);

    initBandwidthChart();
    initResourceChart();
    initLatencyChart();
    initDeviceSearch();
    initRefresh();
    initPagination();
    startRealtimeUpdate();

    console.log('网关详情页面初始化完成');
});
