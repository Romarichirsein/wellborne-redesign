'use client';

export default function HomeAnimatedPage() {
  return (
    <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `

    <canvas class="cursor-trail" id="trail" style="display: none;"></canvas>

    <!-- Scroll Top -->
    <button id="goTop">
        <span class="border-progress"></span>
        <span class="ic-wrap">
            <span class="icon icon-long-arrow-alt-up-solid"></span>
        </span>
    </button>
    <!-- /Scroll Top -->

    <div id="page" class="hfeed site">

        <header id="masthead" itemscope="itemscope" itemtype="https://schema.org/WPHeader">
            <p class="main-title bhf-hidden" itemprop="headline"><a href="/" title="Aigocy &#8211; AI Agency " rel="home">Aigocy &#8211; AI Agency </a></p>
            <div data-elementor-type="wp-post" data-elementor-id="13" class="elementor elementor-13">
                <div class="elementor-element elementor-element-182624e e-con-full e-flex e-con e-parent" data-id="182624e" data-element_type="container" data-e-type="container">
                    <div class="elementor-element elementor-element-2ccb5aa elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_header_widget" data-id="2ccb5aa" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_header_widget.default">
                        <div class="elementor-widget-container">
                            <!-- Header -->
                            <header class="tf-header header2">
                                <div class="header-inner">
                                    <a href="/" class="logo-site">
                    <img src="/wp-content/themes/aigocy/assets/images/logo/logo.svg" alt="">
                </a>
                                    <div class="box-navigation">
                                        <ul id="menu-main-menu" class="nav-menu-main">
                                            <li class="menu-item has-child"><a href="#" class="item-link link1 active">Home</a>
                                                <ul class="sub-menu">
                                                    <li class="sub-menu-item"><a href="/" class="item-link link1 active">Home Gradient</a></li>
                                                    <li class="sub-menu-item"><a href="/home-animated" class="item-link link1">Home Animated</a></li>
                                                </ul>
                                            </li>
                                            <li class="menu-item"><a href="/about" class="item-link link1">About</a></li>
                                            <li class="menu-item has-child"><a href="#" class="item-link link1">Services</a>
                                                <ul class="sub-menu">
                                                    <li class="sub-menu-item"><a href="/services" class="item-link link1">Services</a></li>
                                                    <li class="sub-menu-item"><a href="/service-single" class="item-link link1">Service Single</a></li>
                                                </ul>
                                            </li>
                                            <li class="menu-item has-child"><a href="#" class="item-link link1">Works</a>
                                                <ul class="sub-menu">
                                                    <li class="sub-menu-item"><a href="/works" class="item-link link1">Works</a></li>
                                                    <li class="sub-menu-item"><a href="/works-single" class="item-link link1">Works Single</a></li>
                                                </ul>
                                            </li>
                                            <li class="menu-item has-child"><a href="#" class="item-link link1">Blog</a>
                                                <ul class="sub-menu">
                                                    <li class="sub-menu-item"><a href="/blog" class="item-link link1">Blog Standard</a></li>
                                                    <li class="sub-menu-item"><a href="/blog-grid-2" class="item-link link1">Blog Grid 2</a></li>
                                                    <li class="sub-menu-item"><a href="/blog-grid-3" class="item-link link1">Blog Grid 3</a></li>
                                                    <li class="sub-menu-item"><a href="/blog-single" class="item-link link1">Blog Single</a></li>
                                                </ul>
                                            </li>
                                            <li class="menu-item"><a href="/contact" class="item-link link1">Contact</a></li>
                                        </ul>
                                    </div>
                                    <a href="/contact" class="tf-btn d-lg-flex d-none">
                    Start a Project                </a>
                                    <a href="#" class="tf-btn open-mb-menu mobile-menu d-lg-none d-flex">
                    <i class="icon icon-grip-lines-solid"></i>
                </a>
                                </div>
                            </header>
                            <!-- /Header -->
                        </div>
                    </div>
                </div>
            </div>
        </header>


        <div data-elementor-type="wp-page" data-elementor-id="77" class="elementor elementor-77">
            <div class="elementor-element elementor-element-6fe067c e-con-full e-flex e-con e-parent" data-id="6fe067c" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-66505aa elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_hero_widget" data-id="66505aa" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_hero_widget.default">
                    <div class="elementor-widget-container">
                        <!-- Hero Banner -->
                        <div class="section-hero">
                            <div class="hero-image">
                            </div>
                            <div class="container">
                                <div class="content-wrap text-center">
                                    <div class="sub fw-semibold effectFade fadeUp">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3.53252 12.0966C3.75106 11.5025 4.59108 11.5025 4.81645 12.0966L5.54037 14.0567C5.60866 14.2411 5.75891 14.3913 5.9433 14.4596L7.90335 15.1835C8.49751 15.4021 8.49751 16.2421 7.90335 16.4674L5.9433 17.1914C5.75891 17.2597 5.60866 17.4099 5.54037 17.5943L4.81645 19.5543C4.59791 20.1485 3.75789 20.1485 3.53252 19.5543L2.8086 17.5943C2.74031 17.4099 2.59006 17.2597 2.40566 17.1914L0.44562 16.4674C-0.14854 16.2489 -0.14854 15.4089 0.44562 15.1835L2.40566 14.4596C2.59006 14.3913 2.74031 14.2411 2.8086 14.0567L3.53252 12.0966Z" fill="url(#paint0_linear_580_105)"/>
                                <path d="M3.53252 12.0966C3.75106 11.5025 4.59108 11.5025 4.81645 12.0966L5.54037 14.0567C5.60866 14.2411 5.75891 14.3913 5.9433 14.4596L7.90335 15.1835C8.49751 15.4021 8.49751 16.2421 7.90335 16.4674L5.9433 17.1914C5.75891 17.2597 5.60866 17.4099 5.54037 17.5943L4.81645 19.5543C4.59791 20.1485 3.75789 20.1485 3.53252 19.5543L2.8086 17.5943C2.74031 17.4099 2.59006 17.2597 2.40566 17.1914L0.44562 16.4674C-0.14854 16.2489 -0.14854 15.4089 0.44562 15.1835L2.40566 14.4596C2.59006 14.3913 2.74031 14.2411 2.8086 14.0567L3.53252 12.0966Z" fill="url(#paint1_linear_580_105)"/>
                                <path d="M11.4068 0.670991C11.7346 -0.223664 12.9981 -0.223664 13.3259 0.670991L14.7874 4.61157C14.8898 4.89157 15.1152 5.11011 15.3952 5.21938L19.3358 6.68088C20.2304 7.00869 20.2304 8.27214 19.3358 8.59995L15.3952 10.0614C15.1152 10.1639 14.8967 10.3893 14.7874 10.6693L13.3259 14.6098C12.9981 15.5045 11.7346 15.5045 11.4068 14.6098L9.94534 10.6693C9.8429 10.3893 9.61753 10.1707 9.33752 10.0614L5.39694 8.59995C4.50229 8.27214 4.50229 7.00869 5.39694 6.68088L9.33752 5.21938C9.61753 5.11694 9.83607 4.89157 9.94534 4.61157L11.4068 0.670991Z" fill="url(#paint2_linear_580_105)"/>
                                <path d="M11.4068 0.670991C11.7346 -0.223664 12.9981 -0.223664 13.3259 0.670991L14.7874 4.61157C14.8898 4.89157 15.1152 5.11011 15.3952 5.21938L19.3358 6.68088C20.2304 7.00869 20.2304 8.27214 19.3358 8.59995L15.3952 10.0614C15.1152 10.1639 14.8967 10.3893 14.7874 10.6693L13.3259 14.6098C12.9981 15.5045 11.7346 15.5045 11.4068 14.6098L9.94534 10.6693C9.8429 10.3893 9.61753 10.1707 9.33752 10.0614L5.39694 8.59995C4.50229 8.27214 4.50229 7.00869 5.39694 6.68088L9.33752 5.21938C9.61753 5.11694 9.83607 4.89157 9.94534 4.61157L11.4068 0.670991Z" fill="url(#paint3_linear_580_105)"/>
                                <defs>
                                <linearGradient id="paint0_linear_580_105" x1="10.2993" y1="-1.30435" x2="21.6031" y2="11.1057" gradientUnits="userSpaceOnUse">
                                <stop offset="1" stop-color="#555D64"/>
                                <stop offset="1" stop-color="#292C2E"/>
                                </linearGradient>
                                <linearGradient id="paint1_linear_580_105" x1="10.0034" y1="0" x2="10.0034" y2="20" gradientUnits="userSpaceOnUse">
                                <stop offset="1" stop-color="#EA2B16"/>
                                <stop offset="1" stop-color="#FF3B26"/>
                                </linearGradient>
                                <linearGradient id="paint2_linear_580_105" x1="10.2993" y1="-1.30435" x2="21.6031" y2="11.1057" gradientUnits="userSpaceOnUse">
                                <stop offset="1" stop-color="#555D64"/>
                                <stop offset="1" stop-color="#292C2E"/>
                                </linearGradient>
                                <linearGradient id="paint3_linear_580_105" x1="10.0034" y1="0" x2="10.0034" y2="20" gradientUnits="userSpaceOnUse">
                                <stop offset="1" stop-color="#EA2B16"/>
                                <stop offset="1" stop-color="#FF3B26"/>
                                </linearGradient>
                                </defs>
                            </svg> AI-Driven Agency </div>
                                    <div class="title text-display-2 effectFade fadeRotateX">
                                        <span class="title1 fw-semibold text-gradient-1">Your AI Sprint Team</span>
                                        <br>
                                        <div class="title2 d-flex gap-20 justify-content-center flex-wrap">
                                            <span class="fw-semibold text-gradient-1">on Demand</span>
                                            <div class="title-icon">
                                                <div class="box"></div>
                                                <div class="title-icon-wrap">
                                                    <img decoding="async" class="img-1 img-transform-3" src="/wp-content/themes/aigocy/assets/images/item/hero-1.svg" alt="">
                                                    <img decoding="async" class="img-2 img-transform-3" src="/wp-content/themes/aigocy/assets/images/item/hero-2.svg" alt="">
                                                    <img decoding="async" class="img-3 img-transform-3" src="/wp-content/themes/aigocy/assets/images/item/hero-3.svg" alt="">
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <p class="text effectFade fadeUp">
                                        From discovery to deployment, we plug into your stack to prototype, <br> validate, and launch AI experiences your users actually love. </p>
                                    <div class="bot-btns effectFade fadeRotateX">
                                        <a href="/services" class="tf-btn">
                            Explore Services                        </a>
                                        <a href="#pricing" class="tf-btn-2">
                            View Pricing Plans                        </a>
                                    </div>
                                </div>
                            </div>
                            <a href="#about-us" class="scroll-more">
                <span class="fw-semibold link1">Scroll for more</span>
                <i class="icon icon-long-arrow-alt-down-solid"></i>
            </a>
                        </div>
                        <!-- /Hero Banner -->
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-fc79418 e-con-full e-flex e-con e-parent" data-id="fc79418" data-element_type="container" data-e-type="container" id="about-us">
                <div class="elementor-element elementor-element-b548f8f elementor-widget elementor-widget-aigocy_home_one_about_widget" data-id="b548f8f" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_about_widget.default">
                    <div class="elementor-widget-container">
                        <!-- section-about-us -->
                        <div class="section-about-us flat-spacing" id="about">
                            <div class="container">
                                <div class="row">
                                    <div class="col-12">
                                        <div class="heading-section">
                                            <div class="heading-sub fw-semibold effectFade fadeUp">About Us</div>
                                            <div class="heading-title text-gradient-2 effectFade fadeRotateX">Human-Centered AI, <br> Built for Production</div>
                                        </div>
                                    </div>
                                    <div class="col-xxl-7 col-lg-6 lg-mb-24">
                                        <div class="col-left">
                                            <div class="position-relative z-5">
                                                <div class="sub text-white">
                                                    <span class="dot"></span> Available for worldwide project </div>
                                                <h5 class="title fw-semibold text-white">Based in <span class="text-brand">Montréal, Canada</span></h5>
                                                <a href="/contact" class="tf-btn">
                                    Start a Project                                </a>
                                            </div>
                                            <img decoding="async" class="effectFade fadeRotateX" src="/wp-content/themes/aigocy/assets/images/item/earth.png" alt="">
                                        </div>
                                    </div>
                                    <div class="col-xxl-5 col-lg-6">
                                        <div class="review-box mb-24">
                                            <div class="desc fw-semibold text-body-1">Trusted by 120+ clients across 4 industries - <br> shipping AI from idea to production in 8–10 weeks</div>
                                            <div class="d-flex justify-content-between flex-wrap align-items-end gap-12">
                                                <div class="">
                                                    <div class="d-flex gap-4 text mb-10">
                                                        <svg width="26" height="24" viewBox="0 0 26 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12.6792 18.3019L18.1887 16.9057L20.4906 24L12.6792 18.3019ZM25.3585 9.13208H15.6604L12.6792 0L9.69811 9.13208H0L7.84906 14.7925L4.86792 23.9245L12.717 18.2641L17.5472 14.7925L25.3585 9.13208Z" fill="#219653"/>
                                            </svg> Trustpilot </div>
                                                    <div class="d-flex gap-2">
                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" fill="#3F3F46"/><path d="M11.9996 16.4114L15.6496 15.4341L17.1746 20.4001L11.9996 16.4114ZM20.3996 9.99255H13.9746L11.9996 3.6001L10.0246 9.99255H3.59961L8.79961 13.9548L6.82461 20.3473L12.0246 16.385L15.2246 13.9548L20.3996 9.99255Z" fill="white"/></svg>
                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" fill="#3F3F46"/><path d="M11.9996 16.4114L15.6496 15.4341L17.1746 20.4001L11.9996 16.4114ZM20.3996 9.99255H13.9746L11.9996 3.6001L10.0246 9.99255H3.59961L8.79961 13.9548L6.82461 20.3473L12.0246 16.385L15.2246 13.9548L20.3996 9.99255Z" fill="white"/></svg>
                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" fill="#3F3F46"/><path d="M11.9996 16.4114L15.6496 15.4341L17.1746 20.4001L11.9996 16.4114ZM20.3996 9.99255H13.9746L11.9996 3.6001L10.0246 9.99255H3.59961L8.79961 13.9548L6.82461 20.3473L12.0246 16.385L15.2246 13.9548L20.3996 9.99255Z" fill="white"/></svg>
                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" fill="#3F3F46"/><path d="M11.9996 16.4114L15.6496 15.4341L17.1746 20.4001L11.9996 16.4114ZM20.3996 9.99255H13.9746L11.9996 3.6001L10.0246 9.99255H3.59961L8.79961 13.9548L6.82461 20.3473L12.0246 16.385L15.2246 13.9548L20.3996 9.99255Z" fill="white"/></svg>
                                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" fill="#3F3F46"/><path d="M11.9996 16.4114L15.6496 15.4341L17.1746 20.4001L11.9996 16.4114ZM20.3996 9.99255H13.9746L11.9996 3.6001L10.0246 9.99255H3.59961L8.79961 13.9548L6.82461 20.3473L12.0246 16.385L15.2246 13.9548L20.3996 9.99255Z" fill="white"/></svg>
                                                    </div>
                                                </div>
                                                <div class="counter text-neutral-200">
                                                    <span class="number" data-speed="1500" data-to="120" data-inviewport="yes">120</span><span>+</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="box-quotes effectFade fadeRotateX">
                                            <div class="image ">
                                                <img decoding="async" src="/wp-content/themes/aigocy/assets/images/section/quotes-1.jpg" alt="">
                                            </div>
                                            <div class="content">
                                                <div class="icon mb-8">
                                                    <svg width="23" height="20" viewBox="0 0 23 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12.9375 20V10.3597C12.9375 7.72182 13.824 5.51559 15.5969 3.74101C17.4177 1.91847 19.8854 0.671463 23 0V6.40288C21.8021 6.78657 21.0115 7.26619 20.6281 7.84173C20.2448 8.3693 20.0292 9.04077 19.9813 9.85612H23V20H12.9375ZM0 20V10.3597C0 7.72182 0.886459 5.51559 2.65938 3.74101C4.48021 1.91847 6.94792 0.671463 10.0625 0V6.40288C8.9125 6.78657 8.12187 7.26619 7.69062 7.84173C7.30729 8.3693 7.09167 9.04077 7.04375 9.85612H10.0625V20H0Z" fill="#E4E4E7"/>
                                    </svg>
                                                </div>
                                                <div class="text-body-1 fw-semibold desc">Good AI feels obvious—because the hard work is hidden.</div>
                                                <div class="cite">
                                                    <div class="name text-body-3 fw-semibold">Ava Collins</div>
                                                    <div class="line"></div>
                                                    <div class="sub text-body-3">Aigocy&#039;s Design Lead</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /section-about-us -->
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-6a7cba0 e-con-full e-flex e-con e-parent" data-id="6a7cba0" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-00f6aff elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_partner_widget" data-id="00f6aff" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_partner_widget.default">
                    <div class="elementor-widget-container">
                        <!-- section-partner -->
                        <div class="section-partner">
                            <div class="container">
                                <div class="row">
                                    <div class="col-12">
                                        <div class="partner-wrap">
                                            <p class="text-secondary text fw-semibold">
                                                Trusted by 100+ <br> top-tier brands </p>
                                            <div class="infiniteSlide_tech_main d-grid">
                                                <div class="infiniteSlide infiniteSlide_partner" data-clone="5">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/partner/partner-1.svg" alt="">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/partner/partner-2.svg" alt="">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/partner/partner-3.svg" alt="">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/partner/partner-4.svg" alt="">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/partner/partner-5.svg" alt="">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/partner/partner-6.svg" alt="">
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /section-partner -->
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-86503fe e-con-full e-flex e-con e-parent" data-id="86503fe" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-2de3d02 elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_services_widget" data-id="2de3d02" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_services_widget.default">
                    <div class="elementor-widget-container">
                        <div class="box-white box-white-top">
                            <!-- section-services -->
                            <div id="services" class="section-services flat-spacing">
                                <div class="container">
                                    <div class="row justify-content-between">
                                        <div class="col-xxl-4 col-lg-6">
                                            <div class="d-flex flex-column justify-content-between h-100">
                                                <div class="col-left">
                                                    <div class="heading-section mb-48">
                                                        <div class="heading-sub fw-semibold effectFade fadeUp">Services</div>
                                                        <div class="heading-title text-gradient-3 effectFade fadeRotateX">End-to-End <br> AI Services</div>
                                                    </div>
                                                    <p class="effectFade fadeUp">We turn ambiguous AI ideas into production features your users trust—combining strategy, design, engineering, and rigorous evaluation.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-xxl-6 col-lg-6">
                                            <div class="accordion-faq_list" id="accordion-services">
                                                <div class="accordion-faq_item effectFade fadeUp" role="presentation">
                                                    <div class="accordion-action services-image-btn active-img" data-img="/wp-content/themes/aigocy/assets/images/section/service-1.jpg" data-bs-target="#faq-1" role="button" data-bs-toggle="collapse" aria-controls="faq-1"
                                                        aria-expanded="true">
                                                        <div class="accordion-title">
                                                            AI Strategy <br> &amp; Mapping
                                                            <div class="text-body-1 num">(01)</div>
                                                        </div>
                                                    </div>
                                                    <div id="faq-1" class="collapse show" data-bs-parent="#accordion-services">
                                                        <div class="accordion-content">
                                                            <div class="text-body-3 text-neutral-300 text">Identify high-ROI use cases and define a realistic, measurable AI roadmap.</div>
                                                            <div class="list-tags">
                                                                <a href="/ai-strategy-mapping/" class="tags-item fw-semibold">Stakeholder discovery</a>
                                                                <a href="/ai-strategy-mapping/" class="tags-item fw-semibold">Value model &amp; KPI definition</a>
                                                                <a href="/ai-strategy-mapping/" class="tags-item fw-semibold">Data readiness assessment</a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="accordion-faq_item effectFade fadeUp" role="presentation">
                                                    <div class="accordion-action services-image-btn collapsed" data-img="/wp-content/themes/aigocy/assets/images/section/service-2.jpg" data-bs-target="#faq-2" role="button" data-bs-toggle="collapse" aria-controls="faq-2" aria-expanded="false">
                                                        <div class="accordion-title">
                                                            AI UX <br> &amp; Product Design
                                                            <div class="text-body-1 num">(02)</div>
                                                        </div>
                                                    </div>
                                                    <div id="faq-2" class="collapse" data-bs-parent="#accordion-services">
                                                        <div class="accordion-content">
                                                            <div class="text-body-3 text-neutral-300 text">Human-centered flows, prompts, and interfaces that build trust and adoption.</div>
                                                            <div class="list-tags">
                                                                <a href="/ai-ux-product-design/" class="tags-item fw-semibold">Prototype flows</a>
                                                                <a href="/ai-ux-product-design/" class="tags-item fw-semibold">Prompt UX patterns</a>
                                                                <a href="/ai-ux-product-design/" class="tags-item fw-semibold">Usability testing with real users</a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="accordion-faq_item effectFade fadeUp" role="presentation">
                                                    <div class="accordion-action services-image-btn collapsed" data-img="/wp-content/themes/aigocy/assets/images/section/service-3.jpg" data-bs-target="#faq-3" role="button" data-bs-toggle="collapse" aria-controls="faq-3" aria-expanded="false">
                                                        <div class="accordion-title">
                                                            LLM / Agent <br> Development
                                                            <div class="text-body-1 num">(03)</div>
                                                        </div>
                                                    </div>
                                                    <div id="faq-3" class="collapse" data-bs-parent="#accordion-services">
                                                        <div class="accordion-content">
                                                            <div class="text-body-3 text-neutral-300 text">Domain-specific copilots and agents that plan, execute, and report.</div>
                                                            <div class="list-tags">
                                                                <a href="/llm-agent-development/" class="tags-item fw-semibold">Multi-step planning</a>
                                                                <a href="/llm-agent-development/" class="tags-item fw-semibold">Function calling &amp; toolchains</a>
                                                                <a href="/llm-agent-development/" class="tags-item fw-semibold">Guardrails and audit trails</a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="accordion-faq_item effectFade fadeUp" role="presentation">
                                                    <div class="accordion-action services-image-btn collapsed" data-img="/wp-content/themes/aigocy/assets/images/section/service-4.jpg" data-bs-target="#faq-4" role="button" data-bs-toggle="collapse" aria-controls="faq-4" aria-expanded="false">
                                                        <div class="accordion-title">
                                                            Data Engineering <br> &amp; Pipelines
                                                            <div class="text-body-1 num">(04)</div>
                                                        </div>
                                                    </div>
                                                    <div id="faq-4" class="collapse" data-bs-parent="#accordion-services">
                                                        <div class="accordion-content">
                                                            <div class="text-body-3 text-neutral-300 text">Reliable data flows from ingestion to features, built for scale and cost control.</div>
                                                            <div class="list-tags">
                                                                <a href="/data-engineering-pipelines/" class="tags-item fw-semibold">Data cleaning &amp; chunking</a>
                                                                <a href="/data-engineering-pipelines/" class="tags-item fw-semibold">Hybrid search</a>
                                                                <a href="/data-engineering-pipelines/" class="tags-item fw-semibold">Freshness, citations, and re-ranking</a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="services-image effectFade fadeUp">
                                            <img decoding="async" src="/wp-content/themes/aigocy/assets/images/section/service-1.jpg" alt="">
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- /section-services -->
                        </div>
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-7b8ebe1 e-con-full e-flex e-con e-parent" data-id="7b8ebe1" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-9f0a263 elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_works_widget" data-id="9f0a263" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_works_widget.default">
                    <div class="elementor-widget-container">
                        <div class="box-white box-white-none">
                            <!-- section-featured-works -->
                            <div id="works" class="section-featured-works flat-spacing pt-0">
                                <div class="container">
                                    <div class="heading-section mb-0">
                                        <div class="heading-sub fw-semibold mx-auto effectFade fadeUp">Featured Works</div>
                                    </div>
                                    <div class="featured-works-list position-relative">
                                        <div class="">
                                            <div class="featured-works-item effectFade fadeUp no-div">
                                                <div class="image main-mouse-hover">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/section/featured-works-1.jpg" alt="">
                                                    <a href="/support-copilot-for-saas/" class="tf-mouse view-project h6">
                                    View Project                                    <i class="icon icon-arrow-top-right"></i>
                                </a>
                                                </div>
                                                <div class="content">
                                                    <div class="pagi-dot">
                                                        <span class="active"></span>
                                                        <span class=""></span>
                                                        <span class=""></span>
                                                        <span class=""></span>
                                                    </div>
                                                    <div class="bot">
                                                        <h4 class="heading fw-semibold">Support Copilot <br> for SaaS</h4>
                                                        <div class="grid-text">
                                                            <div class="item">
                                                                <div class="title text-secondary">DESCRIPTION</div>
                                                                <div class="text-body-3 fw-semibold">Draft replies and pulls account context; reduced first-response time by 38%.</div>
                                                            </div>
                                                            <div class="item">
                                                                <div class="title text-secondary">DELIVERABLES</div>
                                                                <!-- Allowed HTML to retain <br> -->
                                                                <div class="fw-semibold text-body-3">AI strategy, AI UX flows, <br> LLM agent, RAG</div>
                                                            </div>
                                                            <div class="item">
                                                                <div class="title text-secondary">INDUSTRY</div>
                                                                <div class="fw-semibold text-body-3">SaaS</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="">
                                            <div class="featured-works-item ">
                                                <div class="image main-mouse-hover">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/section/featured-works-2.jpg" alt="">
                                                    <a href="/underwriting-risk-copilot/" class="tf-mouse view-project h6">
                                    View Project                                    <i class="icon icon-arrow-top-right"></i>
                                </a>
                                                </div>
                                                <div class="content">
                                                    <div class="pagi-dot">
                                                        <span class=""></span>
                                                        <span class="active"></span>
                                                        <span class=""></span>
                                                        <span class=""></span>
                                                    </div>
                                                    <div class="bot">
                                                        <h4 class="heading fw-semibold">Underwriting <br> Risk Copilot</h4>
                                                        <div class="grid-text">
                                                            <div class="item">
                                                                <div class="title text-secondary">DESCRIPTION</div>
                                                                <div class="text-body-3 fw-semibold">Built a triage assistant to summarize claims; cut manual review time by 42%.</div>
                                                            </div>
                                                            <div class="item">
                                                                <div class="title text-secondary">DELIVERABLES</div>
                                                                <!-- Allowed HTML to retain <br> -->
                                                                <div class="fw-semibold text-body-3">Use-case mapping, Prompt &amp; UI patterns</div>
                                                            </div>
                                                            <div class="item">
                                                                <div class="title text-secondary">INDUSTRY</div>
                                                                <div class="fw-semibold text-body-3">Fintech</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="">
                                            <div class="featured-works-item ">
                                                <div class="image main-mouse-hover">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/section/featured-works-3.jpg" alt="">
                                                    <a href="/clinical-note-summarizer/" class="tf-mouse view-project h6">
                                    View Project                                    <i class="icon icon-arrow-top-right"></i>
                                </a>
                                                </div>
                                                <div class="content">
                                                    <div class="pagi-dot">
                                                        <span class=""></span>
                                                        <span class=""></span>
                                                        <span class="active"></span>
                                                        <span class=""></span>
                                                    </div>
                                                    <div class="bot">
                                                        <h4 class="heading fw-semibold">Clinical Note <br> Summarizer</h4>
                                                        <div class="grid-text">
                                                            <div class="item">
                                                                <div class="title text-secondary">DESCRIPTION</div>
                                                                <div class="text-body-3 fw-semibold">Clinic-lobby assistant answering pre-visit questions; decreased front-desk calls by 28%.</div>
                                                            </div>
                                                            <div class="item">
                                                                <div class="title text-secondary">DELIVERABLES</div>
                                                                <!-- Allowed HTML to retain <br> -->
                                                                <div class="fw-semibold text-body-3">PHI-safe RAG, HIPAA-aligned workflows</div>
                                                            </div>
                                                            <div class="item">
                                                                <div class="title text-secondary">INDUSTRY</div>
                                                                <div class="fw-semibold text-body-3">Healthcare</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="">
                                            <div class="featured-works-item ">
                                                <div class="image main-mouse-hover">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/section/featured-works-4.jpg" alt="">
                                                    <a href="/catalog-intelligence-engine/" class="tf-mouse view-project h6">
                                    View Project                                    <i class="icon icon-arrow-top-right"></i>
                                </a>
                                                </div>
                                                <div class="content">
                                                    <div class="pagi-dot">
                                                        <span class=""></span>
                                                        <span class=""></span>
                                                        <span class=""></span>
                                                        <span class="active"></span>
                                                    </div>
                                                    <div class="bot">
                                                        <h4 class="heading fw-semibold">Catalog Intelligence <br> Engine</h4>
                                                        <div class="grid-text">
                                                            <div class="item">
                                                                <div class="title text-secondary">DESCRIPTION</div>
                                                                <div class="text-body-3 fw-semibold">Launched a shopping copilot that understands attributes; raised add-to-cart by 12%.</div>
                                                            </div>
                                                            <div class="item">
                                                                <div class="title text-secondary">DELIVERABLES</div>
                                                                <!-- Allowed HTML to retain <br> -->
                                                                <div class="fw-semibold text-body-3">Data cleaning &amp; embeddings</div>
                                                            </div>
                                                            <div class="item">
                                                                <div class="title text-secondary">INDUSTRY</div>
                                                                <div class="fw-semibold text-body-3">Ecommerce/Retail</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- /section-featured-works -->
                        </div>
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-3041c1d e-con-full e-flex e-con e-parent" data-id="3041c1d" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-39c5206 elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_process_widget" data-id="39c5206" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_process_widget.default">
                    <div class="elementor-widget-container">
                        <div class="box-white box-white-none">
                            <!-- section-process -->
                            <div class="section-process flat-spacing pt-0">
                                <div class="container">
                                    <div class="row">
                                        <div class="col-lg-5">
                                            <div class="process-heading h-100">
                                                <div class="heading-section mb-80">
                                                    <div class="heading-sub fw-semibold effectFade fadeUp">Process</div>
                                                    <div class="heading-title text-gradient-3 effectFade fadeRotateX">From Idea <br> to Production</div>
                                                </div>
                                                <div class="group-btn-slider">
                                                    <div class="nav-prev-swiper">
                                                        <i class="icon icon-angle-left-solid"></i>
                                                    </div>
                                                    <div class="nav-next-swiper">
                                                        <i class="icon icon-angle-right-solid"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-lg-7">
                                            <div class="process-slide">
                                                <div dir="ltr" class="swiper tf-swiper swiper-box-shadow" data-preview="1.78" data-tablet="2" data-mobile-sm="1" data-mobile="1" data-loop="false" data-center="false" data-space-lg="24" data-space-md="24" data-space="30">
                                                    <div class="swiper-wrapper">
                                                        <div class="swiper-slide">
                                                            <div class="process-card">
                                                                <i class="icon icon-search-solid"></i>
                                                                <div class="content">
                                                                    <h4 class="title fw-semibold">Discover &amp; Scope</h4>
                                                                    <p class="text text-secondary">Align on problems, data reality, and success metrics. Opportunity brief, KPI model, phased roadmap, effort/cost ranges.</p>
                                                                </div>
                                                                <div class="bot">
                                                                    <div class="time fw-semibold">3-7 DAYS</div>
                                                                    <div class="number">
                                                                        <span class="text-neutral-400">01</span>
                                                                        <span class="text-neutral-200">/03</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div class="swiper-slide">
                                                            <div class="process-card">
                                                                <i class="icon icon-bolt-solid"></i>
                                                                <div class="content">
                                                                    <h4 class="title fw-semibold">Prototype</h4>
                                                                    <p class="text text-secondary">De-risk unknowns and validate value quickly. Clickable UX, tech spike repo, initial eval rubric, demo.</p>
                                                                </div>
                                                                <div class="bot">
                                                                    <div class="time fw-semibold">1-2 WEEKS</div>
                                                                    <div class="number">
                                                                        <span class="text-neutral-400">02</span>
                                                                        <span class="text-neutral-200">/03</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div class="swiper-slide">
                                                            <div class="process-card">
                                                                <i class="icon icon-user-check-solid-1"></i>
                                                                <div class="content">
                                                                    <h4 class="title fw-semibold">Validate &amp; Evals</h4>
                                                                    <p class="text text-secondary">Prove accuracy, usability, safety, and cost. Eval dashboard, acceptance thresholds, decision to iterate/ship.</p>
                                                                </div>
                                                                <div class="bot">
                                                                    <div class="time fw-semibold">1 WEEKS</div>
                                                                    <div class="number">
                                                                        <span class="text-neutral-400">03</span>
                                                                        <span class="text-neutral-200">/03</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- /section-process -->
                        </div>

                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-74e4668 e-con-full e-flex e-con e-parent" data-id="74e4668" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-2b03eed elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_benefits_widget" data-id="2b03eed" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_benefits_widget.default">
                    <div class="elementor-widget-container">
                        <div class="box-white box-white-none">
                            <!-- section-benefits -->
                            <div class="section-benefits flat-spacing pt-0">
                                <div class="container">
                                    <div class="heading-section center mb-70">
                                        <div class="heading-sub fw-semibold effectFade fadeUp">Benefits</div>
                                        <div class="heading-title text-gradient-3 effectFade fadeRotateX">Why Choose Us</div>
                                    </div>
                                    <div class="row mb-24">
                                        <div class="col-lg-7">
                                            <div class="benefits-box benefits-progress">
                                                <div class="benefits-progress-inner">
                                                    <div class="benefits-progress-item">
                                                        <div class="progress-line" data-progress="60"></div>
                                                        <div class="progress-text fw-semibold">
                                                            <i class="icon icon-bullseye-solid"></i> Accuracy </div>
                                                    </div>
                                                    <div class="benefits-progress-item">
                                                        <div class="progress-line" data-progress="100"></div>
                                                        <div class="progress-text fw-semibold">
                                                            <i class="icon icon-tachometer-alt-solid"></i> Latency </div>
                                                    </div>
                                                    <div class="benefits-progress-item">
                                                        <div class="progress-line" data-progress="40"></div>
                                                        <div class="progress-text fw-semibold">
                                                            <i class="icon icon-shield-alt-solid"></i> Safety </div>
                                                    </div>
                                                    <div class="benefits-progress-item">
                                                        <div class="progress-line" data-progress="80"></div>
                                                        <div class="progress-text fw-semibold">
                                                            <i class="icon icon-coins-solid"></i> Cost </div>
                                                    </div>
                                                </div>
                                                <div class="content">
                                                    <h6 class="fw-semibold title">Outcome over Output</h6>
                                                    <p class="text text-secondary">We measure what matters - accuracy, latency, safety, and <br> cost - so every sprint ships business value, not just features.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-lg-5">
                                            <div class="benefits-box benefits-step effectFade fadeUp">
                                                <div class="benefits-step-inner">
                                                    <div class="line-step"></div>
                                                    <div class="step-item">
                                                        <i class="icon icon-check-solid"></i>
                                                    </div>
                                                    <div class="step-item">
                                                        <i class="icon icon-check-solid"></i>
                                                    </div>
                                                    <div class="step-item">
                                                        <i class="icon icon-check-solid"></i>
                                                    </div>
                                                </div>
                                                <div class="content">
                                                    <h6 class="fw-semibold title">Eval-First Reliability</h6>
                                                    <p class="text text-secondary">From day one, we run offline/online evals, canary tests, and tracing. You see how models perform - and why.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="row">
                                        <div class="col-lg-5">
                                            <div class="benefits-box benefits-secure ">
                                                <div class="benefits-secure-inner text-center">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/item/benefits-1.svg" alt="">
                                                </div>
                                                <div class="content">
                                                    <h6 class="fw-semibold title">Secure by Design</h6>
                                                    <p class="text text-secondary">PII handling, SSO/SAML, RBAC, encryption, and audit trails -built in, not bolted on. Enterprise-ready from the start.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-lg-7">
                                            <div class="benefits-box benefits-design">
                                                <div class="benefits-design-inner">
                                                    <img decoding="async" class="item-img-1" src="/wp-content/themes/aigocy/assets/images/item/benefits-2.svg" alt="">
                                                    <img decoding="async" class="item-img-2 rightleft" src="/wp-content/themes/aigocy/assets/images/item/benefits-3.png" alt="">
                                                    <img decoding="async" class="item-img-3 updown" src="/wp-content/themes/aigocy/assets/images/item/benefits-4.png" alt="">
                                                </div>
                                                <div class="content">
                                                    <h6 class="fw-semibold title">Design-Led AI Experiences</h6>
                                                    <p class="text text-secondary">We craft prompts, interfaces, and guardrails that feel intuitive - so adoption rises and support tickets fall.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- /section-benefits -->
                        </div>
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-86d9639 e-con-full e-flex e-con e-parent" data-id="86d9639" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-782ecb9 elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_features_widget" data-id="782ecb9" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_features_widget.default">
                    <div class="elementor-widget-container">
                        <div class="box-white box-white-bottom">
                            <!-- section-features -->
                            <div class="section-features flat-spacing pt-0">
                                <div class="container">
                                    <div class="heading-section center mb-64">
                                        <div class="heading-sub fw-semibold effectFade fadeUp">Features</div>
                                        <div class="heading-title text-gradient-3 effectFade fadeRotateX">All Features in One</div>
                                    </div>
                                </div>
                                <div class="position-relative">
                                    <div class="container z-5">
                                        <div class="features-wrap justify-content-between">
                                            <div class="features-col col-left lg-mb-24">
                                                <div class="features-item effectFade fadeUp">
                                                    <i class="icon icon-robot-solid"></i>
                                                    <h6 class="title fw-semibold">Agent-Powered Workflows</h6>
                                                    <p class="text-secondary">Turn repetitive tasks into autonomous flows—agents plan, execute, and report with guardrails, audit trails, and clear handoff to humans.</p>
                                                </div>
                                                <div class="features-item effectFade fadeUp">
                                                    <i class="icon icon-clipboard-check-solid"></i>
                                                    <h6 class="title fw-semibold">Eval-First Quality</h6>
                                                    <p class="text-secondary">Measure accuracy, latency, safety, and cost from day one. Our evals and dashboards keep models reliable and budgets predictable.</p>
                                                </div>
                                                <div class="features-item effectFade fadeUp">
                                                    <i class="icon icon-book-solid"></i>
                                                    <h6 class="title fw-semibold">Private Knowledge RAG</h6>
                                                    <p class="text-secondary">Make your docs, tickets, and wikis instantly useful with retrieval augmented generation—freshness, citations, and explainability built in.</p>
                                                </div>
                                            </div>
                                            <div class="features-center flex-shrink">
                                                <img decoding="async" src="/wp-content/themes/aigocy/assets/images/logo/logo-1.svg" alt="">
                                            </div>
                                            <div class="features-col col-right">
                                                <div class="features-item effectFade fadeUp" data-delay="0.1">
                                                    <i class="icon icon-user-check-solid"></i>
                                                    <h6 class="title fw-semibold">Human-Centered AI UX</h6>
                                                    <p class="text-secondary">Interfaces, prompts, and error states designed for trust and adoption—so the smart thing is also the obvious thing to do.</p>
                                                </div>
                                                <div class="features-item effectFade fadeUp" data-delay="0.1">
                                                    <i class="icon icon-shield-alt-solid"></i>
                                                    <h6 class="title fw-semibold">Secure by Design</h6>
                                                    <p class="text-secondary">PII handling, SSO/SAML, RBAC, secrets management, and compliance workflows—ship AI that’s safe, auditable, and enterprise-ready.</p>
                                                </div>
                                                <div class="features-item effectFade fadeUp" data-delay="0.1">
                                                    <i class="icon icon-plug-solid"></i>
                                                    <h6 class="title fw-semibold">Seamless Integrations</h6>
                                                    <p class="text-secondary">Plug into your stack (CRM, helpdesk, ERP, data warehouse) with webhooks and APIs to turn insights into action—fast.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- Animated decorative lines -->
                                    <div class="side-line-main d-none d-lg-block wow fadeIn">
                                        <div class="container">
                                            <div class="row">
                                                <div class="col-lg-4 mx-auto">
                                                    <div class="side-line-wrap">
                                                        <div class="link-break-line left">
                                                            <div class="link-break-line">
                                                                <span class="item top"></span>
                                                                <span class="item bottom"></span>
                                                            </div>
                                                        </div>
                                                        <div class="link-break-center">
                                                            <span class="simu-electric left"></span>
                                                            <span class="simu-electric right"></span>
                                                        </div>
                                                        <div class="link-break-line right">
                                                            <span class="item top"></span>
                                                            <span class="item bottom"></span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- /section-features -->
                        </div>
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-6b1a408 e-con-full e-flex e-con e-parent" data-id="6b1a408" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-26f4216 elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_tools_widget" data-id="26f4216" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_tools_widget.default">
                    <div class="elementor-widget-container">
                        <!-- section-tools -->
                        <div class="section-tools flat-spacing">
                            <img decoding="async" class="img-1 img-grow-1" src="/wp-content/themes/aigocy/assets/images/item/item-4.svg" alt=""><img decoding="async" class="img-2 img-grow-2" src="/wp-content/themes/aigocy/assets/images/item/item-5.svg"
                                alt=""><img decoding="async" class="img-3 img-grow-3" src="/wp-content/themes/aigocy/assets/images/item/item-6.svg" alt=""><img decoding="async" class="img-4 img-grow-4" src="/wp-content/themes/aigocy/assets/images/item/item-7.svg"
                                alt=""><img decoding="async" class="img-5 img-grow-5" src="/wp-content/themes/aigocy/assets/images/item/item-8.svg" alt=""><img decoding="async" class="img-6 img-grow-6" src="/wp-content/themes/aigocy/assets/images/item/item-9.svg"
                                alt="">
                            <div class="container">
                                <div class="row justify-content-center">
                                    <div class="col-xl-5 col-md-8 text-center">
                                        <div class="heading-section center mb-48">
                                            <div class="heading-sub fw-semibold effectFade fadeUp">Tools</div>
                                            <div class="heading-title text-gradient-3 effectFade fadeRotateX">We work with powerful AI tools</div>
                                        </div>
                                        <div class="text effectFade fadeUp">
                                            We design, build, and evaluate with a modern AI stack—LLMs, vector search, orchestration, and observability—so your features are fast, reliable, and secure. </div>
                                        <a href="/contact" class="tf-btn effectFade fadeRotateX">
                            Get Started                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /section-tools -->
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-783c843 e-con-full e-flex e-con e-parent" data-id="783c843" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-923d665 elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_box_black_widget" data-id="923d665" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_box_black_widget.default">
                    <div class="elementor-widget-container">
                        <div class="box-black">
                            <div class="light-box"></div>
                            <img decoding="async" class="light-top" src="/wp-content/themes/aigocy/assets/images/item/light-top.png" alt="">
                            <img decoding="async" class="light-bot" src="/wp-content/themes/aigocy/assets/images/item/light-bot.png" alt="">

                            <!-- section-team -->
                            <div class="section-team flat-spacing">
                                <div class="container">
                                    <div class="heading-section center mb-64">
                                        <div class="heading-sub fw-semibold style-1 effectFade fadeUp">Team Members</div>
                                        <div class="heading-title text-white effectFade fadeRotateX">The Squad Shipping <br> Your AI</div>
                                    </div>
                                    <div class="row justify-content-center">
                                        <div class="col-lg-4 col-md-8 lg-mb-24">
                                            <div class="team-item h-100 effectFade fadeUp">
                                                <div class="image">
                                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/team/team-1.jpg" alt="">
                                                </div>
                                                <span class="name h6 fw-semibold">Ava Collins</span>
                                                <div class="sub text-body-1">Aigocys Design Lead</div>
                                                <div class="tf-social justify-content-center">
                                                    <a href="#" class="social-item">
                                        <i class="icon icon-twitter-x"></i>
                                    </a>
                                                    <a href="#" class="social-item">
                                        <i class="icon icon-linkedin-in"></i>
                                    </a>
                                                    <a href="#" class="social-item">
                                        <i class="icon icon-github"></i>
                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-lg-4 col-md-6 lg-mb-24">
                                            <div class="team-item style-1 mb-24 effectFade fadeUp">
                                                <div class="top">
                                                    <div class="image">
                                                        <img decoding="async" src="/wp-content/themes/aigocy/assets/images/team/team-2.jpg" alt="">
                                                    </div>
                                                    <div class="tf-social justify-content-center">
                                                        <a href="#" class="social-item">
                                                <i class="icon icon-github"></i>
                                            </a>
                                                        <a href="#" class="social-item">
                                                <i class="icon icon-linkedin-in"></i>
                                            </a>
                                                    </div>
                                                </div>
                                                <span class="name text-body-1 fw-semibold">Noah Reed</span>
                                                <div class="sub">ML/Agent Lead. Builds domain agents</div>
                                            </div>
                                            <div class="team-item style-1 effectFade fadeUp">
                                                <div class="top">
                                                    <div class="image">
                                                        <img decoding="async" src="/wp-content/themes/aigocy/assets/images/team/team-3.jpg" alt="">
                                                    </div>
                                                    <div class="tf-social justify-content-center">
                                                        <a href="#" class="social-item">
                                                <i class="icon icon-github"></i>
                                            </a>
                                                        <a href="#" class="social-item">
                                                <i class="icon icon-linkedin-in"></i>
                                            </a>
                                                    </div>
                                                </div>
                                                <span class="name text-body-1 fw-semibold">Lucas Hayes</span>
                                                <div class="sub">Solutions Architect. Connects AI to your stack</div>
                                            </div>
                                        </div>
                                        <div class="col-lg-4 col-md-6">
                                            <div class="team-item style-1 mb-24 effectFade fadeUp" data-delay="0.1">
                                                <div class="top">
                                                    <div class="image">
                                                        <img decoding="async" src="/wp-content/themes/aigocy/assets/images/team/team-4.jpg" alt="">
                                                    </div>
                                                    <div class="tf-social justify-content-center">
                                                        <a href="#" class="social-item">
                                                <i class="icon icon-github"></i>
                                            </a>
                                                        <a href="#" class="social-item">
                                                <i class="icon icon-linkedin-in"></i>
                                            </a>
                                                    </div>
                                                </div>
                                                <span class="name text-body-1 fw-semibold">Jordan Brooks</span>
                                                <div class="sub">Data Engineer. Secure access policies</div>
                                            </div>
                                            <div class="team-item style-1 effectFade fadeUp" data-delay="0.1">
                                                <div class="top">
                                                    <div class="image">
                                                        <img decoding="async" src="/wp-content/themes/aigocy/assets/images/team/team-5.jpg" alt="">
                                                    </div>
                                                    <div class="tf-social justify-content-center">
                                                        <a href="#" class="social-item">
                                                <i class="icon icon-github"></i>
                                            </a>
                                                        <a href="#" class="social-item">
                                                <i class="icon icon-linkedin-in"></i>
                                            </a>
                                                    </div>
                                                </div>
                                                <span class="name text-body-1 fw-semibold">Erin Park</span>
                                                <div class="sub">MLOps Engineer. Productionizes with CI/CD</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- /section-team -->
                            <!-- section-statistic -->
                            <div class="section-statistic">
                                <div class="line"></div>
                                <div class="container">
                                    <div class="row justify-content-between">
                                        <div class="col-md-6">
                                            <div class="heading-section mb-48">
                                                <div class="heading-sub fw-semibold style-1 effectFade fadeUp">Statistic</div>
                                                <div class="heading-title text-white effectFade fadeRotateX">Human-centered <br> AI, built for <br> production</div>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="statistic-slider">
                                                <div class="text text-body-1 text-neutral-400 effectFade fadeUp">
                                                    We shipped our first copilot in 7 weeks and cut support tickets by 31%. The eval dashboards made every decision obvious. </div>
                                                <div class="swiper swiper-progressbar">
                                                    <div class="group-slider effectFade fadeUp">
                                                        <div class="progress-bar">
                                                            <div class="progress-fill" id="progressBar"></div>
                                                        </div>
                                                        <div class="group-btn-slider">
                                                            <div class="btn-slider progressbar-prev">
                                                                <i class="icon icon-angle-left-solid"></i>
                                                            </div>
                                                            <div class="btn-slider progressbar-next">
                                                                <i class="icon icon-angle-right-solid"></i>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="swiper-wrapper effectFade fadeUp">
                                                        <div class="swiper-slide">
                                                            <div class="title fw-semibold text-body-1">OUR GROWTH</div>
                                                            <div class="statistic-number">
                                                                <span class="number text-white fw-semibold">230</span>
                                                                <span class="prefix text-brand">K</span>
                                                            </div>
                                                        </div>
                                                        <div class="swiper-slide">
                                                            <div class="title fw-semibold text-body-1">UPTIME FOR KEY FLOWS</div>
                                                            <div class="statistic-number">
                                                                <span class="number text-white fw-semibold">95</span>
                                                                <span class="prefix text-brand">%</span>
                                                            </div>
                                                        </div>
                                                        <div class="swiper-slide">
                                                            <div class="title fw-semibold text-body-1">ON TIME DELIVERY</div>
                                                            <div class="statistic-number">
                                                                <span class="number text-white fw-semibold">99</span>
                                                                <span class="prefix text-brand">%</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- /section-statistic -->
                            <!-- section-awards -->
                            <div class="section-awards flat-spacing">
                                <div class="container">
                                    <div class="heading-section center mb-48">
                                        <div class="heading-sub fw-semibold style-1 mb-0 effectFade fadeUp">Awards</div>
                                    </div>
                                    <div class="d-grid gap-16">
                                        <div class="awards-item effectFade fadeUp">
                                            <div class="image">
                                                <img decoding="async" src="/wp-content/themes/aigocy/assets/images/partner/partner-7.svg" alt="">
                                            </div>
                                            <div class="title text-body-1 text-white">Innovation in AI</div>
                                            <div class="text text-body-1 text-white">Underwriting Risk Copilot (Fintech)</div>
                                            <div class="year text-body-1 text-neutral-400">/ 2025</div>
                                        </div>
                                        <div class="awards-item effectFade fadeUp" data-delay="0.1">
                                            <div class="image">
                                                <img decoding="async" src="/wp-content/themes/aigocy/assets/images/partner/partner-8.svg" alt="">
                                            </div>
                                            <div class="title text-body-1 text-white">Best AI Product Design</div>
                                            <div class="text text-body-1 text-white">Support Copilot (SaaS)</div>
                                            <div class="year text-body-1 text-neutral-400">/ 2025</div>
                                        </div>
                                        <div class="awards-item effectFade fadeUp" data-delay="0.2">
                                            <div class="image">
                                                <img decoding="async" src="/wp-content/themes/aigocy/assets/images/partner/partner-9.svg" alt="">
                                            </div>
                                            <div class="title text-body-1 text-white">Data &amp; AI Excellence</div>
                                            <div class="text text-body-1 text-white">Clinical Note Summarizer (Healthcare)</div>
                                            <div class="year text-body-1 text-neutral-400">/ 2024</div>
                                        </div>
                                        <div class="awards-item effectFade fadeUp" data-delay="0.3">
                                            <div class="image">
                                                <img decoding="async" src="/wp-content/themes/aigocy/assets/images/partner/partner-10.svg" alt="">
                                            </div>
                                            <div class="title text-body-1 text-white">Innovation in AI</div>
                                            <div class="text text-body-1 text-white">Underwriting Risk Copilot (Fintech)</div>
                                            <div class="year text-body-1 text-neutral-400">/ 2024</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- /section-awards -->
                            <!-- section-testimonials -->
                            <div class="section-testimonials flat-spacing pt-0">
                                <div class="container">
                                    <div class="row justify-content-between">
                                        <div class="col-lg-5">
                                            <div class="col-left">
                                                <div class="heading-section mb-48">
                                                    <div class="heading-sub fw-semibold style-1 effectFade fadeUp">Testimonials</div>
                                                    <div class="heading-title text-white effectFade fadeRotateX">What Our <br> Clients Says</div>
                                                </div>
                                                <div class="swiper-testimonial_wrap effectFade fadeUp">
                                                    <div dir="ltr" class="swiper tf-swiper swiper-testimonial">
                                                        <div class="swiper-wrapper">
                                                            <div class="swiper-slide">
                                                                <div>
                                                                    <div class="top-icon d-flex gap-4">
                                                                        <i class="icon icon-star-solid"></i>
                                                                        <i class="icon icon-star-solid"></i>
                                                                        <i class="icon icon-star-solid"></i>
                                                                        <i class="icon icon-star-solid"></i>
                                                                        <i class="icon icon-star-solid"></i>
                                                                    </div>
                                                                    <div class="text-body-1 text-white desc">
                                                                        We shipped our first copilot in 7 weeks and cut support tickets by 31%. The eval dashboards made every decision obvious. </div>
                                                                    <div class="cite">
                                                                        <img decoding="async" class="line-left" src="/wp-content/themes/aigocy/assets/images/item/line-1.png" alt="">
                                                                        <div class="name text-body-3 text-neutral-400 fw-semibold">Elena Ruiz</div>
                                                                        <div class="line"></div>
                                                                        <div class="sub text-body-3 text-neutral-400">Cantos SaaS&#039;s VP Product</div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="swiper-slide">
                                                                <div>
                                                                    <div class="top-icon">
                                                                        <svg width="23" height="20" viewBox="0 0 23 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M12.9375 20V10.3597C12.9375 7.72182 13.824 5.51559 15.5969 3.74101C17.4177 1.91847 19.8854 0.671463 23 0V6.40288C21.8021 6.78657 21.0115 7.26619 20.6281 7.84173C20.2448 8.3693 20.0292 9.04077 19.9813 9.85612H23V20H12.9375ZM0 20V10.3597C0 7.72182 0.886459 5.51559 2.65938 3.74101C4.48021 1.91847 6.94792 0.671463 10.0625 0V6.40288C8.9125 6.78657 8.12187 7.26619 7.69062 7.84173C7.30729 8.3693 7.09167 9.04077 7.04375 9.85612H10.0625V20H0Z" fill="#FD3A25"/>
                                                                </svg>
                                                                    </div>
                                                                    <div class="text-body-1 text-white desc">
                                                                        SSO/SAML and RBAC landed smoothly. Latency stayed &lt;300 ms on p95—huge win for our agents. </div>
                                                                    <div class="cite">
                                                                        <img decoding="async" class="line-left" src="/wp-content/themes/aigocy/assets/images/item/line-1.png" alt="">
                                                                        <div class="name text-body-3 text-neutral-400 fw-semibold">Marcus Tan</div>
                                                                        <div class="line"></div>
                                                                        <div class="sub text-body-3 text-neutral-400">VectorPay&#039;s CTO</div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div class="swiper-slide">
                                                                <div>
                                                                    <div class="top-icon">
                                                                        <svg width="23" height="20" viewBox="0 0 23 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M12.9375 20V10.3597C12.9375 7.72182 13.824 5.51559 15.5969 3.74101C17.4177 1.91847 19.8854 0.671463 23 0V6.40288C21.8021 6.78657 21.0115 7.26619 20.6281 7.84173C20.2448 8.3693 20.0292 9.04077 19.9813 9.85612H23V20H12.9375ZM0 20V10.3597C0 7.72182 0.886459 5.51559 2.65938 3.74101C4.48021 1.91847 6.94792 0.671463 10.0625 0V6.40288C8.9125 6.78657 8.12187 7.26619 7.69062 7.84173C7.30729 8.3693 7.09167 9.04077 7.04375 9.85612H10.0625V20H0Z" fill="#FD3A25"/>
                                                                </svg>
                                                                    </div>
                                                                    <div class="text-body-1 text-white desc">
                                                                        The best partner for agentic work. Multi-step planning, tool use, and audit trails—done right the first time. </div>
                                                                    <div class="cite">
                                                                        <img decoding="async" class="line-left" src="/wp-content/themes/aigocy/assets/images/item/line-1.png" alt="">
                                                                        <div class="name text-body-3 text-neutral-400 fw-semibold">David Kim</div>
                                                                        <div class="line"></div>
                                                                        <div class="sub text-body-3 text-neutral-400">Northway&#039;s Ecommerce Director</div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="group-slider">
                                                        <div class="group-btn-slider">
                                                            <div class="btn-slider nav-prev-swiper testimonials-prev">
                                                                <i class="icon icon-angle-left-solid"></i>
                                                            </div>
                                                            <div class="btn-slider nav-next-swiper testimonials-next">
                                                                <i class="icon icon-angle-right-solid"></i>
                                                            </div>
                                                        </div>
                                                        <div class="testimonials-pagination"></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-lg-6">
                                            <div dir="ltr" class="swiper sw-main-image effectFade fadeUp">
                                                <div class="swiper-wrapper">
                                                    <div class="swiper-slide">
                                                        <div class="testimonial-image">
                                                            <img decoding="async" src="/wp-content/themes/aigocy/assets/images/section/tes-1.jpg" alt="">
                                                        </div>
                                                    </div>
                                                    <div class="swiper-slide">
                                                        <div class="testimonial-image">
                                                            <img decoding="async" src="/wp-content/themes/aigocy/assets/images/section/tes-2.jpg" alt="">
                                                        </div>
                                                    </div>
                                                    <div class="swiper-slide">
                                                        <div class="testimonial-image">
                                                            <img decoding="async" src="/wp-content/themes/aigocy/assets/images/section/tes-3.jpg" alt="">
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- /section-testimonials -->
                        </div>
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-064b336 e-con-full e-flex e-con e-parent" data-id="064b336" data-element_type="container" data-e-type="container" id="pricing">
                <div class="elementor-element elementor-element-fb077c0 elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_pricing_widget" data-id="fb077c0" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_pricing_widget.default">
                    <div class="elementor-widget-container">
                        <!-- section-pricing -->
                        <div id="pricing" class="section-pricing flat-spacing">
                            <div class="container">
                                <div class="heading-section mb-80">
                                    <div class="heading-sub fw-semibold effectFade fadeUp">Pricing Plans</div>
                                    <div class="heading-title text-gradient-3 gap-8 effectFade fadeRotateX">
                                        From pilot to enterprise <br>
                                        <div class="h-8 d-none d-lg-block"></div>
                                        clear scope, transparent costs <br>
                                        <div class="h-8 d-none d-lg-block"></div>
                                        <input type="checkbox" id="pricingSwitch" class="tf-switch-check" checked>&nbsp;annually. </div>
                                </div>
                                <div class="row">
                                    <div class="col-lg-6 lg-mb-24">
                                        <div class="pricing-item h-100 effectFade fadeRotateX">
                                            <div class="top d-flex gap-12 align-items-center">
                                                <div class="d-flex gap-8 align-items-center">
                                                    <i class="icon icon-user-friends-solid fs-24"></i>
                                                    <div class="fw-semibold text">Starter Plan</div>
                                                </div>
                                                <div class="line"></div>
                                                <div class="fw-semibold text-secondary">For startups</div>
                                            </div>
                                            <div class="heading">
                                                <div class="d-flex gap-14 align-items-end">
                                                    <div class="price-number fw-bold" data-month="1000" data-year="9900">$9,900</div>
                                                    <h6 class="price-per">/ year</h6>
                                                </div>
                                                <a href="/contact" class="tf-btn">
                                    Get Started                                </a>
                                            </div>
                                            <div class="line"></div>
                                            <div class="content">
                                                <div>
                                                    <div class="title fw-semibold mb-4">What’s included</div>
                                                    <div class="text fw-semibold">
                                                        Prove value in two weeks with a clickable UX, tech spike, and a clear go/no-go roadmap. </div>
                                                </div>
                                                <ul class="list-text type-check">
                                                    <li>
                                                        <i class="icon icon-check-solid"></i> Discovery workshop </li>
                                                    <li>
                                                        <i class="icon icon-check-solid"></i> Opportunity brief </li>
                                                    <li>
                                                        <i class="icon icon-check-solid"></i> Clickable UX </li>
                                                    <li>
                                                        <i class="icon icon-check-solid"></i> 1 data source &amp; 1 integration </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-lg-6">
                                        <div class="pricing-item h-100 style-black effectFade fadeRotateX" data-delay="0.1">
                                            <div class="top d-flex gap-12 align-items-center">
                                                <div class="d-flex gap-8 align-items-center">
                                                    <i class="icon icon-building fs-24"></i>
                                                    <div class="fw-semibold text">Enterprise Plan</div>
                                                </div>
                                                <div class="line"></div>
                                                <div class="fw-semibold text-neutral-400">For organisations</div>
                                            </div>
                                            <div class="heading">
                                                <div class="d-flex gap-14 align-items-end">
                                                    <div class="price-number fw-bold" data-month="1700" data-year="19900">$19,900</div>
                                                    <h6 class="price-per">/ year</h6>
                                                </div>
                                                <a href="/contact" class="tf-btn">
                                    Get Started                                </a>
                                            </div>
                                            <div class="line"></div>
                                            <div class="content">
                                                <div>
                                                    <div class="title fw-semibold mb-4">What’s included</div>
                                                    <div class="text fw-semibold">
                                                        Compliance-ready delivery for complex orgs—multi-env releases, canaries, and change management. </div>
                                                </div>
                                                <ul class="list-text type-check">
                                                    <li>
                                                        <i class="icon icon-check-solid"></i> Everything in Starter </li>
                                                    <li>
                                                        <i class="icon icon-check-solid"></i> CI/CD, tracing, alerts, guardrails </li>
                                                    <li>
                                                        <i class="icon icon-check-solid"></i> Full eval dashboard </li>
                                                    <li>
                                                        <i class="icon icon-check-solid"></i> 3 data source &amp; 3 integration </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /section-pricing -->
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-db92e97 e-con-full e-flex e-con e-parent" data-id="db92e97" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-1db95db elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_faq_widget" data-id="1db95db" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_faq_widget.default">
                    <div class="elementor-widget-container">
                        <!-- section-faqs -->
                        <div class="section-faqs flat-spacing pt-0">
                            <div class="container">
                                <div class="heading-section center mb-64">
                                    <div class="heading-sub fw-semibold effectFade fadeUp">FAQs</div>
                                    <div class="heading-title text-gradient-3 effectFade fadeRotateX">
                                        Frequently Asked <br> Questions </div>
                                </div>
                                <div class="row justify-content-center">
                                    <div class="col-lg-8">
                                        <div class="accordion-asked" id="accordion-asked-986f">
                                            <div class="accordion-asked-item effectFade fadeRotateX">
                                                <div class="accordion-asked-title" id="asked986f-0">
                                                    <button class="accordion-button text-body-1 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#collapse986f-0" aria-expanded="true" aria-controls="collapse986f-0">
                                        What’s the typical timeline from idea to v1?                                        <span class="right-icon"></span>
                                    </button>
                                                </div>
                                                <div id="collapse986f-0" role="region" class="accordion-collapse collapse show" aria-labelledby="asked986f-0" data-bs-parent="#accordion-asked-986f">
                                                    <div class="accordion-body">
                                                        Typically 2–6 weeks depending on scope and complexity. We move from kickoff workshop to rapid prototyping and iteration, focusing on delivering a usable V1 quickly. </div>
                                                </div>
                                            </div>
                                            <div class="accordion-asked-item effectFade fadeRotateX" data-delay="0.1">
                                                <div class="accordion-asked-title" id="asked986f-1">
                                                    <button class="accordion-button text-body-1 fw-semibold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse986f-1" aria-expanded="false" aria-controls="collapse986f-1">
                                        What do we need to start?                                        <span class="right-icon"></span>
                                    </button>
                                                </div>
                                                <div id="collapse986f-1" role="region" class="accordion-collapse collapse" aria-labelledby="asked986f-1" data-bs-parent="#accordion-asked-986f">
                                                    <div class="accordion-body">
                                                        A clear problem statement, success metrics, access to sample data, and a stakeholder who can make decisions. We’ll run a kickoff workshop to align scope. </div>
                                                </div>
                                            </div>
                                            <div class="accordion-asked-item effectFade fadeRotateX" data-delay="0.2">
                                                <div class="accordion-asked-title" id="asked986f-2">
                                                    <button class="accordion-button text-body-1 fw-semibold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse986f-2" aria-expanded="false" aria-controls="collapse986f-2">
                                        Which models/stack do you use?                                        <span class="right-icon"></span>
                                    </button>
                                                </div>
                                                <div id="collapse986f-2" role="region" class="accordion-collapse collapse" aria-labelledby="asked986f-2" data-bs-parent="#accordion-asked-986f">
                                                    <div class="accordion-body">
                                                        We use OpenAI models, open-source LLMs, and modern stacks like Python (FastAPI), Node.js, React, and vector databases. The stack is chosen based on performance, scalability, and cost. </div>
                                                </div>
                                            </div>
                                            <div class="accordion-asked-item effectFade fadeRotateX" data-delay="0.3">
                                                <div class="accordion-asked-title" id="asked986f-3">
                                                    <button class="accordion-button text-body-1 fw-semibold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse986f-3" aria-expanded="false" aria-controls="collapse986f-3">
                                        Are model/API costs included in pricing?                                        <span class="right-icon"></span>
                                    </button>
                                                </div>
                                                <div id="collapse986f-3" role="region" class="accordion-collapse collapse" aria-labelledby="asked986f-3" data-bs-parent="#accordion-asked-986f">
                                                    <div class="accordion-body">
                                                        Development costs are included in project pricing, while model/API usage is typically billed separately based on usage. We provide estimates and optimize to keep costs low. </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /section-faqs -->
                    </div>
                </div>
            </div>
            <div class="elementor-element elementor-element-8f2e5a5 e-con-full e-flex e-con e-parent" data-id="8f2e5a5" data-element_type="container" data-e-type="container">
                <div class="elementor-element elementor-element-4a1e8df elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_home_one_contact_widget" data-id="4a1e8df" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_home_one_contact_widget.default">
                    <div class="elementor-widget-container">
                        <!-- section-contact -->
                        <div id="contact" class="flat-spacing pt-0">
                            <div class="section-contact">
                                <div class="contact-image">
                                    <img decoding="async" src="/wp-content/themes/aigocy/assets/images/section/contact-image-bg.jpg" alt="">
                                </div>
                                <div class="container">
                                    <div class="row">
                                        <div class="col-lg-6">
                                            <div class="col-left">
                                                <div class="heading-section mb-48">
                                                    <div class="heading-sub fw-semibold effectFade fadeUp">Contact</div>
                                                    <div class="heading-title text-gradient-3 effectFade fadeRotateX">
                                                        Let’s Build<br>Intelligent Things</div>
                                                </div>
                                                <div>
                                                    <div class="contact-item mb-20 effectFade fadeRotateX">
                                                        <i class="icon icon-envelope-solid"></i>
                                                        <div class="content">
                                                            <div class="title fw-semibold mb-2">E-mail address</div>
                                                            <div class="text">hello@youraiagency.com</div>
                                                        </div>
                                                    </div>
                                                    <div class="contact-item effectFade fadeRotateX" data-delay="0.1">
                                                        <i class="icon icon-headset-solid"></i>
                                                        <div class="content">
                                                            <div class="title fw-semibold mb-2">Phone number</div>
                                                            <div class="text">+1 (647) 555 0172</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-lg-6">
                                            <div class="form-contact effectFade fadeUp">

                                                <div class="wpcf7 no-js" id="wpcf7-f482-p77-o1" lang="en-US" dir="ltr" data-wpcf7-id="482">
                                                    <div class="screen-reader-response">
                                                        <p role="status" aria-live="polite" aria-atomic="true"></p>
                                                        <ul></ul>
                                                    </div>
                                                    <form action="/aigocy/#wpcf7-f482-p77-o1" method="post" class="wpcf7-form init" aria-label="Contact form" enctype="multipart/form-data" novalidate="novalidate" data-status="init">
                                                        <fieldset class="hidden-fields-container"><input type="hidden" name="_wpcf7" value="482" /><input type="hidden" name="_wpcf7_version" value="6.1.5" /><input type="hidden" name="_wpcf7_locale" value="en_US" /><input type="hidden" name="_wpcf7_unit_tag"
                                                                value="wpcf7-f482-p77-o1" /><input type="hidden" name="_wpcf7_container_post" value="77" /><input type="hidden" name="_wpcf7_posted_data_hash" value="" />
                                                        </fieldset>
                                                        <h4 class="heading fw-semibold">Fill this form below</h4>

                                                        <fieldset class="mb-21">
                                                            <label class="fw-semibold text-body-3 mb-20">Your Name</label>
                                                            <span class="wpcf7-form-control-wrap" data-name="your-name"><input size="40" maxlength="400" class="wpcf7-form-control wpcf7-text wpcf7-validates-as-required form-control" aria-required="true" aria-invalid="false" placeholder="Enter your full name" value="" type="text" name="your-name" /></span>
                                                        </fieldset>

                                                        <fieldset class="mb-21">
                                                            <label class="fw-semibold text-body-3 mb-20">Your Phone</label>
                                                            <span class="wpcf7-form-control-wrap" data-name="your-mail"><input size="40" maxlength="400" class="wpcf7-form-control wpcf7-tel wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-tel form-control" aria-required="true" aria-invalid="false" placeholder="Enter your Email Id" value="" type="tel" name="your-mail" /></span>
                                                        </fieldset>

                                                        <fieldset class="mb-18">
                                                            <label class="fw-semibold text-body-3 mb-0">More About The Project</label>
                                                            <span class="wpcf7-form-control-wrap" data-name="your-message"><textarea cols="40" rows="10" maxlength="2000" class="wpcf7-form-control wpcf7-textarea form-control" aria-invalid="false" name="your-message"></textarea></span>
                                                        </fieldset>

                                                        <div class="attachment d-flex gap-8 align-items-center">
                                                            <i class="icon icon-paperclip-solid fs-24"></i>
                                                            <div class="fw-semibold text-body-3">Add an Attachment <span class="wpcf7-form-control-wrap" data-name="your-file"><input size="40" class="wpcf7-form-control wpcf7-file" accept="audio/*,video/*,image/*" aria-invalid="false" type="file" name="your-file" /></span></div>

                                                        </div>

                                                        <button type="submit" class="tf-btn w-100">Submit Message</button>
                                                        <div class="wpcf7-response-output" aria-hidden="true"></div>
                                                    </form>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /section-contact -->
                    </div>
                </div>
            </div>
        </div>


        <footer itemtype="https://schema.org/WPFooter" itemscope="itemscope" id="colophon" role="contentinfo">
            <div class='footer-width-fixer'>
                <div data-elementor-type="wp-post" data-elementor-id="50" class="elementor elementor-50">
                    <div class="elementor-element elementor-element-c22e61b e-con-full e-flex e-con e-parent" data-id="c22e61b" data-element_type="container" data-e-type="container">
                        <div class="elementor-element elementor-element-8403f12 elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_footer_widget" data-id="8403f12" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_footer_widget.default">
                            <div class="elementor-widget-container">
                                <!-- footer -->
                                <footer>
                                    <div class="footer-image">
                                        <img class="effectFade fadeUp" src="/wp-content/themes/aigocy/assets/images/logo/logo-footer.png" alt="">
                                    </div>
                                    <div class="container">
                                        <div class="footer-content">
                                            <a href="/" class="footer-logo">
                        <img src="/wp-content/themes/aigocy/assets/images/logo/logo-2.svg" alt="">
                    </a>
                                            <div class="title h6 fw-semibold">Get connected <br> with Aigocy on social</div>
                                            <div class="text">Don&#039;t miss our new updates!</div>
                                            <div class="tf-social-1 justify-content-center">
                                                <a href="https://x.com/" target="_blank" class="text-body-1 fw-semibold">
                                Twitter / X                                <div class="social-item">
                                    <i class="icon icon-twitter-x"></i>
                                </div>
                            </a>
                                                <a href="https://www.facebook.com/" target="_blank" class="text-body-1 fw-semibold">
                                Facebook                                <div class="social-item">
                                    <i class="icon icon-facebook-f"></i>
                                </div>
                            </a>
                                                <a href="https://www.instagram.com/" target="_blank" class="text-body-1 fw-semibold">
                                Instagram                                <div class="social-item">
                                    <i class="icon icon-instagram"></i>
                                </div>
                            </a>
                                                <a href="https://www.linkedin.com/" target="_blank" class="text-body-1 fw-semibold">
                                Linkedin                                <div class="social-item">
                                    <i class="icon icon-linkedin-in"></i>
                                </div>
                            </a>
                                            </div>
                                        </div>
                                        <div class="footer-bottom">
                                            <ul class="footer-links d-flex gap-24 align-items-center">
                                                <li>
                                                    <a href="/about" class="fw-semibold link-underline link1">About</a>
                                                </li>
                                                <li>
                                                    <a href="/services" class="fw-semibold link-underline link1">Services</a>
                                                </li>
                                                <li>
                                                    <a href="/works" class="fw-semibold link-underline link1">Works</a>
                                                </li>
                                                <li>
                                                    <a href="/contact" class="fw-semibold link-underline link1">Contact</a>
                                                </li>
                                            </ul>
                                            <p class="text-secondary coppy-rights text-center">© 2026 Aigocy. All Rights Reserved.</p>
                                            <a href="#" class="action-go-top d-flex gap-8 align-items-center justify-content-end link1">
                        <span class="fw-semibold">Back to top</span>
                        <i class="icon icon-long-arrow-alt-up-solid fs-20"></i>
                    </a>
                                        </div>
                                    </div>
                                </footer>
                                <!-- /footer -->
                            </div>
                        </div>
                    </div>
                    <div class="elementor-element elementor-element-be74629 e-con-full e-flex e-con e-parent" data-id="be74629" data-element_type="container" data-e-type="container">
                        <div class="elementor-element elementor-element-bedda2c elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_mobile_menu_widget" data-id="bedda2c" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_mobile_menu_widget.default">
                            <div class="elementor-widget-container">
                                <!-- Mobile Menu -->
                                <div class="offcanvas-menu">
                                    <div class="offcanvas-content">
                                        <div class="container h-100">
                                            <div class="offcanvas-content_wrapin">
                                                <div class="canvas_head">
                                                    <a href="/" class="logo-site">
                                <i class="icon icon-davies-logo"></i>
                            </a>
                                                    <div class="btn-mobile-menu close-mb-menu text-caption link">
                                                        <i class="icon icon-close"></i> CLOSE </div>
                                                </div>
                                                <div class="canvas_center">
                                                    <ul class="nav-ul-mb" id="mobile-menu">
                                                        <li>
                                                            <div class="item">
                                                                <div class="has-sub-menu">
                                                                    <a href="#dropdown-menu-0" class="mb-menu-link text-display-1 collapsed" data-bs-toggle="collapse" aria-expanded="false" aria-controls="dropdown-menu-0">
                                                <span class="text">Home</span>
                                            </a>
                                                                    <div id="dropdown-menu-0" class="collapse" data-bs-parent="#mobile-menu">
                                                                        <ul class="sub-nav-menu">
                                                                            <li><a href="/" class="sub-nav-link text-white">Home Gradient</a></li>
                                                                            <li><a href="/home-animated" class="sub-nav-link text-white">Home Animated</a></li>
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div class="item">
                                                                <a href="/about" class="mb-menu-link text-display-1">
                                            <span class="text">About</span>
                                        </a>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div class="item">
                                                                <div class="has-sub-menu">
                                                                    <a href="#dropdown-menu-2" class="mb-menu-link text-display-1 collapsed" data-bs-toggle="collapse" aria-expanded="false" aria-controls="dropdown-menu-2">
                                                <span class="text">Works</span>
                                            </a>
                                                                    <div id="dropdown-menu-2" class="collapse" data-bs-parent="#mobile-menu">
                                                                        <ul class="sub-nav-menu">
                                                                            <li><a href="/works" class="sub-nav-link text-white">Works</a></li>
                                                                            <li><a href="/works-single" class="sub-nav-link text-white">Works Single</a></li>
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div class="item">
                                                                <div class="has-sub-menu">
                                                                    <a href="#dropdown-menu-3" class="mb-menu-link text-display-1 collapsed" data-bs-toggle="collapse" aria-expanded="false" aria-controls="dropdown-menu-3">
                                                <span class="text">Services</span>
                                            </a>
                                                                    <div id="dropdown-menu-3" class="collapse" data-bs-parent="#mobile-menu">
                                                                        <ul class="sub-nav-menu">
                                                                            <li><a href="/services" class="sub-nav-link text-white">Services</a></li>
                                                                            <li><a href="/service-single" class="sub-nav-link text-white">Services Single</a></li>
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div class="item">
                                                                <div class="has-sub-menu">
                                                                    <a href="#dropdown-menu-4" class="mb-menu-link text-display-1 collapsed" data-bs-toggle="collapse" aria-expanded="false" aria-controls="dropdown-menu-4">
                                                <span class="text">Blog</span>
                                            </a>
                                                                    <div id="dropdown-menu-4" class="collapse" data-bs-parent="#mobile-menu">
                                                                        <ul class="sub-nav-menu">
                                                                            <li><a href="/blog-with-sidebar/" class="sub-nav-link text-white">Blog Standard</a></li>
                                                                            <li><a href="/blog-grid-2" class="sub-nav-link text-white">Blog Grid 2</a></li>
                                                                            <li><a href="/blog-grid-3" class="sub-nav-link text-white">Blog Grid 3</a></li>
                                                                            <li><a href="/blog" class="sub-nav-link text-white">Blog Single</a></li>
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div class="item">
                                                                <a href="/contact" class="mb-menu-link text-display-1">
                                            <span class="text">Contact</span>
                                        </a>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div class="canvas_foot">
                                                    <div class="left">
                                                        <a href="mailto:aigocy@gmail.com" class="text-caption text-neutral-200">aigocy@gmail.com</a>
                                                        <p class="text-caption text-neutral-200">
                                                            CUP <span class="clock"></span>
                                                        </p>
                                                    </div>
                                                    <div class="right">
                                                        <a href="#" class="tf-link-icon text-caption text-neutral-200">
                                    <i class="icon icon-arrow-top-right"></i>
                                    TWITTER (X)                                </a>
                                                        <a href="#" class="tf-link-icon text-caption text-neutral-200">
                                    <i class="icon icon-arrow-top-right"></i>
                                    DRIBBBLE                                </a>
                                                        <a href="#" class="tf-link-icon text-caption text-neutral-200">
                                    <i class="icon icon-arrow-top-right"></i>
                                    LINKEDIN                                </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <!-- /Mobile Menu -->
                            </div>
                        </div>
                    </div>
                    <div class="elementor-element elementor-element-9f7d684 e-con-full e-flex e-con e-parent" data-id="9f7d684" data-element_type="container" data-e-type="container">
                        <div class="elementor-element elementor-element-80741fb elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_left_bar_widget" data-id="80741fb" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_left_bar_widget.default">
                            <div class="elementor-widget-container">
                                <!-- Left Bar -->
                                <div class="tf-left-bar">
                                    <a class="btn-setting-color" data-bs-toggle="offcanvas" href="#settingColorMenu">
                                <svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.0015 7.50004C11.1115 7.50004 10.2415 7.76396 9.50144 8.25843C8.76142 8.7529 8.18464 9.4557 7.84405 10.278C7.50346 11.1002 7.41434 12.005 7.58797 12.8779C7.76161 13.7509 8.19019 14.5527 8.81953 15.182C9.44886 15.8114 10.2507 16.2399 11.1236 16.4136C11.9965 16.5872 12.9013 16.4981 13.7236 16.1575C14.5458 15.8169 15.2487 15.2401 15.7431 14.5001C16.2376 13.7601 16.5015 12.8901 16.5015 12C16.5003 10.8069 16.0258 9.66308 15.1821 8.81943C14.3385 7.97579 13.1946 7.50128 12.0015 7.50004ZM12.0015 15C11.4082 15 10.8281 14.8241 10.3348 14.4945C9.84145 14.1648 9.45693 13.6963 9.22987 13.1481C9.00281 12.5999 8.9434 11.9967 9.05915 11.4148C9.17491 10.8328 9.46063 10.2983 9.88019 9.87872C10.2997 9.45916 10.8343 9.17344 11.4162 9.05769C11.9982 8.94193 12.6014 9.00134 13.1496 9.2284C13.6977 9.45547 14.1663 9.83998 14.4959 10.3333C14.8256 10.8267 15.0015 11.4067 15.0015 12C15.0015 12.7957 14.6854 13.5588 14.1228 14.1214C13.5602 14.684 12.7972 15 12.0015 15ZM20.2515 12.2025C20.2553 12.0675 20.2553 11.9325 20.2515 11.7975L21.6503 10.05C21.7236 9.95829 21.7744 9.85059 21.7985 9.73563C21.8226 9.62067 21.8193 9.50165 21.789 9.38817C21.5597 8.52623 21.2167 7.69865 20.769 6.92723C20.7104 6.82628 20.629 6.7404 20.5314 6.67644C20.4337 6.61248 20.3225 6.57219 20.2065 6.55879L17.9828 6.31129C17.8903 6.21379 17.7965 6.12004 17.7015 6.03004L17.439 3.80067C17.4255 3.68462 17.3851 3.57332 17.3209 3.47566C17.2568 3.37801 17.1708 3.29668 17.0696 3.23817C16.2979 2.79131 15.4704 2.44864 14.6087 2.21911C14.4951 2.18891 14.3761 2.18583 14.2611 2.21009C14.1461 2.23435 14.0385 2.28529 13.9468 2.35879L12.204 3.75004C12.069 3.75004 11.934 3.75004 11.799 3.75004L10.0515 2.35411C9.95975 2.28076 9.85206 2.23 9.7371 2.2059C9.62213 2.1818 9.50311 2.18504 9.38963 2.21536C8.52783 2.44507 7.70031 2.78806 6.92869 3.23536C6.82774 3.29397 6.74187 3.37535 6.6779 3.473C6.61394 3.57065 6.57366 3.68189 6.56026 3.79785L6.31276 6.02535C6.21526 6.11848 6.12151 6.21223 6.03151 6.3066L3.80213 6.56254C3.68608 6.57604 3.57479 6.61647 3.47713 6.6806C3.37947 6.74473 3.29814 6.83079 3.23963 6.93192C2.79277 7.70363 2.4501 8.53114 2.22057 9.39286C2.19038 9.50641 2.18729 9.62547 2.21156 9.74044C2.23582 9.8554 2.28675 9.96306 2.36026 10.0547L3.75151 11.7975C3.75151 11.9325 3.75151 12.0675 3.75151 12.2025L2.35557 13.95C2.28223 14.0418 2.23146 14.1495 2.20736 14.2645C2.18326 14.3794 2.1865 14.4984 2.21682 14.6119C2.44612 15.4739 2.78913 16.3014 3.23682 17.0729C3.29544 17.1738 3.37681 17.2597 3.47447 17.3236C3.57212 17.3876 3.68335 17.4279 3.79932 17.4413L6.02307 17.6888C6.1162 17.7863 6.20995 17.88 6.30432 17.97L6.56401 20.1994C6.57751 20.3155 6.61794 20.4268 6.68207 20.5244C6.7462 20.6221 6.83226 20.7034 6.93338 20.7619C7.7051 21.2088 8.53261 21.5514 9.39432 21.781C9.50787 21.8112 9.62693 21.8143 9.7419 21.79C9.85687 21.7657 9.96452 21.7148 10.0562 21.6413L11.799 20.25C11.934 20.2538 12.069 20.2538 12.204 20.25L13.9515 21.6488C14.0433 21.7221 14.151 21.7729 14.2659 21.797C14.3809 21.8211 14.4999 21.8179 14.6134 21.7875C15.4753 21.5582 16.3029 21.2152 17.0743 20.7675C17.1753 20.7089 17.2611 20.6275 17.3251 20.5299C17.3891 20.4322 17.4294 20.321 17.4428 20.205L17.6903 17.9813C17.7878 17.8888 17.8815 17.795 17.9715 17.7L20.2009 17.4375C20.3169 17.424 20.4282 17.3836 20.5259 17.3195C20.6235 17.2554 20.7049 17.1693 20.7634 17.0682C21.2102 16.2965 21.5529 15.4689 21.7824 14.6072C21.8126 14.4937 21.8157 14.3746 21.7915 14.2596C21.7672 14.1447 21.7163 14.037 21.6428 13.9454L20.2515 12.2025ZM18.7421 11.5932C18.7581 11.8642 18.7581 12.1359 18.7421 12.4069C18.731 12.5925 18.7891 12.7755 18.9053 12.9207L20.2356 14.5829C20.0829 15.068 19.8875 15.5386 19.6515 15.9891L17.5328 16.2291C17.3482 16.2496 17.1779 16.3378 17.0546 16.4766C16.8742 16.6796 16.682 16.8718 16.479 17.0522C16.3402 17.1755 16.252 17.3458 16.2315 17.5304L15.9962 19.6472C15.5457 19.8833 15.0751 20.0788 14.5899 20.2313L12.9268 18.901C12.7937 18.7946 12.6284 18.7368 12.4581 18.7369H12.4131C12.1421 18.7529 11.8703 18.7529 11.5993 18.7369C11.4138 18.7257 11.2307 18.7839 11.0856 18.9L9.41869 20.2313C8.93357 20.0786 8.46297 19.8832 8.01244 19.6472L7.77244 17.5313C7.75196 17.3468 7.66378 17.1764 7.52494 17.0532C7.32198 16.8727 7.12978 16.6805 6.94932 16.4775C6.82607 16.3387 6.65571 16.2505 6.4712 16.23L4.35432 15.9938C4.11825 15.5433 3.92279 15.0727 3.77026 14.5875L5.10057 12.9244C5.21673 12.7793 5.27486 12.5962 5.2637 12.4107C5.24776 12.1397 5.24776 11.8679 5.2637 11.5969C5.27486 11.4114 5.21673 11.2283 5.10057 11.0832L3.77026 9.41723C3.92291 8.9321 4.11836 8.4615 4.35432 8.01098L6.47026 7.77098C6.65477 7.7505 6.82513 7.66231 6.94838 7.52348C7.12884 7.32052 7.32105 7.12831 7.52401 6.94785C7.66339 6.82452 7.75194 6.65377 7.77244 6.46879L8.00776 4.35286C8.45823 4.11679 8.92884 3.92132 9.41401 3.76879L11.0771 5.0991C11.2222 5.21527 11.4053 5.2734 11.5909 5.26223C11.8619 5.24629 12.1336 5.24629 12.4046 5.26223C12.5902 5.2734 12.7733 5.21527 12.9184 5.0991L14.5843 3.76879C15.0694 3.92144 15.54 4.1169 15.9906 4.35286L16.2306 6.46879C16.2511 6.65331 16.3392 6.82367 16.4781 6.94692C16.681 7.12738 16.8732 7.31958 17.0537 7.52254C17.1769 7.66137 17.3473 7.74956 17.5318 7.77004L19.6487 8.00535C19.8848 8.45583 20.0802 8.92644 20.2328 9.4116L18.9024 11.0747C18.7852 11.2211 18.727 11.406 18.7393 11.5932H18.7421Z" fill="#fff"/>
                </svg>
                            </a>
                                </div>
                                <!-- Left Bar -->
                            </div>
                        </div>
                    </div>
                    <div class="elementor-element elementor-element-15e6c63 e-con-full e-flex e-con e-parent" data-id="15e6c63" data-element_type="container" data-e-type="container">
                        <div class="elementor-element elementor-element-270951b elementor-widget__width-inherit elementor-widget elementor-widget-aigocy_setting_color_widget" data-id="270951b" data-element_type="widget" data-e-type="widget" data-widget_type="aigocy_setting_color_widget.default">
                            <div class="elementor-widget-container">
                                <!-- Setting Color -->
                                <div class="offcanvas offcanvas-end offcanvas-color" id="settingColorMenu">
                                    <div class="offcanvas-content">
                                        <span class="icon-close-popup" data-bs-dismiss="offcanvas">
                    <i class="icon-close"></i>
                </span>
                                        <div class="canvas-header">
                                            <h3 class="fw-semibold text-white">Configuration</h3>
                                        </div>
                                        <div class="canvas-body">
                                            <h6 class="title fw-semibold text-white">COLORS</h6>
                                            <div class="settings-color list-choose mb-24">
                                                <button type="button" class="choose-item link-no-action active"></button>
                                                <button type="button" class="choose-item link-no-action"></button>
                                                <button type="button" class="choose-item link-no-action"></button>
                                                <button type="button" class="choose-item link-no-action"></button>
                                                <button type="button" class="choose-item link-no-action"></button>
                                                <button type="button" class="choose-item link-no-action"></button>
                                                <button type="button" class="choose-item link-no-action"></button>
                                                <button type="button" class="choose-item link-no-action"></button>
                                            </div>
                                            <h6 class="title fw-semibold text-white">CUSTOM CURSOR</h6>
                                            <div>
                                                <input type="checkbox" id="cursor" class="tf-switch-check style-small">
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <!-- /Setting Color -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    </div>
    <!-- #page -->` }} />
  );
}

