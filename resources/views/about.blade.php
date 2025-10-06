@extends("master")

@section("page")
<div class="container mt-5">
    <div class="row justify-content-center">
        <div class="col-md-8 text-center">
            <h1 class="mb-4">About Us</h1>
            <p class="lead">
                Welcome to our website! We are passionate about building great Laravel applications.
            </p>
            <hr>
            <h3>Our Mission</h3>
            <p>
                To provide high-quality web solutions that are fast, secure, and easy to use.
            </p>

            <h3>What We Do</h3>
            <ul class="list-group list-group-flush text-start">
                <li class="list-group-item">✔️ Web Application Development</li>
                <li class="list-group-item">✔️ API Design & Integration</li>
                <li class="list-group-item">✔️ UI/UX Design</li>
            </ul>

            <h3 class="mt-4">Contact Us</h3>
            <p>Email: <a href="mailto:info@example.com">info@example.com</a></p>
        </div>
    </div>
</div>
@endsection
