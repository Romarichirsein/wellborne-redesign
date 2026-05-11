"use client";

export default function Scripts() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `
    <script src="/wp-includes/js/jquery/jquery.min.js?ver=3.7.1" id="jquery-core-js"></script>
    <script src="/wp-includes/js/jquery/jquery-migrate.min.js?ver=3.4.1" id="jquery-migrate-js"></script>
    <script id="jquery-js-after">
        var $ = jQuery.noConflict();
        ! function($) {
            "use strict";
            $(document).ready(function() {
                $(this).scrollTop() > 100 && $(".hfe-scroll-to-top-wrap").removeClass("hfe-scroll-to-top-hide"), $(window).scroll(function() {
                    $(this).scrollTop() < 100 ? $(".hfe-scroll-to-top-wrap").fadeOut(300) : $(".hfe-scroll-to-top-wrap").fadeIn(300)
                }), $(".hfe-scroll-to-top-wrap").on("click", function() {
                    $("html, body").animate({
                        scrollTop: 0
                    }, 300);
                    return !1
                })
            })
        }(jQuery);
        ! function($) {
            'use strict';
            $(document).ready(function() {
                var bar = $('.hfe-reading-progress-bar');
                if (!bar.length) return;
                $(window).on('scroll', function() {
                    var s = $(window).scrollTop(),
                        d = $(document).height() - $(window).height(),
                        p = d ? s / d * 100 : 0;
                    bar.css('width', p + '%')
                });
            });
        }(jQuery);
        //# sourceURL=jquery-js-after
    </script>
    
    <script src="/wp-includes/js/dist/hooks.min.js?ver=dd5603f07f9220ed27f1" id="wp-hooks-js"></script>
    <script src="/wp-includes/js/dist/i18n.min.js?ver=c26c3dc7bed366793375" id="wp-i18n-js"></script>
    <script id="wp-i18n-js-after">
        wp.i18n.setLocaleData({
            'text direction\u0004ltr': ['ltr']
        });
        //# sourceURL=wp-i18n-js-after
    </script>
    <script id="contact-form-7-js-before">
        var wpcf7 = {
            "api": {
                "root": "https:\/\/wpriverthemes.com\/aigocy\/wp-json\/",
                "namespace": "contact-form-7\/v1"
            },
            "cached": 1
        };
        //# sourceURL=contact-form-7-js-before
    </script>
    <script src="/wp-content/plugins/contact-form-7/includes/js/index.js?ver=6.1.5" id="contact-form-7-js"></script>
    <script id="elementor-frontend-js-before">
        var elementorFrontendConfig = {
            "environmentMode": {
                "edit": false,
                "wpPreview": false,
                "isScriptDebug": false
            },
            "i18n": {
                "shareOnFacebook": "Share on Facebook",
                "shareOnTwitter": "Share on Twitter",
                "pinIt": "Pin it",
                "download": "Download",
                "downloadImage": "Download image",
                "fullscreen": "Fullscreen",
                "zoom": "Zoom",
                "share": "Share",
                "playVideo": "Play Video",
                "previous": "Previous",
                "next": "Next",
                "close": "Close",
                "a11yCarouselPrevSlideMessage": "Previous slide",
                "a11yCarouselNextSlideMessage": "Next slide",
                "a11yCarouselFirstSlideMessage": "This is the first slide",
                "a11yCarouselLastSlideMessage": "This is the last slide",
                "a11yCarouselPaginationBulletMessage": "Go to slide"
            },
            "is_rtl": false,
            "breakpoints": {
                "xs": 0,
                "sm": 480,
                "md": 768,
                "lg": 1025,
                "xl": 1440,
                "xxl": 1600
            },
            "responsive": {
                "breakpoints": {
                    "mobile": {
                        "label": "Mobile Portrait",
                        "value": 767,
                        "default_value": 767,
                        "direction": "max",
                        "is_enabled": true
                    },
                    "tablet": {
                        "label": "Tablet Portrait",
                        "value": 1024,
                        "default_value": 1024,
                        "direction": "max",
                        "is_enabled": true
                    }
                },
                "hasCustomBreakpoints": false
            },
            "version": "4.0.1",
            "is_static": false,
            "experimentalFeatures": {
                "e_font_icon_svg": true,
                "additional_custom_breakpoints": true,
                "container": true,
                "e_optimized_markup": true,
                "e_pro_free_trial_popup": true,
                "nested-elements": true,
                "global_classes_should_enforce_capabilities": true,
                "e_variables": true,
                "e_opt_in_v4_page": true,
                "e_components": true,
                "e_interactions": true,
                "e_widget_creation": true,
                "import-export-customization": true
            },
            "urls": {
                "assets": "https:\/\/wpriverthemes.com\/aigocy\/wp-content\/plugins\/elementor\/assets\/",
                "ajaxurl": "https:\/\/wpriverthemes.com\/aigocy\/wp-admin\/admin-ajax.php",
                "uploadUrl": "https:\/\/wpriverthemes.com\/aigocy\/wp-content\/uploads"
            },
            "nonces": {
                "floatingButtonsClickTracking": "ca9a48c841",
                "atomicFormsSendForm": "60cd5c0066"
            },
            "swiperClass": "swiper",
            "settings": {
                "page": [],
                "editorPreferences": []
            },
            "kit": {
                "active_breakpoints": ["viewport_mobile", "viewport_tablet"],
                "global_image_lightbox": "yes",
                "lightbox_enable_counter": "yes",
                "lightbox_enable_fullscreen": "yes",
                "lightbox_enable_zoom": "yes",
                "lightbox_enable_share": "yes",
                "lightbox_title_src": "title",
                "lightbox_description_src": "description"
            }
        };
        //# sourceURL=elementor-frontend-js-before
    </script>
    <script src="/wp-content/plugins/elementor/assets/js/frontend.min.js?ver=4.0.1" id="elementor-frontend-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/bootstrap.min.js" id="bootstrap-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/jquery.nice-select.min.js" id="nice-select-js"></script>
    <script src="/wp-content/plugins/elementor/assets/lib/swiper/v8/swiper.min.js?ver=8.4.5" id="swiper-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/slick.min.js" id="slick-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/countto.js" id="countto-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/carousel.js" id="carousel-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/infinityslide.js" id="infinityslide-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/ScrollSmooth.js" id="scrollsmooth-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/gsap.min.js" id="gsap-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/ScrollTrigger.min.js" id="scrolltrigger-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/ScrollToPlugin.min.js" id="scrolltoplugin-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/gsapAnimation.js" id="gsap-animation-js"></script>
    <script src="/wp-content/themes/aigocy/assets/js/main.js" id="aigocy-main-js"></script>
    ` }} />
  );
}