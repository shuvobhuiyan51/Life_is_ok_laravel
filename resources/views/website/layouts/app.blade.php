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
   
    <!-- Hero/Welcome Section End -->
    <!-- Feature -->






@yield("app")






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
