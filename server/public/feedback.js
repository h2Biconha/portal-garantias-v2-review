(() => {
  const queue = [];
  let active = false;

  function enqueue(options) {
    return new Promise(resolve => {
      queue.push({ ...options, resolve });
      if (!active) showNext();
    });
  }

  function showNext() {
    const item = queue.shift();
    if (!item) { active = false; return; }
    active = true;

    const previousFocus = document.activeElement;
    const overlay = document.createElement('div');
    overlay.className = 'feedback-overlay';
    const dialog = document.createElement('section');
    dialog.className = `feedback-dialog feedback-${item.kind || 'info'}`;
    dialog.setAttribute('role', item.confirm || item.credentials ? 'alertdialog' : 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'feedback-title');
    dialog.setAttribute('aria-describedby', 'feedback-message');

    const heading = document.createElement('h2');
    heading.id = 'feedback-title';
    heading.textContent = item.title || (item.confirm ? 'Confirme esta ação' : 'Aviso');
    const message = document.createElement('p');
    message.id = 'feedback-message';
    message.textContent = item.message || '';
    let loginInput = null;
    let passwordInput = null;
    if (item.credentials) {
      const form = document.createElement('form');
      form.className = 'feedback-credentials';
      form.noValidate = true;
      const loginLabel = document.createElement('label');
      loginLabel.htmlFor = 'feedback-login';
      loginLabel.textContent = 'Login ou e-mail';
      loginInput = document.createElement('input');
      loginInput.id = 'feedback-login';
      loginInput.name = 'username';
      loginInput.autocomplete = 'username';
      loginInput.required = true;
      const passwordLabel = document.createElement('label');
      passwordLabel.htmlFor = 'feedback-password';
      passwordLabel.textContent = 'Senha';
      passwordInput = document.createElement('input');
      passwordInput.id = 'feedback-password';
      passwordInput.name = 'password';
      passwordInput.type = 'password';
      passwordInput.autocomplete = 'current-password';
      passwordInput.required = true;
      form.append(loginLabel, loginInput, passwordLabel, passwordInput);
      dialog.appendChild(form);
    }
    const actions = document.createElement('div');
    actions.className = 'feedback-actions';
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'btn btn-secondary';
    cancel.textContent = item.confirm || item.credentials ? 'Cancelar' : 'Fechar';
    actions.appendChild(cancel);
    let accept = null;
    if (item.confirm || item.credentials) {
      accept = document.createElement('button');
      accept.type = 'button';
      accept.className = item.danger ? 'btn btn-danger' : 'btn btn-primary';
      accept.textContent = item.confirmLabel || (item.credentials ? 'Entrar novamente' : 'Confirmar');
      actions.appendChild(accept);
    }
    dialog.prepend(heading, message);
    dialog.appendChild(actions);
    overlay.appendChild(dialog);

    const inertSiblings = Array.from(document.body.children).filter(node => node !== overlay).map(node => ({ node, wasInert: node.inert }));
    inertSiblings.forEach(({ node }) => { node.inert = true; });
    document.body.appendChild(overlay);
    (loginInput || accept || cancel).focus();

    let settled = false;
    function finish(value) {
      if (settled) return;
      settled = true;
      document.removeEventListener('keydown', onKeydown, true);
      overlay.remove();
      inertSiblings.forEach(({ node, wasInert }) => { node.inert = wasInert; });
      if (previousFocus && previousFocus.isConnected && !previousFocus.disabled) previousFocus.focus();
      item.resolve(value);
      active = false;
      queueMicrotask(showNext);
    }
    function onKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        finish(false);
      } else if (event.key === 'Tab') {
        const focusable = Array.from(dialog.querySelectorAll('button:not([disabled]), input:not([disabled])'));
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }
    document.addEventListener('keydown', onKeydown, true);
    cancel.addEventListener('click', () => finish(false));
    if (accept) accept.addEventListener('click', () => {
      if (item.credentials) {
        const login = loginInput.value.trim();
        const password = passwordInput.value;
        if (!login) { loginInput.setAttribute('aria-invalid', 'true'); loginInput.focus(); return; }
        if (!password) { passwordInput.setAttribute('aria-invalid', 'true'); passwordInput.focus(); return; }
        finish({ login, password });
      } else finish(true);
    });
    if (item.credentials) {
      dialog.querySelector('form').addEventListener('submit', event => {
        event.preventDefault();
        accept.click();
      });
    }
  }

  window.portalFeedback = {
    notify(message, options = {}) {
      const text = String(message ?? '');
      const kind = options.kind || (/\b(erro|falha|não foi possível|não foi possível)\b/i.test(text) ? 'error' : (/sucesso|registrad[ao]|confirmad[ao]|aprovad[ao]/i.test(text) ? 'success' : 'info'));
      return enqueue({ title: options.title || (kind === 'error' ? 'Não foi possível concluir' : kind === 'success' ? 'Concluído' : 'Aviso'), message: text, kind });
    },
    confirm(message, options = {}) {
      return enqueue({ ...options, message: String(message ?? ''), confirm: true, kind: options.danger ? 'error' : 'info' });
    },
    credentials(message) {
      return enqueue({ title: 'Entre novamente para continuar', message: String(message ?? ''), credentials: true, kind: 'info' });
    }
  };
})();
