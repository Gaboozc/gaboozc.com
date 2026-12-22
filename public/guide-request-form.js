(function () {
  function currentLang() {
    var lang = document.documentElement.getAttribute('data-lang');
    return lang === 'es' ? 'es' : 'en';
  }

  function formMsg(form, key) {
    var lang = currentLang();
    return form.getAttribute('data-msg-' + key + '-' + lang) || form.getAttribute('data-msg-' + key + '-en') || '';
  }

  function initGuideRequestForms() {
    var forms = document.querySelectorAll('form.guide-request-form');
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    forms.forEach(function (form) {
      if (form.dataset.bound === '1') return;
      form.dataset.bound = '1';

      var section = form.closest('#request-guide');
      var statusEl = form.querySelector('.form-status');
      var submitBtn = form.querySelector('button[type="submit"]');
      var successEl = section ? section.querySelector('[data-guide-success]') : null;

      function setError(name, message) {
        var el = form.querySelector('[data-error-for="' + name + '"]');
        var control = form.elements.namedItem(name);
        if (!el) return;
        if (message) {
          el.textContent = message;
          el.hidden = false;
          if (control && control.setAttribute) control.setAttribute('aria-invalid', 'true');
        } else {
          el.textContent = '';
          el.hidden = true;
          if (control && control.removeAttribute) control.removeAttribute('aria-invalid');
        }
      }

      function clearErrors() {
        form.querySelectorAll('[data-error-for]').forEach(function (node) {
          node.textContent = '';
          node.hidden = true;
        });
        form.querySelectorAll('[aria-invalid]').forEach(function (node) {
          node.removeAttribute('aria-invalid');
        });
      }

      function validateAll() {
        clearErrors();
        var ok = true;
        var required = formMsg(form, 'required');
        var data = new FormData(form);
        var email = String(data.get('email') || '').trim();
        var guide = String(data.get('guide') || '').trim();
        var edition = String(data.get('edition') || '').trim();

        if (!email) {
          setError('email', required);
          ok = false;
        } else if (!emailRe.test(email)) {
          setError('email', formMsg(form, 'email'));
          ok = false;
        }
        if (!guide) {
          setError('guide', required);
          ok = false;
        }
        if (!edition) {
          setError('edition', required);
          ok = false;
        }
        return ok;
      }

      ['email', 'guide', 'edition'].forEach(function (name) {
        var el = form.elements.namedItem(name);
        if (!el) return;
        el.addEventListener('change', function () {
          setError(name, null);
        });
        el.addEventListener('input', function () {
          setError(name, null);
        });
      });

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!submitBtn || !statusEl || !successEl) return;

        statusEl.textContent = '';
        statusEl.classList.remove('is-error');

        if (!validateAll()) {
          statusEl.textContent = formMsg(form, 'required');
          statusEl.classList.add('is-error');
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = formMsg(form, 'sending');

        var data = new FormData(form);
        var payload = {
          formType: 'guide',
          email: String(data.get('email') || ''),
          guide: String(data.get('guide') || ''),
          edition: String(data.get('edition') || ''),
          company_website: String(data.get('company_website') || ''),
        };

        fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
          .then(function (res) {
            return res.json().catch(function () {
              return {};
            }).then(function (body) {
              return { res: res, body: body };
            });
          })
          .then(function (result) {
            if (!result.res.ok || !result.body.ok) {
              statusEl.textContent = result.body.error || formMsg(form, 'err');
              statusEl.classList.add('is-error');
              submitBtn.disabled = false;
              submitBtn.textContent = formMsg(form, 'submit');
              return;
            }
            form.hidden = true;
            successEl.hidden = false;
          })
          .catch(function () {
            statusEl.textContent = formMsg(form, 'net');
            statusEl.classList.add('is-error');
            submitBtn.disabled = false;
            submitBtn.textContent = formMsg(form, 'submit');
          });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGuideRequestForms);
  } else {
    initGuideRequestForms();
  }
  document.addEventListener('astro:page-load', initGuideRequestForms);
})();
