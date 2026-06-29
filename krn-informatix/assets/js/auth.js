var AUTH_KEY = 'krn_session';

var VALID_USERS = {
    vijay: 'Password@123', viki: 'Password@123', bala: 'Password@123',
    anil: 'Password@123', kumar: 'Password@123', dilli: 'Password@123',
    bhargav: 'Password@123', prashant: 'Password@123', naveen: 'Password@123',
    karthik: 'Password@123'
};

function loginUser(username, password) {
    var u = username.trim().toLowerCase();
    if (!VALID_USERS[u]) return { ok: false, msg: 'Invalid username or password.' };
    if (VALID_USERS[u] !== password) return { ok: false, msg: 'Invalid username or password.' };
    return { ok: true, username: u };
}

function setSession(username) {
    sessionStorage.setItem(AUTH_KEY, JSON.stringify({ username: username, time: Date.now() }));
}

function getSession() {
    var raw = sessionStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
}

function isLoggedIn() { return !!sessionStorage.getItem(AUTH_KEY); }

function clearSession() { sessionStorage.removeItem(AUTH_KEY); }

function logout() {
    clearSession();
    var depth = window.location.pathname.split('/').length - 1;
    var prefix = depth > 2 ? '../' : '';
    window.location.href = prefix + 'index.html';
}

function requireLogin() {
    if (!isLoggedIn()) {
        var depth = window.location.pathname.split('/').length - 1;
        var prefix = depth > 2 ? '../' : '';
        window.location.href = prefix + 'index.html';
        return false;
    }
    return true;
}

function fillUserInfo() {
    var s = getSession();
    if (!s) return;
    document.querySelectorAll('[data-user]').forEach(function (el) {
        el.textContent = s.username;
    });
    document.querySelectorAll('[data-avatar]').forEach(function (el) {
        el.textContent = s.username.substring(0, 2).toUpperCase();
    });
}
