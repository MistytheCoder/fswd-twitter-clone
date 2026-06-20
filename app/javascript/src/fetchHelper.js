function getAuthenticityToken() {
  const meta = document.querySelector('meta[name="csrf-token"]');
  return meta ? meta.getAttribute('content') : '';
}

export function safeCredentials(options = {}) {
  return Object.assign(options, {
    credentials: 'include',
    mode: 'same-origin',
    headers: Object.assign(options.headers || {}, {
      'Content-Type': 'application/json',
      'X-CSRF-Token': getAuthenticityToken(),
    }),
  });
}

export function safeCredentialsFormData(options = {}) {
  return Object.assign(options, {
    credentials: 'include',
    mode: 'same-origin',
    headers: Object.assign(options.headers || {}, {
      'X-CSRF-Token': getAuthenticityToken(),
    }),
  });
}
