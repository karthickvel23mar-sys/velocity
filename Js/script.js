// Header scrolled and Active
$(document).ready(function () {
    $(window).on("scroll", function () {
        const $header = $(".header");
        const $sections = $("section[id]");
        const $navLinksDesktop = $(".nav-menu .nav-link");

        if ($(window).scrollTop() > 50) {
            $header.addClass("scrolled");
        } else {
            $header.removeClass("scrolled");
        }

        let current = "";
        $sections.each(function () {
            const $section = $(this);
            const sectionTop = $section.offset().top;
            if ($(window).scrollTop() >= sectionTop - 100) {
                current = $section.attr("id");
            }
        });

        $navLinksDesktop.each(function () {
            const $link = $(this);
            $link.removeClass("active");
            if ($link.attr("href") === `#${current}`) {
                $link.addClass("active");
            }
        });
    });
});

// Hero Slider Swiper
const heroSwiper = new Swiper(".heroSwiper", {
    loop: true,
    effect: "fade",
    speed: 1000,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false
    },
    pagination: {
        el: ".heroSwiper .swiper-pagination",
        clickable: true
    },
    navigation: {
        nextEl: ".heroSwiper .swiper-button-next",
        prevEl: ".heroSwiper .swiper-button-prev"
    }
});

heroSwiper.on("slideChangeTransitionStart", function () {
    $(".hero-slide").removeClass("hero-slide-active");

    const activeSlide = $(heroSwiper.slides[heroSwiper.activeIndex]);
    activeSlide.addClass("hero-slide-active");
});

$(document).ready(function () {
    const $initialSlide = $(".hero-slide").first();
    if ($initialSlide.length) {
        $initialSlide.addClass("hero-slide-active");
    }
});

// Gallery Swiper
const gallerySwiper = new Swiper(".gallerySwiper", {
    loop: true,
    spaceBetween: 30,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },
    pagination: {
        el: ".gallerySwiper .swiper-pagination",
        clickable: true
    },
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        576: {
            slidesPerView: 2
        },
        768: {
            slidesPerView: 3
        }
    }
});

// Contact Form
$(document).ready(function () {
    const $form = $("#contactForm");
    const $success = $(".form-success");
    $success.hide();

    function setMinDate() {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const min = tomorrow.toISOString().split("T")[0];
        $("#date").attr("min", min);
    }
    setMinDate();

    function showError($input, message) {
        const $group = $input.closest(".form-group");
        const $error = $group.find(".error-message");

        $input.addClass("input-error")
            .attr("aria-invalid", "true")
            .attr("aria-describedby", $input.attr("id") + "-error");

        $error.text(message).show();

        $input.focus();
    }

    function clearError($input) {
        const $group = $input.closest(".form-group");
        const $error = $group.find(".error-message");

        $input.removeClass("input-error")
            .removeAttr("aria-invalid")
            .removeAttr("aria-describedby");

        $error.text("").hide();
    }

    function validateField($input) {
        const value = $input.val().trim();
        const fieldId = $input.attr("id");
        let error = "";

        switch (fieldId) {
            case "fullName":
                if (value.length < 2) {
                    error = "Minimum 2 characters required";
                }
                break;

            case "email":
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    error = "Enter valid email address";
                }
                break;

            case "phone":
                const phoneRegex = /^[\d\s\-\+\(\)]+$/;
                const digitsOnly = value.replace(/\D/g, '');
                if (!phoneRegex.test(value) || digitsOnly.length < 10) {
                    error = "Enter valid phone number (min 10 digits)";
                }
                break;

            case "model":
                if (value === "") {
                    error = "Please select a model";
                }
                break;

            case "date":
                if (value === "") {
                    error = "Please select a date";
                }
                break;

            case "terms":
                if (!$input.is(":checked")) {
                    error = "You must agree before submitting";
                }
                break;
        }

        if (error) {
            showError($input, error);
            return false;
        } else {
            clearError($input);
            return true;
        }
    }

    $form.find("input, select").on("blur", function () {
        validateField($(this));
    });

    $form.find("input, select").on("input", function () {
        const $input = $(this);
        if ($input.hasClass("input-error")) {
            clearError($input);
        }
    });

    // Form submission
    $form.on("submit", function (e) {
        e.preventDefault();

        let isValid = true;
        const $formElements = $form.find("input, select");

        $formElements.each(function () {
            if (!validateField($(this))) {
                isValid = false;
            }
        });

        if (isValid) {
            const $submitBtn = $form.find('button[type="submit"]');
            const originalText = $submitBtn.text();
            $submitBtn.prop("disabled", true).text("Submitting...");

            setTimeout(function () {
                $form.find(".form-group, .btn-primary").fadeOut(300);

                $success.fadeIn(300).attr("role", "alert").attr("aria-live", "polite");

                $success.attr("tabindex", "-1").focus();

                setTimeout(function () {
                    $form[0].reset();
                    $success.fadeOut(300);
                    $form.find(".form-group, .btn-primary").fadeIn(300);
                    $submitBtn.prop("disabled", false).text(originalText);

                    $form.find(".input-error").removeClass("input-error");
                    $form.find(".error-message").text("").hide();
                }, 5000);
            }, 1000);
        } else {
            const $firstError = $form.find(".input-error").first();
            if ($firstError.length) {
                $firstError.focus();
            }
        }
    });

    $form.find("input, select, button, textarea").on("keydown", function (e) {
        if (e.key === "Tab") {
            return;
        }

        if (e.key === "Enter" && $(this).is("input, select, textarea")) {
            if ($(this).attr("type") !== "submit") {
                e.preventDefault();
                const $fields = $form.find("input, select, textarea, button");
                const currentIndex = $fields.index(this);
                if (currentIndex < $fields.length - 1) {
                    $fields.eq(currentIndex + 1).focus();
                }
            }
        }
    });
});

// Scroll to top button
$(document).ready(function () {
    const $scrollBtn = $("#scrollTopBtn");

    $(window).on("scroll", function () {
        if ($(window).scrollTop() > 300) {
            $scrollBtn.addClass("show");
        } else {
            $scrollBtn.removeClass("show");
        }
    });

    $scrollBtn.on("click", function () {
        const start = $(window).scrollTop();
        const duration = 800;
        let startTime = null;

        function animation(currentTime) {
            if (!startTime) startTime = currentTime;
            const progress = currentTime - startTime;
            const ease = 1 - Math.pow(1 - progress / duration, 3);

            $(window).scrollTop(start * (1 - ease));

            if (progress < duration) {
                requestAnimationFrame(animation);
            }
        }

        requestAnimationFrame(animation);
    });
});

// Mobile menu toggle
$(document).ready(function () {
    const $hamburger = $(".hamburger");
    const $mobileMenu = $("#mobileMenu");
    const $mobileLinks = $("#mobileMenu .mobile-link:not(.accordion-toggle), #mobileMenu .model-link");

    if ($hamburger.length && $mobileMenu.length) {
        $hamburger.on("click", function () {
            const isOpen = $mobileMenu.toggleClass("open").hasClass("open");
            $hamburger.toggleClass("active", isOpen);
            $("body").toggleClass("menu-open", isOpen);
            $hamburger.attr("aria-expanded", isOpen ? "true" : "false");
        });

        $mobileLinks.on("click", function () {
            $mobileMenu.removeClass("open");
            $hamburger.removeClass("active");
            $("body").removeClass("menu-open");
            $hamburger.attr("aria-expanded", "false");
        });
    }
});

// Mobile Accordion Toggle
$(document).ready(function () {
    const $accordionToggle = $(".accordion-toggle");

    if ($accordionToggle.length) {
        $accordionToggle.on("click", function () {
            const $toggle = $(this);
            const $content = $toggle.next(".accordion-content");
            const isExpanded = $toggle.attr("aria-expanded") === "true";

            $toggle.attr("aria-expanded", !isExpanded);

            if (!isExpanded) {
                $content.css({
                    "max-height": "2000px",
                    "margin-top": "1rem"
                });
            } else {
                $content.css({
                    "max-height": "0",
                    "margin-top": "0"
                });
            }
        });
    }
});