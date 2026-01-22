/*
 * 介護記録サポートアプリ - Main Application
 * Copyright © 2025 TRAN VI LINH
 * All Rights Reserved
 */

// Application State
const App = {
    currentCategory: "食事",
    currentTab: "vocab",
    userData: [],
    allData: [],

    // Initialize app
    init() {
        this.loadUserData();
        this.mergeData();
        this.render();
        this.setupEventListeners();
        UI.loadDarkMode();
        this.logCopyright();
    },

    // Load user data from localStorage
    loadUserData() {
        const stored = localStorage.getItem('kaigoUserData');
        this.userData = stored ? JSON.parse(stored) : [];
    },

    // Save user data to localStorage
    saveUserData() {
        localStorage.setItem('kaigoUserData', JSON.stringify(this.userData));
    },

    // Merge default data with user data
    mergeData() {
        this.allData = [...DEFAULT_DATA, ...this.userData];
    },

    // Render current view
    render() {
        const filtered = this.allData.filter(item => 
            item.category === this.currentCategory && 
            item.type === this.currentTab
        );
        UI.renderItems(filtered);
    },

    // Setup all event listeners
    setupEventListeners() {
        // Category pills
        document.querySelectorAll('.category-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                UI.setActiveCategory(pill);
                this.currentCategory = pill.dataset.category;
                this.render();
            });
        });

        // Tabs
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', () => {
                UI.setActiveTab(tab);
                this.currentTab = tab.dataset.tab;
                this.render();
            });
        });

        // Copy button
        document.getElementById('copyBtn').addEventListener('click', () => {
            this.copyToClipboard();
        });

        // Clear button
        document.getElementById('clearBtn').addEventListener('click', () => {
            this.clearEditor();
        });

        // Add button
        document.getElementById('addBtn').addEventListener('click', () => {
            this.openAddModal();
        });

        // Cancel add button
        document.getElementById('cancelAddBtn').addEventListener('click', () => {
            this.closeAddModal();
        });

        // Save add button
        document.getElementById('saveAddBtn').addEventListener('click', () => {
            this.saveNewItem();
        });

        // Settings button
        document.getElementById('settingsBtn').addEventListener('click', () => {
            UI.openModal('settingsModal');
        });

        // Close settings button
        document.getElementById('closeSettingsBtn').addEventListener('click', () => {
            UI.closeModal('settingsModal');
        });

        // Reset button
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetUserData();
        });

        // Dark mode toggle
        document.getElementById('darkModeBtn').addEventListener('click', () => {
            UI.toggleDarkMode();
        });

        // Close modals on background click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });
    },

    // Copy editor content to clipboard
    copyToClipboard() {
        const text = document.getElementById('editorText').value;
        if (!text) {
            UI.showToast('⚠️ テキストがありません');
            return;
        }
        
        navigator.clipboard.writeText(text).then(() => {
            UI.showToast('✓ コピーしました');
        }).catch(() => {
            UI.showToast('✗ コピー失敗');
        });
    },

    // Clear editor
    clearEditor() {
        if (confirm('作成エリアをクリアしますか？')) {
            document.getElementById('editorText').value = '';
            UI.showToast('✓ クリアしました');
        }
    },

    // Open add modal
    openAddModal() {
        UI.openModal('addModal');
        document.getElementById('addCategory').value = this.currentCategory;
        document.getElementById('addType').value = this.currentTab;
    },

    // Close add modal
    closeAddModal() {
        UI.closeModal('addModal');
        UI.resetAddForm();
    },

    // Save new item
    saveNewItem() {
        const category = document.getElementById('addCategory').value;
        const type = document.getElementById('addType').value;
        const jp = document.getElementById('addJp').value.trim();
        const furigana = document.getElementById('addFurigana').value.trim();
        const meaning = document.getElementById('addMeaning').value.trim();
        const example = document.getElementById('addExample').value.trim();

        // Validation
        if (!jp || !meaning || !example) {
            UI.showToast('⚠️ 必須項目を入力してください');
            return;
        }

        // Create new item
        const newItem = {
            id: Date.now(),
            category,
            type,
            jp,
            furigana,
            meaning_vi: meaning,
            example,
            source: 'user'
        };

        // Add to user data
        this.userData.push(newItem);
        this.saveUserData();
        this.mergeData();
        this.render();
        
        this.closeAddModal();
        UI.showToast('✓ 追加しました');
    },

    // Reset user data
    resetUserData() {
        if (confirm('追加したすべてのデータを削除しますか？')) {
            localStorage.removeItem('kaigoUserData');
            this.userData = [];
            this.mergeData();
            this.render();
            UI.showToast('✓ リセットしました');
            UI.closeModal('settingsModal');
        }
    },

    // Log copyright in console
    logCopyright() {
        console.log('%c介護記録サポート', 'font-size: 20px; font-weight: bold; color: #2196F3;');
        console.log('%cCopyright © 2025 TRAN VI LINH', 'font-size: 14px; color: #666;');
        console.log('%cAll Rights Reserved', 'font-size: 12px; color: #999;');
    }
};

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});