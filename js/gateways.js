// 网关监控 JavaScript

// 筛选功能
function initFilters() {
    const queryBtn = document.querySelector('.filter-actions .btn-primary');
    const resetBtn = document.querySelector('.filter-actions .btn-secondary');

    if (queryBtn) {
        queryBtn.addEventListener('click', function() {
            console.log('执行查询...');
            const filters = {
                keyword: document.querySelector('.filter-section input[type="text"]')?.value,
                status: document.querySelectorAll('.filter-section select')[0]?.value,
                region: document.querySelectorAll('.filter-section select')[1]?.value
            };
            console.log('筛选条件:', filters);
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            console.log('重置筛选条件...');
            document.querySelectorAll('.filter-section input').forEach(input => {
                input.value = '';
            });
            document.querySelectorAll('.filter-section select').forEach(select => {
                select.selectedIndex = 0;
            });
        });
    }
}

// 刷新按钮
function initRefresh() {
    const refreshBtn = document.querySelector('.list-actions .btn-secondary');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            console.log('刷新网关列表...');
            // 这里添加实际的刷新逻辑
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

// 表格行点击高亮
function initTableRowHighlight() {
    const rows = document.querySelectorAll('.gateway-table tbody tr');
    rows.forEach(row => {
        row.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                return;
            }
            this.style.background = 'rgba(102, 126, 234, 0.1)';
            setTimeout(() => {
                this.style.background = '';
            }, 300);
        });
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initFilters();
    initRefresh();
    initPagination();
    initTableRowHighlight();

    console.log('网关监控页面初始化完成');
});
