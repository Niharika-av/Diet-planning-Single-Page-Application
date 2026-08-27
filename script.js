const app = document.getElementById("app");

const navLinks = document.querySelectorAll(".nav-link");


function showHome() {

    app.innerHTML = `
        <section class="hero page">

            <div class="container">

                <h1>Healthy eating made simple</h1>

                <p>
                    Welcome to NutriPlan. Explore simple diet plans
                    and healthy eating tips to help you make better
                    food choices.
                </p>

                <a href="#plans" class="button">
                    Explore Diet Plans
                </a>

            </div>

        </section>
    `;
}


function showPlans() {

    app.innerHTML = `
        <section class="section page">

            <div class="container">

                <h1>Diet Plans</h1>

                <p class="section-intro">
                    These are simple example meal plans for general
                    healthy eating. Individual food needs can be
                    different for each person.
                </p>

                <div class="card-grid">

                    <div class="card">

                        <h2>Balanced Diet</h2>

                        <ul class="plan-list">

                            <li>Breakfast: Oats and fruit</li>
                            <li>Lunch: Rice, vegetables and protein</li>
                            <li>Snack: Nuts or fruit</li>
                            <li>Dinner: Vegetables and whole grains</li>

                        </ul>

                    </div>


                    <div class="card">

                        <h2>High Protein Plan</h2>

                        <ul class="plan-list">

                            <li>Breakfast: Eggs and whole grain toast</li>
                            <li>Lunch: Chicken or beans with vegetables</li>
                            <li>Snack: Yogurt or nuts</li>
                            <li>Dinner: Protein with vegetables</li>

                        </ul>

                    </div>


                    <div class="card">

                        <h2>Vegetarian Plan</h2>

                        <ul class="plan-list">

                            <li>Breakfast: Fruit and oats</li>
                            <li>Lunch: Rice, lentils and vegetables</li>
                            <li>Snack: Nuts and seeds</li>
                            <li>Dinner: Beans with vegetables</li>

                        </ul>

                    </div>

                </div>

            </div>

        </section>
    `;
}


function showTips() {

    app.innerHTML = `
        <section class="section page">

            <div class="container">

                <h1>Healthy Tips</h1>

                <p class="section-intro">
                    Here are some simple habits that can support a
                    balanced and healthy lifestyle.
                </p>


                <div class="tip">

                    <h2>Drink enough water</h2>

                    <p>
                        Drinking water regularly can help you stay hydrated
                        throughout the day.
                    </p>

                </div>


                <div class="tip">

                    <h2>Eat a variety of foods</h2>

                    <p>
                        Include different fruits, vegetables, grains,
                        and protein sources in your meals.
                    </p>

                </div>


                <div class="tip">

                    <h2>Do not skip meals unnecessarily</h2>

                    <p>
                        Try to follow regular meal times that work for
                        your daily routine.
                    </p>

                </div>


                <div class="tip">

                    <h2>Get enough sleep</h2>

                    <p>
                        Good sleep is an important part of maintaining
                        an overall healthy lifestyle.
                    </p>

                </div>

            </div>

        </section>
    `;
}


function showAbout() {

    app.innerHTML = `
        <section class="section page">

            <div class="container">

                <div class="about-box">

                    <h1>About NutriPlan</h1>

                    <p>
                        NutriPlan is a simple educational website created
                        to demonstrate a Single Page Application using
                        HTML, CSS, and JavaScript.
                    </p>

                    <p>
                        The content changes dynamically when users click
                        different navigation links. The page does not
                        completely reload, which creates a smoother user
                        experience.
                    </p>

                    <p>
                        This website provides general information and
                        is not intended to replace professional medical
                        or nutritional advice.
                    </p>

                </div>

            </div>

        </section>
    `;
}


function showError() {

    app.innerHTML = `
        <section class="error-page page">

            <div class="container">

                <h1>404</h1>

                <h2>Page Not Found</h2>

                <p>
                    The page you are looking for does not exist.
                </p>

                <a href="#home" class="button">
                    Go to Home
                </a>

            </div>

        </section>
    `;
}


function updateActiveLink(page) {

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + page) {
            link.classList.add("active");
        }

    });

}


function loadPage() {

    let page = window.location.hash.replace("#", "");

    if (page === "") {
        page = "home";
    }


    updateActiveLink(page);


    if (page === "home") {

        showHome();

    } else if (page === "plans") {

        showPlans();

    } else if (page === "tips") {

        showTips();

    } else if (page === "about") {

        showAbout();

    } else {

        showError();

    }

}


window.addEventListener("hashchange", loadPage);


window.addEventListener("load", loadPage);