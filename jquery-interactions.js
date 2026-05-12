/* ============================================================
   CV Personnel Interactif — jquery-interactions.js
   Gestion : navbar, accordéon, barres de compétences,
             scroll reveal, validation formulaire
   ============================================================ */

$(function () {

  /* ── 1. NAVBAR SCROLL ─────────────────────────────────── */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $('#navbar').css({ padding: '.6rem 3rem', boxShadow: '0 4px 20px rgba(0,0,0,.4)' });
    } else {
      $('#navbar').css({ padding: '1rem 3rem', boxShadow: 'none' });
    }
  });

  /* ── 2. HAMBURGER MENU ────────────────────────────────── */
  $('.hamburger').on('click', function () {
    $('#navbar nav').toggleClass('open');
    $(this).toggleClass('active');
  });

  // Ferme le menu au clic sur un lien
  $('#navbar nav a').on('click', function () {
    $('#navbar nav').removeClass('open');
    $('.hamburger').removeClass('active');
  });

  /* ── 3. NAV ACTIVE LINK ───────────────────────────────── */
  const sections = $('section[id]');

  $(window).on('scroll.nav', function () {
    const scrollY = $(this).scrollTop() + 120;
    sections.each(function () {
      const top = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      const id = $(this).attr('id');
      if (scrollY >= top && scrollY < bottom) {
        $('#navbar nav a').removeClass('active');
        $(`#navbar nav a[href="#${id}"]`).addClass('active');
      }
    });
  });

  /* ── 4. SCROLL REVEAL ─────────────────────────────────── */
  function checkReveal () {
    const winH = $(window).height();
    $('.reveal').each(function () {
      if ($(this).offset().top < $(window).scrollTop() + winH - 60) {
        $(this).addClass('visible');
      }
    });
  }
  checkReveal();
  $(window).on('scroll.reveal', checkReveal);

  /* ── 5. BARRES DE COMPÉTENCES (animées au scroll) ─────── */
  let skillsAnimated = false;

  function animateSkills () {
    if (skillsAnimated) return;
    const sectionTop = $('#competences').offset().top;
    const winScroll  = $(window).scrollTop() + $(window).height();

    if (winScroll > sectionTop + 100) {
      skillsAnimated = true;
      $('.skill-bar').each(function () {
        const target = $(this).data('width');
        // Animation jQuery width
        $(this).animate({ width: target + '%' }, {
          duration: 1200,
          easing: 'swing',
          step: function (now) {
            // Met à jour le pourcentage affiché
            const pct = Math.round(now);
            $(this).closest('.skill-item').find('.skill-pct').text(pct + '%');
          }
        });
      });
    }
  }

  $(window).on('scroll.skills', animateSkills);
  animateSkills(); // vérifie au chargement si déjà visible

  /* ── 6. ACCORDÉON FORMATION ───────────────────────────── */
  // Ouvrir le premier item par défaut
  $('.acc-item:first-child').addClass('active').find('.acc-body').show();

  $('.acc-header').on('click', function () {
    const $item   = $(this).closest('.acc-item');
    const $body   = $item.find('.acc-body');
    const isOpen  = $item.hasClass('active');

    // Ferme tous
    $('.acc-item').removeClass('active').find('.acc-body').slideUp(350);

    // Ouvre celui cliqué si était fermé
    if (!isOpen) {
      $item.addClass('active');
      $body.slideDown(350);
    }
  });

  /* ── 7. HOVER EFFECT — SKILL CARDS ───────────────────── */
  $(document).on('mouseenter', '.skill-item', function () {
    $(this).find('.skill-bar').css('filter', 'brightness(1.25)');
  }).on('mouseleave', '.skill-item', function () {
    $(this).find('.skill-bar').css('filter', 'brightness(1)');
  });

  /* ── 8. VALIDATION FORMULAIRE ─────────────────────────── */
  function validateEmail (email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError ($input, $msg, msg) {
    $input.addClass('error');
    $msg.text(msg).addClass('show');
  }

  function clearError ($input, $msg) {
    $input.removeClass('error');
    $msg.removeClass('show');
  }

  // Validation en temps réel
  $(document).on('input', '#contact-form input, #contact-form textarea', function () {
    const $this = $(this);
    const $msg  = $this.siblings('.error-msg');
    if ($this.val().trim()) {
      if ($this.attr('type') === 'email') {
        if (validateEmail($this.val().trim())) clearError($this, $msg);
      } else {
        clearError($this, $msg);
      }
    }
  });

  // Soumission
  $(document).on('submit', '#contact-form', function (e) {
    e.preventDefault();
    let valid = true;

    const $nom   = $('#f-nom');
    const $email = $('#f-email');
    const $msg   = $('#f-message');

    const $nomErr   = $nom.siblings('.error-msg');
    const $emailErr = $email.siblings('.error-msg');
    const $msgErr   = $msg.siblings('.error-msg');

    // Nom
    if (!$nom.val().trim()) {
      setError($nom, $nomErr, 'Le nom est obligatoire.');
      valid = false;
    } else {
      clearError($nom, $nomErr);
    }

    // Email
    if (!$email.val().trim()) {
      setError($email, $emailErr, "L'email est obligatoire.");
      valid = false;
    } else if (!validateEmail($email.val().trim())) {
      setError($email, $emailErr, "Format d'email invalide.");
      valid = false;
    } else {
      clearError($email, $emailErr);
    }

    // Message
    if (!$msg.val().trim()) {
      setError($msg, $msgErr, 'Le message est obligatoire.');
      valid = false;
    } else {
      clearError($msg, $msgErr);
    }

    if (valid) {
      // Simule l'envoi
      const $btn = $('#contact-form .btn-primary');
      $btn.text('Envoi en cours…').prop('disabled', true);

      setTimeout(function () {
        $('#contact-form').fadeOut(300, function () {
          $('#form-success').fadeIn(400);
        });
        $btn.text('Envoyer').prop('disabled', false);
      }, 1200);
    }
  });

  /* ── 9. SMOOTH SCROLL pour les liens de nav ────────────── */
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: target.offset().top - 70
      }, 700, 'swing');
    }
  });

});