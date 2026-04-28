// 设备监控 JavaScript

// 全选功能
function initSelectAll() {
    const selectAll = document.getElementById('selectAll');
    if (!selectAll) return;

    const checkboxes = document.querySelectorAll('.device-table tbody input[type="checkbox"]');
    const selectedCount = document.querySelector('.selected-count strong');
    const batchButtons = document.querySelectorAll('.batch-right .btn');

    selectAll.addEventListener('change', function() {
        checkboxes.forEach(checkbox => {
            checkbox.checked = this.checked;
        });
        updateSelectedCount();
    });

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updateSelectedCount();
            selectAll.checked = Array.from(checkboxes).every(cb => cb.checked);
        });
    });

    function updateSelectedCount() {
        const count = Array.from(checkboxes).filter(cb => cb.checked).length;
        if (selectedCount) {
            selectedCount.textContent = count;
        }

        // 启用/禁用批量操作按钮
        batchButtons.forEach(btn => {
            if (count > 0) {
                btn.disabled = false;
            } else {
                btn.disabled = true;
            }
        });
    }
}

// 筛选功能
function initFilters() {
    const queryBtn = document.querySelector('.filter-actions .btn-primary');
    const resetBtn = document.querySelector('.filter-actions .btn-secondary');

    if (queryBtn) {
        queryBtn.addEventListener('click', function() {
            console.log('执行查询...');
            // 这里添加实际的查询逻辑
            // 收集筛选条件
            const filters = {
                sn: document.querySelector('.filter-section input[type="text"]')?.value,
                model: document.querySelectorAll('.filter-section select')[0]?.value,
                activateStatus: document.querySelectorAll('.filter-section select')[1]?.value,
                onlineStatus: document.querySelectorAll('.filter-section select')[2]?.value,
                aggregateStatus: document.querySelectorAll('.filter-section select')[3]?.value
            };
            console.log('筛选条件:', filters);
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            console.log('重置筛选条件...');
            // 重置所有输入框和下拉框
            document.querySelectorAll('.filter-section input').forEach(input => {
                input.value = '';
            });
            document.querySelectorAll('.filter-section select').forEach(select => {
                select.selectedIndex = 0;
            });
        });
    }
}

// 分页功能
function initPagination() {
    const pageButtons = document.querySelectorAll('.btn-page');
    const pageInput = document.querySelector('.input-page');
    const goButton = document.querySelector('.page-jump .btn');

    pageButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.disabled) return;

            const text = this.textContent.trim();
            if (text === '上一页' || text === '下一页') {
                console.log('翻页:', text);
            } else {
                console.log('跳转到第', text, '页');
                // 更新激活状态
                pageButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    if (goButton && pageInput) {
        goButton.addEventListener('click', function() {
            const page = parseInt(pageInput.value);
            const maxPage = 125; // 从页面获取
            if (page >= 1 && page <= maxPage) {
                console.log('跳转到第', page, '页');
                // 这里添加实际的跳转逻辑
            } else {
                alert('请输入有效的页码（1-' + maxPage + '）');
            }
        });

        pageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                goButton.click();
            }
        });
    }
}

// 批量操作
function initBatchActions() {
    const exportBtn = document.querySelector('.batch-right .btn-secondary');
    const restartBtn = document.querySelector('.batch-right .btn-warning');
    const configBtn = document.querySelectorAll('.batch-right .btn-secondary')[1];

    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            if (this.disabled) return;
            console.log('批量导出设备信息...');
            // 获取选中的设备
            const selected = getSelectedDevices();
            console.log('选中的设备:', selected);
        });
    }

    if (restartBtn) {
        restartBtn.addEventListener('click', function() {
            if (this.disabled) return;
            const selected = getSelectedDevices();
            if (confirm(`确定要重启选中的 ${selected.length} 台设备吗？`)) {
                console.log('批量重启设备:', selected);
                // 这里添加实际的重启逻辑
            }
        });
    }

    if (configBtn) {
        configBtn.addEventListener('click', function() {
            if (this.disabled) return;
            console.log('批量下发配置...');
            const selected = getSelectedDevices();
            console.log('选中的设备:', selected);
        });
    }
}

// 获取选中的设备
function getSelectedDevices() {
    const checkboxes = document.querySelectorAll('.device-table tbody input[type="checkbox"]:checked');
    const devices = [];
    checkboxes.forEach(checkbox => {
        const row = checkbox.closest('tr');
        const sn = row.cells[1].textContent;
        devices.push(sn);
    });
    return devices;
}

// 表格行点击高亮
function initTableRowHighlight() {
    const rows = document.querySelectorAll('.device-table tbody tr');
    rows.forEach(row => {
        row.addEventListener('click', function(e) {
            // 如果点击的是复选框或链接，不处理
            if (e.target.type === 'checkbox' || e.target.tagName === 'A') {
                return;
            }
            // 可以添加行高亮效果
            this.style.background = 'rgba(102, 126, 234, 0.1)';
            setTimeout(() => {
                this.style.background = '';
            }, 300);
        });
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initSelectAll();
    initFilters();
    initPagination();
    initBatchActions();
    initTableRowHighlight();

    console.log('设备监控页面初始化完成');
});
