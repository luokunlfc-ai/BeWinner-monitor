// 数据大屏 JavaScript

// 模拟数据生成
function generateTrendData(days, min, max) {
    const data = [];
    for (let i = 0; i < days; i++) {
        data.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return data;
}

// 初始化迷你趋势图
function initMiniCharts() {
    const chartIds = ['chart1', 'chart3', 'chart4'];

    chartIds.forEach((id, index) => {
        const canvas = document.getElementById(id);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: Array.from({length: 30}, (_, i) => `${i + 1}日`),
                datasets: [{
                    data: generateTrendData(30, 100, 200),
                    borderColor: index % 2 === 0 ? '#48bb78' : '#667eea',
                    backgroundColor: index % 2 === 0 ? 'rgba(72, 187, 120, 0.1)' : 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: true }
                },
                scales: {
                    x: {
                        display: true,
                        ticks: {
                            color: '#a0aec0',
                            font: { size: 9 },
                            maxTicksLimit: 5
                        },
                        grid: { display: false }
                    },
                    y: {
                        display: true,
                        ticks: {
                            color: '#a0aec0',
                            font: { size: 9 },
                            maxTicksLimit: 4
                        },
                        grid: {
                            color: '#e2e8f0',
                            drawBorder: false
                        }
                    }
                }
            }
        });
    });
}

// 初始化小程序日活趋势图
function initMiniappDailyChart() {
    const canvas = document.getElementById('miniappDailyChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 30}, (_, i) => `${i + 1}日`),
            datasets: [{
                label: '日活',
                data: generateTrendData(30, 2500, 4000),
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
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化小程序月活趋势图
function initMiniappMonthlyChart() {
    const canvas = document.getElementById('miniappMonthlyChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            datasets: [{
                label: '月活',
                data: generateTrendData(12, 6000, 10000),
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
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化小程序日充值量趋势图
function initMiniappDailyRechargeChart() {
    const canvas = document.getElementById('miniappDailyRechargeChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 30}, (_, i) => `${i + 1}日`),
            datasets: [{
                label: '日充值量',
                data: generateTrendData(30, 8000, 18000),
                borderColor: '#ed8936',
                backgroundColor: 'rgba(237, 137, 54, 0.1)',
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
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化小程序月充值量趋势图
function initMiniappMonthlyRechargeChart() {
    const canvas = document.getElementById('miniappMonthlyRechargeChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            datasets: [{
                label: '月充值量',
                data: generateTrendData(12, 250000, 450000),
                backgroundColor: 'rgba(237, 137, 54, 0.8)',
                borderColor: '#ed8936',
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
                    ticks: { color: '#718096' },
                    grid: { color: '#e2e8f0' }
                }
            }
        }
    });
}

// 初始化流量趋势对比图
function initTrafficTrendChart() {
    const canvas = document.getElementById('trafficTrendChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 30}, (_, i) => `${i + 1}日`),
            datasets: [
                {
                    label: '总流量',
                    data: generateTrendData(30, 800, 1500),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '聚合流量',
                    data: generateTrendData(30, 500, 1000),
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
                    labels: { color: '#a0aec0' }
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

// 初始化月流量趋势对比图
function initTrafficMonthlyChart() {
    const canvas = document.getElementById('trafficMonthlyChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            datasets: [
                {
                    label: '总流量',
                    data: generateTrendData(12, 25000, 45000),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '聚合流量',
                    data: generateTrendData(12, 15000, 30000),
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

// 初始化TOP5横向柱状图
function initTop5Charts() {
    const chartConfigs = [
        { id: 'onlineDevicesTop5', label: '在线设备数', data: [8234, 7156, 6543, 5432, 4321] },
        { id: 'newDevicesTop5', label: '新激活设备数', data: [456, 389, 345, 298, 267] },
        { id: 'trafficTop5', label: '流量(GB)', data: [5678, 4567, 3890, 3456, 2987] },
        { id: 'aggTrafficTop5', label: '聚合流量(GB)', data: [3890, 3234, 2678, 2345, 2012] }
    ];

    const provinces = ['广东省', '北京市', '上海市', '浙江省', '江苏省'];

    chartConfigs.forEach(config => {
        const canvas = document.getElementById(config.id);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: provinces,
                datasets: [{
                    label: config.label,
                    data: config.data,
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: '#667eea',
                    borderWidth: 1
                }]
            },
            options: {
                indexAxis: 'y',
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
                        grid: { display: false }
                    }
                }
            }
        });
    });
}

// 实时数据流动画
function animateStream() {
    const deviceStream = document.getElementById('deviceStream');
    const alertStream = document.getElementById('alertStream');

    if (!deviceStream || !alertStream) return;

    setInterval(() => {
        // 模拟新的设备动态
        const isOnline = Math.random() > 0.5;
        const time = new Date().toLocaleTimeString('zh-CN', { hour12: false });
        const sn = 'SN' + Math.floor(Math.random() * 1000000);
        const locations = ['广东省 深圳市', '北京市', '上海市', '浙江省 杭州市', '江苏省 南京市'];
        const location = locations[Math.floor(Math.random() * locations.length)];

        const newItem = document.createElement('div');
        newItem.className = `stream-item ${isOnline ? 'online' : 'offline'}`;
        newItem.innerHTML = `
            <span class="time">${time}</span>
            <span class="status">${isOnline ? '上线' : '下线'}</span>
            <span class="device">设备 ${sn} 已${isOnline ? '上线' : '下线'}</span>
            <span class="location">${location}</span>
        `;

        deviceStream.insertBefore(newItem, deviceStream.firstChild);

        // 保持最多显示10条
        while (deviceStream.children.length > 10) {
            deviceStream.removeChild(deviceStream.lastChild);
        }
    }, 5000);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initMiniCharts();
    initMiniappDailyChart();
    initMiniappMonthlyChart();
    initMiniappDailyRechargeChart();
    initMiniappMonthlyRechargeChart();
    initTrafficTrendChart();
    initTrafficMonthlyChart();
    initTop5Charts();
    animateStream();

    // 自动刷新数据（每30秒）
    setInterval(() => {
        console.log('刷新数据...');
        // 这里可以添加实际的数据刷新逻辑
    }, 30000);
});
