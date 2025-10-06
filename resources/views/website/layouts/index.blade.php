@include('website.layouts.header')
<!-- Preloader -->
@include('website.layouts.preloader')
<!-- Preloader End -->
<!-- Main -->
<main class="main">
    <!-- Header Style One -->
    <!-- header -->

    @include('website.layouts.navbar')


    <!-- end header -->
    <!-- Mobile Menu Button Start -->
    @include('website.layouts.mobileMenu')
    <!-- Mobile Menu Button End -->
    <!-- Mobile Menu Navbar -->
    @include('website.layouts.mobileMenuNavbar')
    <!-- Mobile Menu Navbar End -->
    <!-- Header Style One End -->
    <!-- Hero/Welcome Section Start -->
    @include('website.layouts.herosection')
    <!-- Hero/Welcome Section End -->
    <!-- Feature -->
    @include('website.layouts.featureSection')
    <!-- Feature End -->
    <!-- About && Features && Donner Section -->
    @include('website.layouts.aboutSection')
    <!-- About && Features && Doner End -->
    <!-- Facts -->
  @include('website.layouts.factSection')
    <!-- Facts End -->

















  @include('website.layouts.portfolioSection')















    <section class="review pt-110 pb-100 position-relative overflow-hidden cc-slide-wrap3">
        <img src="website/image/shapes/testi-shape1.svg" alt="Gainioz Shape" class="review__shape review__shape--one">
        <img src="website/image/shapes/testi-shape2.svg" alt="Gainioz Shape" class="review__shape review__shape--two">
        <div class="mvv pt-100">
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <div class="mvvTabs">
                            <div class="mvvTabs__wrapper d-flex align-items-start">

                                <div class="nav nav-pills mb-20" id="v-pills-tab" role="tablist"
                                    aria-orientation="vertical">
                                    <button class="mvvTabs__button nav-link active" id="v-pills-home-tab"
                                        data-bs-toggle="pill" data-bs-target="#v-pills-home" type="button"
                                        role="tab" aria-controls="v-pills-home" aria-selected="true"> Compassion
                                    </button>
                                    <button class="mvvTabs__button nav-link" id="v-pills-profile-tab"
                                        data-bs-toggle="pill" data-bs-target="#v-pills-profile" type="button"
                                        role="tab" aria-controls="v-pills-profile" aria-selected="false">
                                        Integrity </button>
                                    <button class="mvvTabs__button nav-link" id="v-pills-messages-tab"
                                        data-bs-toggle="pill" data-bs-target="#v-pills-messages" type="button"
                                        role="tab" aria-controls="v-pills-messages"
                                        aria-selected="false">Respect</button>
                                    <button class="mvvTabs__button nav-link" id="v-pills-messages-tab"
                                        data-bs-toggle="pill" data-bs-target="#v-pills-messages" type="button"
                                        role="tab" aria-controls="v-pills-messages"
                                        aria-selected="false">Trust</button>
                                </div>

                                <div class="tab-content mb-30" id="v-pills-tabContent">
                                    <div class="tab-pane fade show active" id="v-pills-home" role="tabpanel"
                                        aria-labelledby="v-pills-home-tab">
                                        <div class="mvvTabs__content">
                                            <h2 class="mvvTabs__heading">Compassion</h2>
                                            <p class="mvvTabs__text mb-25">We offer support from our desire to help
                                                individuals and emphasize on the operational environment is less
                                                stressful and more satisfying.</p>

                                        </div>
                                    </div>

                                    <div class="tab-pane fade" id="v-pills-profile" role="tabpanel"
                                        aria-labelledby="v-pills-profile-tab">
                                        <div class="mvvTabs__content">
                                            <h2 class="mvvTabs__heading"> Integrity</h2>
                                            <p class="mvvTabs__text mb-25">We cement our relationship by encouraging
                                                each other to strive together, feel safe and belong to a group.</p>

                                            <!-- <div class="mvvTabs__skills">
                          <div class="mvvTabs__skills__block mb-20">
                            <h4 class="mvvTabs__skills__counter"><span class="mvvTabs__skills__counter">45</span>%</h4>
                            <span class="mvvTabs__skills__title color-title">kids need help</span>
                          </div>
                          <div class="mvvTabs__skills__block mb-20">
                            <h4 class="mvvTabs__skills__counter">$<span class="mvvTabs__skills__counter">140</span>k
                            </h4>
                            <span class="mvvTabs__skills__title color-title">raised Now</span>
                          </div>
                          <div class="mvvTabs__skills__block mb-20">
                            <h4 class="mvvTabs__skills__counter"><span class="mvvTabs__skills__counter">189</span>+</h4>
                            <span class="mvvTabs__skills__title color-title">Volunteer</span>
                          </div>
                        </div> -->

                                        </div>
                                    </div>
                                    <div class="tab-pane fade" id="v-pills-messages" role="tabpanel"
                                        aria-labelledby="v-pills-messages-tab">
                                        <div class="mvvTabs__content">
                                            <h2 class="mvvTabs__heading">Respect</h2>
                                            <p class="mvvTabs__text mb-25">We recognise individual rights and dignity.
                                                We do care about the diversity and social cohesion/inclusion.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- service section -->

@include('website.layouts.serviceSection')

    <!-- Blog End -->
</main>
<!-- Main End -->
<!-- footer -->
@include('website.layouts.footerSection')
<!-- CURSOR -->
<div class="mouseCursor cursor-outer"></div>
<div class="mouseCursor cursor-inner"></div>
<!-- /CURSOR -->
<div class="progress-wrap">
    <svg class="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
        <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
    </svg>
</div>
<!-- Template Search -->
<div id="template-search" class="template-search">
    <button type="button" class="close">
        <i class="fa-solid fa-xmark"></i>
    </button>
    <form class="search-form">
        <input type="search" value="" placeholder="Type your search" />
        <button type="submit" class="search-btn">
            <i class="fas fa-search"></i>
        </button>
    </form>
</div>
@include('website.layouts.footer')
