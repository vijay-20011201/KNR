function showToast(msg, type, dur) {
    type = type || 'info';
    dur = dur || 3500;
    var stack = document.getElementById('toast-stack');
    if (!stack) { stack = document.createElement('div'); stack.id = 'toast-stack'; stack.className = 'toast-stack'; document.body.appendChild(stack); }
    var t = document.createElement('div');
    t.className = 'toast toast-' + type;
    t.innerHTML = '<div class="toast-body"><div class="toast-title">' + (type === 'success' ? 'Success' : type === 'error' ? 'Error' : 'Info') + '</div><div class="toast-msg">' + esc(msg) + '</div></div><button class="toast-close" onclick="this.closest(\'.toast\').remove()">&times;</button>';
    stack.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('show'); });
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 300); }, dur);
}

function esc(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function showFieldErr(id, msg) {
    var inp = document.getElementById(id);
    var err = document.getElementById(id + '-err');
    if (inp) inp.classList.add('error');
    if (err) { err.textContent = msg; err.classList.add('show'); }
}

function clearFieldErr(id) {
    var inp = document.getElementById(id);
    var err = document.getElementById(id + '-err');
    if (inp) inp.classList.remove('error');
    if (err) { err.textContent = ''; err.classList.remove('show'); }
}

function showMsg(id, msg, type) {
    var el = document.getElementById(id);
    if (!el) return;
    el.className = 'form-msg form-msg-' + (type || 'info') + ' show';
    el.innerHTML = (type === 'success' ? '&#10003; ' : type === 'error' ? '&#10007; ' : 'ℹ ') + esc(msg);
}

function hideMsg(id) {
    var el = document.getElementById(id);
    if (el) { el.className = 'form-msg'; el.textContent = ''; }
}

function required(val, label) {
    if (!val || !val.trim()) return (label || 'This field') + ' is required.';
    return '';
}

function validEmail(val) {
    if (!val) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email address.';
    return '';
}

function validPhone(val) {
    if (!val) return 'Phone number is required.';
    if (!/^\d{10}$/.test(val.trim())) return 'Enter a valid 10-digit phone number.';
    return '';
}

function validPassword(val) {
    if (!val) return 'Password is required.';
    if (val.length < 8) return 'Password must be at least 8 characters.';
    return '';
}

function generateRef() {
    return 'APP-' + new Date().getFullYear() + '-' + (Math.floor(Math.random() * 90000) + 10000);
}

function qParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}
