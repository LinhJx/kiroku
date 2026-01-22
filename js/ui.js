/*
 * 介護記録サポートアプリ - UI Functions
 * Copyright © 2025 TRAN VI LINH
 * All Rights Reserved
 */

const UI = {
    // Render danh sách items
    renderItems: (items) => {
        const container = document.getElementById('itemsList');
        
        if (items.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📭</div>
                    <div class="empty-state-text">項目がありません</div>
                </div>
            `;
            return;
        }

        container.innerHTML = items.map(item => `
            <div class="item">
                <div class="item-header">
                    <div class="item-main">
                        <div class="item-jp">${item.jp}</div>
                        ${item.furigana ? `<div class="item-furigana">${item.furigana}</div>` : ''}
                        <div class="item-meaning">${item.meaning_vi}</div>
                    </div>
                    ${item.source === 'user' ? '<span class="item-badge">追加</span>' : ''}
                </div>
                <div class="item-example">${item.example}</div>
                <div class="item-buttons">
                    <button class="item-btn btn-word" data-text="${item.jp}">
                        📝 単語
                    </button>
                    <button class="item-btn btn-example" data-text="${item.example}">
                        📋 例文
                    </button>
                </div>
            </div>
        `).join('');

        // Attach click handlers
        document.querySelectorAll('.item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const text = btn.dataset.text;
                UI.appendToEditor(text);
            });
        });
    },

    // Thêm text vào editor
    appendToEditor: (text) => {
        const editor = document.getElementById('editorText');
        const currentText = editor.value.trim();
        
        if (currentText) {
            editor.value = currentText + '\n' + text;
        } else {
            editor.value = text;
        }
        
        editor.scrollTop = editor.scrollHeight;
        UI.showToast('✓ 追加しました');
    },

    // Hiển thị toast notification
    showToast: (message) => {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    },

    // Mở modal
    openModal: (modalId) => {
        document.getElementById(modalId).classList.add('active');
    },

    // Đóng modal
    closeModal: (modalId) => {
        document.getElementById(modalId).classList.remove('active');
    },

    // Reset form thêm mới
    resetAddForm: () => {
        document.getElementById('addJp').value = '';
        document.getElementById('addFurigana').value = '';
        document.getElementById('addMeaning').value = '';
        document.getElementById('addExample').value = '';
    },

    // Set active category pill
    setActiveCategory: (categoryElement) => {
        document.querySelectorAll('.category-pill').forEach(p => 
            p.classList.remove('active')
        );
        categoryElement.classList.add('active');
    },

    // Set active tab
    setActiveTab: (tabElement) => {
        document.querySelectorAll('.tab').forEach(t => 
            t.classList.remove('active')
        );
        tabElement.classList.add('active');
    },

    // Toggle dark mode
    toggleDarkMode: () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        document.getElementById('darkModeBtn').textContent = isDark ? '☀️' : '🌙';
        return isDark;
    },

    // Load dark mode preference
    loadDarkMode: () => {
        const isDark = localStorage.getItem('darkMode') === 'true';
        if (isDark) {
            document.body.classList.add('dark-mode');
            document.getElementById('darkModeBtn').textContent = '☀️';
        }
    }
};