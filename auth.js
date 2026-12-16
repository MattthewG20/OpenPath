(() => {
    const $ = selector => document.querySelector(selector);
    const accountsKey = 'openpath_accounts';
    let registering = false;

    const accounts = () => {
        try {
            return JSON.parse(localStorage.getItem(accountsKey) || '[]');
        } catch {
            return [];
        }
    };

    const save = list => localStorage.setItem(accountsKey, JSON.stringify(list));

    const activate = account => {
        if (localStorage.getItem('openpath_legacy_migrated') !== '1') {
            ['profile', 'apps', 'saved', 'read', 'reminders', 'dismissed', 'settings'].forEach(key => {
                const oldValue = localStorage.getItem('openpath_' + key);
                const newKey = 'openpath_user_' + account.id + '_' + key;

                if (oldValue !== null && localStorage.getItem(newKey) === null) {
                    localStorage.setItem(newKey, oldValue);
                }
            });

            localStorage.setItem('openpath_legacy_migrated', '1');
        }

        localStorage.setItem('openpath_current_account', JSON.stringify({
            id: account.id,
            email: account.email,
            name: account.name,
            role: account.role
        }));

        location.href = 'index.html';
    };

    const message = (text, isError = false) => {
        $('#auth-message').textContent = text;
        $('#auth-message').classList.toggle('error', isError);
    };

    const renderAccounts = () => {
        const list = accounts();
        $('#saved-accounts').innerHTML = list.length
            ? `<h3>Saved accounts on this device</h3>${list.map(account => `
                <button class="saved-account" type="button" data-email="${encodeURIComponent(account.email)}">
                    <span>
                        <strong>${account.name || account.email}</strong>
                        <small>${account.role} account · ${account.email}</small>
                    </span>
                    <span>Sign in →</span>
                </button>
            `).join('')}`
            : '';

        document.querySelectorAll('.saved-account').forEach(button => {
            button.onclick = () => {
                const email = decodeURIComponent(button.dataset.email);
                $('#auth-form [name=email]').value = email;
                $('#auth-form [name=password]').focus();
            };
        });
    };

    const setMode = () => {
        $('#auth-title').textContent = registering ? 'Create your account' : 'Sign in';
        $('#auth-submit').textContent = registering ? 'Create account' : 'Sign in';
        $('#register-fields').hidden = !registering;
        $('#auth-switch-text').textContent = registering
            ? 'Already have an account?'
            : 'New to OpenPath?';
        $('#auth-toggle').textContent = registering ? 'Sign in' : 'Create an account';
        $('#auth-form [name=password]').autocomplete = registering
            ? 'new-password'
            : 'current-password';
    };

    $('#auth-toggle').onclick = () => {
        registering = !registering;
        message('');
        setMode();
    };

    $('#auth-form').onsubmit = event => {
        event.preventDefault();

        const formData = Object.fromEntries(new FormData(event.target));
        const list = accounts();
        const email = formData.email.trim().toLowerCase();

        if (registering) {
            if (list.some(account => account.email === email)) {
                return message('An account with this email already exists.', true);
            }

            const account = {
                id: 'acct_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
                email,
                password: formData.password,
                name: formData.name.trim() || email.split('@')[0],
                role: formData.role,
                createdAt: new Date().toISOString()
            };

            list.push(account);
            save(list);
            activate(account);
            return;
        }

        const account = list.find(item =>
            item.email === email && item.password === formData.password
        );

        if (!account) {
            return message(
                'Email or password was not recognized. Try again or create an account.',
                true
            );
        }

        activate(account);
    };

    renderAccounts();
    setMode();

    if (
        localStorage.getItem('openpath_current_account') &&
        !new URLSearchParams(location.search).has('switch')
    ) {
        location.replace('index.html');
    }
})();
