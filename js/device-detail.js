// 设备详情 JavaScript

// 模拟数据生成
function generateData(count, min, max) {
    const data = [];
    for (let i = 0; i < count; i++) {
        data.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return data;
}

// Tab切换功能
function initTabs() {
    const tabItems = document.querySelectorAll('.tab-item');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabItems.forEach((tab, index) => {
        tab.addEventListener('click', function() {
            // 移除所有激活状态
            tabItems.forEach(t => t.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));

            // 添加当前激活状态
            this.classList.add('active');
            tabPanels[index].classList.add('active');

            console.log('切换到:', this.dataset.tab);
        });
    });
}

// 初始化速率图表
function initSpeedChart() {
    const canvas = document.getElementById('speedChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: 60}, (_, i) => i + 1),
            datasets: [
                {
                    label: '上行速率 (Mbps)',
                    data: generateData(60, 8, 18),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                },
                {
                    label: '下行速率 (Mbps)',
                    data: generateData(60, 35, 55),
                    borderColor: '#48bb78',
                    backgroundColor: 'rgba(72, 187, 120, 0.1)',
                    borderWidth: 2,
                    fill: true,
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
                    labels: { color: '#a0aec0' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#718096' },
                    grid: { color: '#2a3f5f' }
                },
                y: {
                    ticks: { color: '#718096' },
                    grid: { color: '#2a3f5f' }
                }
            }
        }
    });
}

// 设备检测流程
function startDeviceCheck() {
    // 创建检测弹窗
    const modal = createCheckModal();
    document.body.appendChild(modal);

    // 检测步骤配置
    const checkSteps = [
        { name: '本地网络检测', duration: 1000, successRate: 0.95 },
        { name: 'DNS 解析检测', duration: 1200, successRate: 0.90 },
        { name: '机房连通性检测', duration: 1500, successRate: 0.85 },
        { name: '业务认证验证', duration: 1300, successRate: 0.88 },
        { name: 'MQTT 上报检测', duration: 1400, successRate: 0.92 },
        { name: '云端策略查询', duration: 1100, successRate: 0.95 }
    ];

    // 执行检测
    executeCheckSteps(checkSteps, 0);
}

// 创建检测弹窗
function createCheckModal() {
    const modal = document.createElement('div');
    modal.className = 'check-modal';
    modal.innerHTML = `
        <div class="check-modal-content">
            <div class="check-modal-header">
                <h3>设备检测</h3>
                <button class="check-modal-close" onclick="closeCheckModal()">&times;</button>
            </div>
            <div class="check-modal-body">
                <div class="check-progress-container">
                    <div class="check-step" data-step="1">
                        <div class="step-icon">⏳</div>
                        <div class="step-info">
                            <div class="step-name">本地网络检测</div>
                            <div class="step-status">等待检测...</div>
                        </div>
                    </div>
                    <div class="check-step" data-step="2">
                        <div class="step-icon">⏳</div>
                        <div class="step-info">
                            <div class="step-name">DNS 解析检测</div>
                            <div class="step-status">等待检测...</div>
                        </div>
                    </div>
                    <div class="check-step" data-step="3">
                        <div class="step-icon">⏳</div>
                        <div class="step-info">
                            <div class="step-name">机房连通性检测</div>
                            <div class="step-status">等待检测...</div>
                        </div>
                    </div>
                    <div class="check-step" data-step="4">
                        <div class="step-icon">⏳</div>
                        <div class="step-info">
                            <div class="step-name">业务认证验证</div>
                            <div class="step-status">等待检测...</div>
                        </div>
                    </div>
                    <div class="check-step" data-step="5">
                        <div class="step-icon">⏳</div>
                        <div class="step-info">
                            <div class="step-name">MQTT 上报检测</div>
                            <div class="step-status">等待检测...</div>
                        </div>
                    </div>
                    <div class="check-step" data-step="6">
                        <div class="step-icon">⏳</div>
                        <div class="step-info">
                            <div class="step-name">云端策略查询</div>
                            <div class="step-status">等待检测...</div>
                        </div>
                    </div>
                </div>
                <div class="check-result" style="display: none;">
                    <div class="result-summary"></div>
                    <div class="result-details"></div>
                </div>
            </div>
            <div class="check-modal-footer">
                <button class="btn btn-secondary" onclick="closeCheckModal()">关闭</button>
                <button class="btn btn-primary" onclick="downloadCheckReport()" style="display: none;">下载报告</button>
            </div>
        </div>
    `;
    return modal;
}

// 执行检测步骤
function executeCheckSteps(steps, currentIndex) {
    if (currentIndex >= steps.length) {
        showCheckResult(true);
        return;
    }

    const step = steps[currentIndex];
    const stepElement = document.querySelector(`.check-step[data-step="${currentIndex + 1}"]`);

    // 更新为检测中状态
    stepElement.classList.add('checking');
    stepElement.querySelector('.step-icon').textContent = '🔄';
    stepElement.querySelector('.step-status').textContent = '检测中...';

    // 模拟检测过程
    setTimeout(() => {
        const isSuccess = Math.random() < step.successRate;

        if (isSuccess) {
            // 检测成功
            stepElement.classList.remove('checking');
            stepElement.classList.add('success');
            stepElement.querySelector('.step-icon').textContent = '✅';
            stepElement.querySelector('.step-status').textContent = '检测通过';

            // 继续下一步
            executeCheckSteps(steps, currentIndex + 1);
        } else {
            // 检测失败
            stepElement.classList.remove('checking');
            stepElement.classList.add('failed');
            stepElement.querySelector('.step-icon').textContent = '❌';

            // 根据步骤显示失败原因
            const failureReasons = [
                'Wi-Fi/4G 不可用',
                'DNS 故障或域名错误',
                '机房不可达 / 部分丢包',
                '认证失败 / 控制超时',
                'Broker 拒绝连接',
                '达量断网或欠费'
            ];
            stepElement.querySelector('.step-status').textContent = failureReasons[currentIndex];

            // 显示检测结果
            showCheckResult(false, currentIndex, failureReasons[currentIndex]);
        }
    }, step.duration);
}

// 显示检测结果
function showCheckResult(allPassed, failedStep = -1, failureReason = '') {
    const resultContainer = document.querySelector('.check-result');
    const progressContainer = document.querySelector('.check-progress-container');
    const downloadBtn = document.querySelector('.check-modal-footer .btn-primary');

    resultContainer.style.display = 'block';

    const summaryDiv = resultContainer.querySelector('.result-summary');
    const detailsDiv = resultContainer.querySelector('.result-details');

    if (allPassed) {
        summaryDiv.innerHTML = `
            <div class="result-icon success">✅</div>
            <h4>检测完成</h4>
            <p>所有检测项均通过，设备运行正常</p>
        `;
        detailsDiv.innerHTML = `
            <div class="result-item">
                <span class="result-label">检测时间：</span>
                <span class="result-value">${new Date().toLocaleString('zh-CN')}</span>
            </div>
            <div class="result-item">
                <span class="result-label">检测结果：</span>
                <span class="result-value success">全部通过</span>
            </div>
            <div class="result-item">
                <span class="result-label">设备状态：</span>
                <span class="result-value success">正常</span>
            </div>
        `;
    } else {
        summaryDiv.innerHTML = `
            <div class="result-icon failed">❌</div>
            <h4>检测失败</h4>
            <p>第 ${failedStep + 1} 步检测未通过</p>
        `;
        detailsDiv.innerHTML = `
            <div class="result-item">
                <span class="result-label">检测时间：</span>
                <span class="result-value">${new Date().toLocaleString('zh-CN')}</span>
            </div>
            <div class="result-item">
                <span class="result-label">失败步骤：</span>
                <span class="result-value failed">步骤 ${failedStep + 1}</span>
            </div>
            <div class="result-item">
                <span class="result-label">失败原因：</span>
                <span class="result-value failed">${failureReason}</span>
            </div>
            <div class="result-item">
                <span class="result-label">建议措施：</span>
                <span class="result-value">${getSuggestion(failedStep)}</span>
            </div>
        `;
    }

    downloadBtn.style.display = 'inline-block';
}

// 获取建议措施
function getSuggestion(failedStep) {
    const suggestions = [
        '请检查设备的 Wi-Fi 或 4G 网络连接是否正常',
        '请检查网络 DNS 设置，或联系运营商确认 DNS 服务状态',
        '机房可能正在维护或网络不稳定，请稍后重试或联系技术支持',
        '请确认设备认证信息是否正确，或检查服务端认证服务状态',
        '请检查 MQTT Broker 服务状态，或确认设备连接配置',
        '请检查设备流量套餐是否已用完或账户是否欠费'
    ];
    return suggestions[failedStep] || '请联系技术支持';
}

// 关闭检测弹窗
function closeCheckModal() {
    const modal = document.querySelector('.check-modal');
    if (modal) {
        modal.remove();
    }
}

// 下载检测报告
function downloadCheckReport() {
    console.log('下载检测报告...');
    alert('检测报告已生成，正在下载...');
}

// 设备操作按钮
function initDeviceActions() {
    const restartBtn = document.querySelector('.device-actions .btn-secondary:nth-child(1)');
    const configBtn = document.querySelector('.device-actions .btn-secondary:nth-child(2)');
    const upgradeBtn = document.querySelector('.device-actions .btn-secondary:nth-child(3)');
    const locationBtn = document.querySelector('.device-actions .btn-secondary:nth-child(4)');
    const exportBtn = document.querySelector('.device-actions .btn-primary');

    if (restartBtn) {
        restartBtn.addEventListener('click', function() {
            if (confirm('确定要远程重启该设备吗？')) {
                console.log('执行远程重启...');
                alert('重启命令已发送，设备将在30秒内重启');
            }
        });
    }

    if (configBtn) {
        configBtn.addEventListener('click', function() {
            console.log('打开配置下发对话框...');
            alert('配置下发功能开发中...');
        });
    }

    if (upgradeBtn) {
        upgradeBtn.addEventListener('click', function() {
            console.log('打开固件升级对话框...');
            alert('固件升级功能开发中...');
        });
    }

    if (locationBtn) {
        locationBtn.addEventListener('click', function() {
            console.log('查看设备位置...');
            alert('设备位置：广东省 深圳市 南山区\n经纬度：22.5431, 114.0579');
        });
    }

    // 设备检测按钮
    const checkBtn = document.getElementById('btnDeviceCheck');
    if (checkBtn) {
        checkBtn.addEventListener('click', function() {
            startDeviceCheck();
        });
    }
}

// 编辑设备名称
function initEditDeviceName() {
    const editBtn = document.querySelector('.btn-edit');
    if (!editBtn) return;

    editBtn.addEventListener('click', function() {
        const nameSpan = this.previousElementSibling;
        const currentName = nameSpan.textContent.trim();
        const newName = prompt('请输入新的设备名称:', currentName);

        if (newName && newName !== currentName) {
            console.log('更新设备名称:', newName);
            nameSpan.textContent = newName + ' ';
            alert('设备名称已更新');
        }
    });
}

// 日志筛选
function initLogFilters() {
    const queryBtn = document.querySelector('.log-filters .btn-primary');
    const exportBtn = document.querySelector('.log-filters .btn-secondary');

    if (queryBtn) {
        queryBtn.addEventListener('click', function() {
            console.log('查询日志...');
            // 获取筛选条件
            const filters = {
                startTime: document.querySelectorAll('.log-filters .input-datetime')[0]?.value,
                endTime: document.querySelectorAll('.log-filters .input-datetime')[1]?.value,
                level: document.querySelectorAll('.log-filters .input-select')[0]?.value,
                type: document.querySelectorAll('.log-filters .input-select')[1]?.value
            };
            console.log('日志筛选条件:', filters);
        });
    }

    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            console.log('导出日志...');
            alert('日志导出中，请稍候...');
        });
    }
}

// 日志分页
function initLogPagination() {
    const pageButtons = document.querySelectorAll('.log-list + .pagination .btn-page');

    pageButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const text = this.textContent.trim();
            console.log('日志翻页:', text);

            // 更新激活状态
            pageButtons.forEach(b => b.classList.remove('active'));
            if (text !== '上一页' && text !== '下一页') {
                this.classList.add('active');
            }
        });
    });
}

// 实时数据更新
function startRealtimeUpdate() {
    // 每5秒更新一次实时数据
    setInterval(() => {
        updateRealtimeData();
    }, 5000);
}

function updateRealtimeData() {
    // 更新上行速率
    const upSpeed = document.querySelector('.speed-card:nth-child(1) .speed-value');
    if (upSpeed) {
        const newSpeed = (Math.random() * 10 + 8).toFixed(1);
        upSpeed.textContent = newSpeed + ' Mbps';
    }

    // 更新下行速率
    const downSpeed = document.querySelector('.speed-card:nth-child(2) .speed-value');
    if (downSpeed) {
        const newSpeed = (Math.random() * 20 + 35).toFixed(1);
        downSpeed.textContent = newSpeed + ' Mbps';
    }

    // 更新设备温度
    const temp = document.querySelector('.device-status-card:nth-child(1) .status-value');
    if (temp) {
        const newTemp = Math.floor(Math.random() * 5 + 40);
        temp.textContent = newTemp + '°C';
    }

    // 更新电池电量
    const battery = document.querySelector('.device-status-card:nth-child(2) .status-value');
    if (battery) {
        const currentBattery = parseInt(battery.textContent);
        const newBattery = Math.max(0, currentBattery - Math.floor(Math.random() * 2));
        battery.textContent = newBattery + '%';

        const batteryDesc = document.querySelector('.device-status-card:nth-child(2) .status-desc');
        if (batteryDesc) {
            const hours = Math.floor(newBattery / 20);
            batteryDesc.textContent = `剩余约${hours}小时`;
        }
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
    // 获取设备SN
    const deviceSN = getUrlParameter('sn');
    console.log('当前设备SN:', deviceSN);

    // 初始化各功能模块
    initTabs();
    initSpeedChart();
    initDeviceActions();
    initEditDeviceName();
    initLogFilters();
    initLogPagination();
    startRealtimeUpdate();

    console.log('设备详情页面初始化完成');
});
