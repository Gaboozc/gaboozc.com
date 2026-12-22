(function () {
  function currentLang() {
    var lang = document.documentElement.getAttribute('data-lang');
    return lang === 'es' ? 'es' : 'en';
  }

  function formMsg(form, key) {
    var lang = currentLang();
    return form.getAttribute('data-msg-' + key + '-' + lang) || form.getAttribute('data-msg-' + key + '-en') || '';
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    var methodEl = document.getElementById('contactMethod');
    var emailField = document.getElementById('email-field');
    var phoneFields = document.getElementById('phone-fields');
    var emailEl = document.getElementById('email');
    var countryEl = document.getElementById('countryCode');
    var phoneEl = document.getElementById('phone');
    var messageEl = document.getElementById('message');
    var submitBtn = document.getElementById('contact-submit');
    var statusEl = document.getElementById('contact-status');
    var successEl = document.getElementById('contact-success');

    if (!form || !methodEl || !emailField || !phoneFields || !emailEl || !countryEl || !phoneEl || !messageEl) return;
    if (form.dataset.bound === '1') {
      syncMethodFields();
      return;
    }
    form.dataset.bound = '1';

    var minLen = Number(form.getAttribute('data-msg-min') || '15');
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

    function syncMethodFields() {
      var method = methodEl.value;
      var showEmail = method === 'email';
      var showPhone = method === 'phone' || method === 'whatsapp';

      emailField.hidden = !showEmail;
      phoneFields.hidden = !showPhone;

      emailEl.required = showEmail;
      countryEl.required = showPhone;
      phoneEl.required = showPhone;

      if (!showEmail) {
        emailEl.value = '';
        setError('email', null);
      }
      if (!showPhone) {
        countryEl.value = '';
        phoneEl.value = '';
        setError('countryCode', null);
        setError('phone', null);
      }
    }

    function validateLiveMessage() {
      var value = messageEl.value.trim();
      if (!value) {
        setError('message', formMsg(form, 'required'));
        return false;
      }
      if (value.length < minLen) {
        setError('message', formMsg(form, 'short'));
        return false;
      }
      setError('message', null);
      return true;
    }

    function validateAll() {
      clearErrors();
      var ok = true;
      var required = formMsg(form, 'required');
      var data = new FormData(form);
      var firstName = String(data.get('firstName') || '').trim();
      var lastName = String(data.get('lastName') || '').trim();
      var method = methodEl.value;
      var topic = String(data.get('topic') || '').trim();

      if (!firstName) {
        setError('firstName', required);
        ok = false;
      }
      if (!lastName) {
        setError('lastName', required);
        ok = false;
      }
      if (!method) {
        setError('contactMethod', required);
        ok = false;
      }
      if (!topic) {
        setError('topic', required);
        ok = false;
      }

      if (method === 'email') {
        var email = emailEl.value.trim();
        if (!email) {
          setError('email', required);
          ok = false;
        } else if (!emailRe.test(email)) {
          setError('email', formMsg(form, 'email'));
          ok = false;
        }
      } else if (method === 'phone' || method === 'whatsapp') {
        if (!countryEl.value) {
          setError('countryCode', required);
          ok = false;
        }
        if (!phoneEl.value.trim()) {
          setError('phone', required);
          ok = false;
        }
      }

      if (!validateLiveMessage()) ok = false;
      return ok;
    }

    methodEl.addEventListener('change', function () {
      setError('contactMethod', null);
      syncMethodFields();
    });
    messageEl.addEventListener('input', validateLiveMessage);
    messageEl.addEventListener('blur', validateLiveMessage);
    document.addEventListener('gz:lang', function () {
      var err = form.querySelector('[data-error-for="message"]');
      if (err && !err.hidden) validateLiveMessage();
      if (submitBtn && !submitBtn.disabled) {
        submitBtn.textContent = formMsg(form, 'submit');
      }
    });

    ['firstName', 'lastName', 'topic', 'email', 'countryCode', 'phone'].forEach(function (name) {
      var el = form.elements.namedItem(name);
      if (!el) return;
      el.addEventListener('change', function () {
        setError(name, null);
      });
      el.addEventListener('input', function () {
        setError(name, null);
      });
    });

    syncMethodFields();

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
        formType: 'contact',
        firstName: String(data.get('firstName') || ''),
        lastName: String(data.get('lastName') || ''),
        contactMethod: String(data.get('contactMethod') || ''),
        email: String(data.get('email') || ''),
        countryCode: String(data.get('countryCode') || ''),
        phone: String(data.get('phone') || ''),
        topic: String(data.get('topic') || ''),
        message: String(data.get('message') || ''),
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactForm);
  } else {
    initContactForm();
  }
  document.addEventListener('astro:page-load', initContactForm);
})();
