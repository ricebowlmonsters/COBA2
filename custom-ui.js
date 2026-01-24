const CustomUI = {
    init: function() {
        if (document.getElementById('custom-ui-modal')) return;

        const style = document.createElement('style');
        style.innerHTML = `
            .custom-ui-overlay {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.5); backdrop-filter: blur(2px);
                display: none; justify-content: center; align-items: center;
                z-index: 9999; opacity: 0; transition: opacity 0.2s;
            }
            .custom-ui-overlay.show { display: flex; opacity: 1; }
            .custom-ui-modal {
                background: white; padding: 24px; border-radius: 16px;
                width: 90%; max-width: 400px; text-align: center;
                box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
                transform: scale(0.9); transition: transform 0.2s;
                font-family: 'Inter', sans-serif;
            }
            .custom-ui-overlay.show .custom-ui-modal { transform: scale(1); }
            .custom-ui-icon { font-size: 48px; margin-bottom: 16px; display: block; }
            .custom-ui-title { font-size: 20px; font-weight: 700; margin: 0 0 8px 0; color: #1f2937; }
            .custom-ui-message { font-size: 15px; color: #6b7280; margin: 0 0 24px 0; line-height: 1.5; }
            .custom-ui-actions { display: flex; gap: 12px; justify-content: center; }
            .custom-ui-btn {
                flex: 1; padding: 12px; border: none; border-radius: 8px;
                font-weight: 600; cursor: pointer; font-size: 14px;
                transition: background 0.2s;
            }
            .custom-ui-btn-primary { background: #4C2A85; color: white; }
            .custom-ui-btn-primary:hover { background: #3c216b; }
            .custom-ui-btn-secondary { background: #f3f4f6; color: #374151; }
            .custom-ui-btn-secondary:hover { background: #e5e7eb; }
            .custom-ui-btn-danger { background: #ef4444; color: white; }
            .custom-ui-btn-danger:hover { background: #dc2626; }
        `;
        document.head.appendChild(style);

        const div = document.createElement('div');
        div.id = 'custom-ui-modal';
        div.className = 'custom-ui-overlay';
        div.innerHTML = `
            <div class="custom-ui-modal">
                <div id="custom-ui-icon" class="custom-ui-icon"></div>
                <h3 id="custom-ui-title" class="custom-ui-title"></h3>
                <div id="custom-ui-message" class="custom-ui-message"></div>
                <div id="custom-ui-actions" class="custom-ui-actions"></div>
            </div>
        `;
        document.body.appendChild(div);
    },

    show: function(options) {
        this.init();
        return new Promise((resolve) => {
            const overlay = document.getElementById('custom-ui-modal');
            const iconEl = document.getElementById('custom-ui-icon');
            const titleEl = document.getElementById('custom-ui-title');
            const msgEl = document.getElementById('custom-ui-message');
            const actionsEl = document.getElementById('custom-ui-actions');

            iconEl.textContent = options.icon || 'ℹ️';
            titleEl.textContent = options.title || 'Informasi';
            msgEl.innerHTML = (options.message || '').replace(/\n/g, '<br>');

            actionsEl.innerHTML = '';

            if (options.type === 'confirm') {
                const cancelBtn = document.createElement('button');
                cancelBtn.className = 'custom-ui-btn custom-ui-btn-secondary';
                cancelBtn.textContent = options.cancelText || 'Batal';
                cancelBtn.onclick = () => {
                    overlay.classList.remove('show');
                    setTimeout(() => { overlay.style.display = 'none'; resolve(false); }, 200);
                };
                actionsEl.appendChild(cancelBtn);

                const confirmBtn = document.createElement('button');
                confirmBtn.className = `custom-ui-btn ${options.danger ? 'custom-ui-btn-danger' : 'custom-ui-btn-primary'}`;
                confirmBtn.textContent = options.confirmText || 'Ya';
                confirmBtn.onclick = () => {
                    overlay.classList.remove('show');
                    setTimeout(() => { overlay.style.display = 'none'; resolve(true); }, 200);
                };
                actionsEl.appendChild(confirmBtn);
            } else {
                const okBtn = document.createElement('button');
                okBtn.className = 'custom-ui-btn custom-ui-btn-primary';
                okBtn.textContent = options.okText || 'Oke';
                okBtn.onclick = () => {
                    overlay.classList.remove('show');
                    setTimeout(() => { overlay.style.display = 'none'; resolve(true); }, 200);
                };
                actionsEl.appendChild(okBtn);
            }

            overlay.style.display = 'flex';
            setTimeout(() => overlay.classList.add('show'), 10);
        });
    },

    alert: function(message, title = 'Informasi') { return this.show({ type: 'alert', title, message, icon: 'ℹ️' }); },
    confirm: function(message, title = 'Konfirmasi', danger = false) { return this.show({ type: 'confirm', title, message, icon: '❓', danger }); },
    success: function(message, title = 'Berhasil') { return this.show({ type: 'alert', title, message, icon: '✅' }); },
    error: function(message, title = 'Error') { return this.show({ type: 'alert', title, message, icon: '❌', danger: true }); }
};