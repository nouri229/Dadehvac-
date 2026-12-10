(function () {
  var form = document.getElementById('lead-form');
  var btn = document.getElementById('submit-btn');
  var msg = document.getElementById('form-msg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    msg.className = ''; msg.style.display = 'none';
    btn.disabled = true; btn.textContent = 'Sending...';
    fetch(form.action, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.success) {
          msg.textContent = 'Thank you! Your request was sent. A local professional will contact you shortly.';
          msg.className = 'ok';
          form.reset();
        } else { throw new Error(); }
      })
      .catch(function () {
        msg.textContent = 'Something went wrong. Please try again in a moment.';
        msg.className = 'err';
      })
      .finally(function () { btn.disabled = false; btn.textContent = 'Send Request'; });
  });
})();
